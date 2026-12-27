import { Option, program } from "commander";
import { autoDetectPackageManager } from "../pm/PackageManager.ts";
import { PnpmPackageManager } from "../pm/PnpmPackageManager.ts";
import { UsageError } from "../utils/UsageError.ts";
import { execCommand } from "../utils/execCommand.ts";
import { findNewWorkspaces } from "../utils/npmRegistryUtils.ts";
import type { Workspace } from "../utils/packageUtils.ts";
import {
  createProjectWorkspace,
  findRootWorkspace,
} from "../utils/packageUtils.ts";
import { getWorkspaceName } from "../utils/workspaceUtils.ts";

export interface PublishCommandOptions {
  cwd: string;
  provenance: boolean;
}

const toNames = (workspaces: readonly Workspace[]): string =>
  workspaces.map((workspace) => getWorkspaceName(workspace)).join(", ");

/**
 * Publishes every public package npm does not have in its current version.
 *
 * npm only lets a workflow publish a package that trusts it, so one that
 * exists: a new package needs `pob-version setup-npm` first. The new packages
 * go last, as pnpm stops at the first failure: one that is not set up never
 * keeps the others from being published.
 */
export const publishCommandAction = async (
  options: PublishCommandOptions,
): Promise<void> => {
  const rootWorkspace = await findRootWorkspace(options.cwd);
  if (!rootWorkspace) {
    throw new UsageError("Could not find root workspace from this path.");
  }
  if (autoDetectPackageManager(rootWorkspace) !== PnpmPackageManager) {
    throw new UsageError("The publish command only supports pnpm.");
  }

  const { children } = await createProjectWorkspace(rootWorkspace);
  const isMonorepo = children.size > 0;
  const workspaces = isMonorepo ? [...children.values()] : [rootWorkspace];
  const { missing, reserved } = await findNewWorkspaces(workspaces);
  const newWorkspaces = [...missing, ...reserved];

  const pnpmPublish = (filters: string[]): Promise<unknown> =>
    execCommand(
      rootWorkspace,
      [
        "pnpm",
        ...(isMonorepo ? ["--recursive", ...filters] : []),
        "publish",
        "--no-git-checks",
        ...(options.provenance ? ["--provenance"] : []),
      ],
      "inherit",
    );

  const failures: string[] = [];
  const attempt = async (
    publish: Promise<unknown>,
    failure: string,
  ): Promise<void> => {
    try {
      await publish;
    } catch {
      // pnpm printed why
      failures.push(failure);
    }
  };

  if (newWorkspaces.length < workspaces.length) {
    await attempt(
      pnpmPublish(
        newWorkspaces.map(
          (workspace) => `--filter=!${getWorkspaceName(workspace)}`,
        ),
      ),
      "Failed to publish.",
    );
  }
  for (const workspace of reserved) {
    const name = getWorkspaceName(workspace);
    await attempt(
      pnpmPublish([`--filter=${name}`]),
      `Failed to publish the first version of ${name}: check that it trusts this workflow, with "npm trust list ${name}".`,
    );
  }
  if (missing.length > 0) {
    failures.push(
      `New on npm: ${toNames(missing)}. Run "pnpm exec pob-version setup-npm" on your computer, then the release again with "publish-only".`,
    );
  }
  if (failures.length > 0) throw new Error(failures.join("\n"));
};

export default program
  .command("publish")
  .description("Publish to npm the packages in the versions it does not have")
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
