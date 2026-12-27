import fs from "node:fs/promises";
import path from "node:path";
import { Option, program } from "commander";
import { LoggerCLI } from "nightingale";
import { autoDetectPackageManager } from "../pm/PackageManager.ts";
import { PnpmPackageManager } from "../pm/PnpmPackageManager.ts";
import { UsageError } from "../utils/UsageError.ts";
import { execCommand } from "../utils/execCommand.ts";
import { parseGithubRepoUrl } from "../utils/githubUtils.ts";
import { isPublishedOnNpm, npmRegistry } from "../utils/npmRegistryUtils.ts";
import type { ProjectWorkspace, Workspace } from "../utils/packageUtils.ts";
import {
  createProjectWorkspace,
  findRootWorkspace,
} from "../utils/packageUtils.ts";
import {
  buildDependentsMaps,
  getWorkspaceName,
} from "../utils/workspaceUtils.ts";

export interface PublishCommandOptions {
  cwd: string;
  provenance: boolean;
}

/** `process.env`, or what a test gives in its place. */
type Env = typeof process.env;

const isPublic = ({ pkg }: Workspace): boolean =>
  !pkg.private && !!pkg.name && !!pkg.version;

const usesNpmRegistry = ({ pkg }: Workspace): boolean => {
  const registry = pkg.publishConfig?.registry;
  return (
    typeof registry !== "string" || registry.replace(/\/+$/, "") === npmRegistry
  );
};

const findNewWorkspaces = async (
  workspaces: readonly Workspace[],
): Promise<Workspace[]> => {
  const candidates = workspaces.filter(
    (workspace) => isPublic(workspace) && usesNpmRegistry(workspace),
  );
  const published = await Promise.all(
    candidates.map((workspace) =>
      isPublishedOnNpm(getWorkspaceName(workspace)),
    ),
  );
  return candidates.filter((_, index) => !published[index]);
};

const getLabel = (workspace: Workspace): string =>
  `${getWorkspaceName(workspace)}@${workspace.pkg.version ?? ""}`;

const errorToMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

/** A release run again, before the first version was approved. */
const isAlreadyStagedError = (error: unknown): boolean =>
  errorToMessage(error).includes("over previously staged version");

const getTrustCommand = (workspace: Workspace, env: Env): string => {
  let repository = env.GITHUB_REPOSITORY;
  if (!repository) {
    const { username, reponame } = parseGithubRepoUrl(workspace);
    repository = `${username}/${reponame}`;
  }
  // owner/repo/.github/workflows/release.yml@refs/heads/main
  const workflow = path.posix.basename(
    env.GITHUB_WORKFLOW_REF?.split("@")[0] ?? "release.yml",
  );
  return `npm trust github ${getWorkspaceName(workspace)} --repo ${repository} --file ${workflow} --allow-publish --allow-stage-publish`;
};

/** Published packages npm cannot install until the staged one is approved. */
const findBlockedDependents = (
  project: ProjectWorkspace,
  workspace: Workspace,
): string[] => [
  ...new Set(
    (buildDependentsMaps(project).get(workspace) ?? [])
      .filter(
        ([dependent, dependencyType]) =>
          dependencyType !== "devDependencies" && isPublic(dependent),
      )
      .map(([dependent]) => getWorkspaceName(dependent)),
  ),
];

const createStagedSummary = (
  project: ProjectWorkspace,
  staged: readonly Workspace[],
  env: Env,
): string =>
  [
    "## New packages to approve on npm",
    ...staged.map((workspace) => {
      const name = getWorkspaceName(workspace);
      const dependents = findBlockedDependents(project, workspace);
      return [
        `### ${getLabel(workspace)}`,
        "Its first version is staged: approve it, then let the workflow publish the next ones (unless it is already trusted).",
        [
          "```bash",
          `npm stage list ${name}`,
          "npm stage approve <stage-id>",
          getTrustCommand(workspace, env),
          "```",
        ].join("\n"),
        ...(dependents.length > 0
          ? [`Until then, these cannot be installed: ${dependents.join(", ")}.`]
          : []),
      ].join("\n\n");
    }),
  ].join("\n\n");

/**
 * Publishes every public package npm does not have in its current version.
 *
 * A trusted publisher can only be set on a package that exists: the first
 * version of a new one is staged instead, with a token, for a maintainer to
 * approve. A package that fails never keeps the others from being published.
 */
export const publishCommandAction = async (
  options: PublishCommandOptions,
  {
    logger = new LoggerCLI("@pob/version", {}),
    env = process.env,
  }: { logger?: LoggerCLI; env?: Env } = {},
): Promise<void> => {
  const rootWorkspace = await findRootWorkspace(options.cwd);
  if (!rootWorkspace) {
    throw new UsageError("Could not find root workspace from this path.");
  }
  if (autoDetectPackageManager(rootWorkspace) !== PnpmPackageManager) {
    throw new UsageError("The publish command only supports pnpm.");
  }

  const project = await createProjectWorkspace(rootWorkspace);
  const isMonorepo = project.children.size > 0;
  const workspaces = isMonorepo
    ? [...project.children.values()]
    : [rootWorkspace];
  const newWorkspaces = await findNewWorkspaces(workspaces);

  const { NPM_STAGE_TOKEN: stageToken, ...publishEnv } = env;
  const flags = [
    "--no-git-checks",
    ...(options.provenance ? ["--provenance"] : []),
  ];
  const failures: string[] = [];

  if (newWorkspaces.length < workspaces.length) {
    try {
      await execCommand(
        rootWorkspace,
        [
          "pnpm",
          ...(isMonorepo ? ["--recursive"] : []),
          ...newWorkspaces.map(
            (workspace) => `--filter=!${getWorkspaceName(workspace)}`,
          ),
          "publish",
          ...flags,
        ],
        "inherit",
        publishEnv,
      );
    } catch (error) {
      failures.push(errorToMessage(error));
    }
  }

  const staged: Workspace[] = [];
  for (const workspace of newWorkspaces) {
    const label = getLabel(workspace);
    if (!stageToken) {
      failures.push(
        `${label} is new on npm: set the NPM_STAGE_TOKEN secret (a granular access token that can only stage packages), then run the release again with "publish-only". Or run "pnpm stage publish" in ${workspace.relativeCwd ?? "."} yourself.`,
      );
      continue;
    }
    try {
      await execCommand(
        workspace,
        ["pnpm", "stage", "publish", "--access=public", ...flags],
        "pipe",
        { ...publishEnv, NODE_AUTH_TOKEN: stageToken },
      );
      logger.info(`${label} is staged`);
      staged.push(workspace);
    } catch (error) {
      if (isAlreadyStagedError(error)) {
        logger.info(`${label} was already staged`);
        staged.push(workspace);
      } else {
        failures.push(`Failed to stage ${label}: ${errorToMessage(error)}`);
      }
    }
  }

  if (staged.length > 0) {
    const summary = createStagedSummary(project, staged, env);
    logger.info(summary);
    if (env.GITHUB_STEP_SUMMARY) {
      await fs.appendFile(env.GITHUB_STEP_SUMMARY, `${summary}\n`);
    }
  }

  if (failures.length > 0) throw new Error(failures.join("\n\n"));
};

export default program
  .command("publish")
  .description(
    "Publish the packages to npm, and stage the first version of the new ones",
  )
  .addOption(
    new Option("--cwd <path>", "working directory").default(process.cwd()),
  )
  .addOption(
    new Option(
      "--provenance",
      "Generate provenance attestation when publishing",
    ).default(false),
  )
  .action((options: PublishCommandOptions) => publishCommandAction(options));
