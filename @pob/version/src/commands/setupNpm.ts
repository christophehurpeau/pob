import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { Option, program } from "commander";
import { LoggerCLI } from "nightingale";
import { UsageError } from "../utils/UsageError.ts";
import { execCommand, execInteractiveCommand } from "../utils/execCommand.ts";
import { parseGithubRepoUrl } from "../utils/githubUtils.ts";
import { findNewWorkspaces } from "../utils/npmRegistryUtils.ts";
import type { Workspace } from "../utils/packageUtils.ts";
import {
  createProjectWorkspace,
  findRootWorkspace,
  writePkg,
} from "../utils/packageUtils.ts";
import { getWorkspaceName } from "../utils/workspaceUtils.ts";

export interface SetupNpmCommandOptions {
  cwd: string;
  dryRun: boolean;
  workflow: string;
}

/**
 * Staging a package that does not exist creates it, with a placeholder. What is
 * staged is empty: no build is needed, and nothing is lost if it is approved.
 */
const reserveName = async (workspace: Workspace): Promise<void> => {
  const { description, license, repository } = workspace.pkg;
  const cwd = await fs.mkdtemp(path.join(tmpdir(), "pob-setup-npm-"));
  try {
    const emptyWorkspace: Workspace = {
      cwd,
      pkg: {
        name: getWorkspaceName(workspace),
        version: "0.0.0",
        ...(description && { description }),
        ...(license && { license }),
        ...(repository && { repository }),
      },
    };
    await writePkg(emptyWorkspace);
    await execInteractiveCommand(emptyWorkspace, [
      "npm",
      "stage",
      "publish",
      "--access=public",
    ]);
  } finally {
    await fs.rm(cwd, { recursive: true, force: true });
  }
};

const ensureNpmSession = async (workspace: Workspace): Promise<void> => {
  try {
    await execCommand(workspace, ["npm", "whoami"]);
  } catch {
    throw new UsageError('Not logged in to npm: run "npm login" first.');
  }
};

/**
 * Makes the new public packages ready for the release workflow: npm has to know
 * a package before it can trust a workflow to publish it. Run by a maintainer,
 * whom npm asks for their second factor, once per package.
 */
export const setupNpmCommandAction = async (
  options: SetupNpmCommandOptions,
  { logger = new LoggerCLI("@pob/version", {}) } = {},
): Promise<void> => {
  const rootWorkspace = await findRootWorkspace(options.cwd);
  if (!rootWorkspace) {
    throw new UsageError("Could not find root workspace from this path.");
  }
  const { children } = await createProjectWorkspace(rootWorkspace);
  const { missing, reserved } = await findNewWorkspaces(
    children.size > 0 ? [...children.values()] : [rootWorkspace],
  );
  const newWorkspaces = [...missing, ...reserved];
  if (newWorkspaces.length === 0) {
    logger.info("npm has all the public packages, nothing to set up");
    return;
  }
  // read first: a wrong url must not leave a package half set up
  const setups = newWorkspaces.map((workspace) => {
    const { username, reponame } = parseGithubRepoUrl(workspace);
    return {
      workspace,
      name: getWorkspaceName(workspace),
      repository: `${username}/${reponame}`,
    };
  });

  if (options.dryRun) {
    for (const { workspace, name, repository } of setups) {
      logger.info(
        `${name}: ${missing.includes(workspace) ? "reserve the name, then " : ""}trust ${options.workflow} of ${repository}`,
      );
    }
    return;
  }

  await ensureNpmSession(rootWorkspace);
  const failures: string[] = [];
  for (const { workspace, name, repository } of setups) {
    try {
      if (missing.includes(workspace)) {
        await reserveName(workspace);
        logger.info(`${name}: name reserved`);
      }
    } catch {
      // npm printed why
      failures.push(`${name}: its name could not be reserved.`);
      continue;
    }
    try {
      await execInteractiveCommand(rootWorkspace, [
        "npm",
        "trust",
        "github",
        name,
        `--repo=${repository}`,
        `--file=${options.workflow}`,
        "--allow-publish",
        "--allow-stage-publish",
        "--yes",
      ]);
      logger.info(`${name}: ready for the release workflow`);
    } catch {
      failures.push(
        `${name}: the workflow could not be trusted. Nothing to do if it already was, npm accepts one per package.`,
      );
    }
  }
  if (failures.length > 0) throw new Error(failures.join("\n"));
};

export default program
  .command("setup-npm")
  .description(
    "Reserve the names of the new packages on npm, and let the release workflow publish them",
  )
  .addOption(
    new Option("--cwd <path>", "working directory").default(process.cwd()),
  )
  .addOption(
    new Option("--dry-run", "Print what would be set up").default(false),
  )
  .addOption(
    new Option(
      "--workflow <file>",
      "The workflow to trust, in .github/workflows",
    ).default("release.yml"),
  )
  .action((options: SetupNpmCommandOptions) => setupNpmCommandAction(options));
