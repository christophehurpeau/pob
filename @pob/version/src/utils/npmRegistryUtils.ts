import type { Workspace } from "./packageUtils.ts";
import { getWorkspaceName } from "./workspaceUtils.ts";

const npmRegistry = "https://registry.npmjs.org";

/** What npm publishes to hold the name of a package staged before it exists. */
const placeholderVersion = "0.0.0-stage";

/**
 * - `missing`: npm does not know the package, no workflow can be trusted yet
 * - `reserved`: only the placeholder of npm, a trusted workflow can publish
 */
export type NpmPackageState = "missing" | "published" | "reserved";

const getNpmPackageState = async (
  packageName: string,
): Promise<NpmPackageState> => {
  const response = await fetch(
    `${npmRegistry}/${encodeURIComponent(packageName)}`,
    { headers: { accept: "application/vnd.npm.install-v1+json" } },
  );
  if (response.status === 404) return "missing";
  if (!response.ok) {
    throw new Error(
      `Failed to read "${packageName}" on npm: ${response.status} ${response.statusText}`,
    );
  }
  const { versions = {} } = (await response.json()) as {
    versions?: Record<string, unknown>;
  };
  return Object.keys(versions).some((version) => version !== placeholderVersion)
    ? "published"
    : "reserved";
};

const isPublicOnNpm = ({ pkg }: Workspace): boolean => {
  const registry = pkg.publishConfig?.registry;
  return (
    !pkg.private &&
    !!pkg.name &&
    !!pkg.version &&
    (typeof registry !== "string" ||
      registry.replace(/\/+$/, "") === npmRegistry)
  );
};

/** The public packages npm has no version of, its placeholder aside. */
export const findNewWorkspaces = async (
  workspaces: readonly Workspace[],
): Promise<Record<"missing" | "reserved", Workspace[]>> => {
  const candidates = workspaces.filter((workspace) => isPublicOnNpm(workspace));
  const states = await Promise.all(
    candidates.map((workspace) =>
      getNpmPackageState(getWorkspaceName(workspace)),
    ),
  );
  return {
    missing: candidates.filter((_, index) => states[index] === "missing"),
    reserved: candidates.filter((_, index) => states[index] === "reserved"),
  };
};
