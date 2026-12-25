import type { InitialFiles } from "./files.ts";

/** the lockfiles of every package manager pob supports */
export const lockfileNames = [
  "bun.lock",
  "bun.lockb",
  "npm-shrinkwrap.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
] as const;

export const findLockfiles = (initial: InitialFiles): string[] =>
  lockfileNames.filter((name) => initial.exists(name));

/**
 * Several lockfiles mean a package manager was run by mistake (`pnpm install`
 * in a bun repository): tools that detect the package manager from the
 * lockfiles could then pick the wrong one. pob stops before writing anything,
 * rather than guessing which lockfile is the right one.
 */
export const assertSingleLockfile = (
  initial: InitialFiles,
  dir: string,
): void => {
  const found = findLockfiles(initial);
  if (found.length > 1) {
    throw new Error(
      `Several package manager lockfiles in ${dir}: ${found.join(", ")}. Delete the ones of the package managers this repository does not use, then run pob again.`,
    );
  }
};
