import { spawnSync } from "node:child_process";
import sortObject from "@pob/sort-object";
import { FAILSAFE_SCHEMA, dump, loadAll } from "js-yaml";
import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject, TrackedJson } from "../../engine/model.ts";
import { ownPackages, pobScopePackages } from "../../utils/misc.ts";

const isObject = (value: unknown): value is JsonObject =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * First document of a yaml config file. FAILSAFE_SCHEMA like the yeoman
 * generators: every scalar is read as a string.
 */
export const parseYamlConfig =
  (options: { json?: boolean } = {}) =>
  (content: string): JsonObject => {
    const [document] = loadAll(content, {
      schema: FAILSAFE_SCHEMA,
      json: options.json,
    });
    return isObject(document) ? document : {};
  };

const dependencyFields = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
] as const;

const releaseAgePackages = [...ownPackages, ...pobScopePackages];

/**
 * Declared paths of the own packages, not the whole dependency fields: yarn
 * writes devDependencies.pinst, which would make pnpm and yarn wait for each
 * other.
 */
export const releaseAgeReads: readonly string[] = releaseAgePackages.flatMap(
  (name) => dependencyFields.map((field) => `pkg.${field}.${name}`),
);

/**
 * Own packages declared in the package.json of the root or of a workspace
 * package (already generated: read as they are).
 */
export const getDeclaredPackageNames = (
  ctx: PackageContext,
): ReadonlySet<string> => {
  const declaredInWorkspaces = ctx.workspacePackages.map(({ pkg }) =>
    pkg.snapshot(),
  );
  return new Set(
    releaseAgePackages.filter((name) =>
      dependencyFields.some(
        (field) =>
          ctx.pkg.get(`${field}.${name}`) !== undefined ||
          declaredInWorkspaces.some((pkg) =>
            Object.hasOwn((pkg[field] as JsonObject | undefined) ?? {}, name),
          ),
      ),
    ),
  );
};

export const serializeYamlConfig = (model: TrackedJson): string =>
  dump(sortObject(model.snapshot()), { lineWidth: 9999 });

const isYamlComment = (line: string): boolean =>
  line.trimStart().startsWith("#");

/**
 * Identifies a key or a list item across the hand-written file and the dump:
 * its top-level key, then the line itself without quotes, which the dump and
 * the hand-written file do not put in the same places.
 */
const createYamlLineAnchors = (): ((line: string) => string) => {
  let topLevelKey = "";
  return (line) => {
    const unquoted = line.trim().replaceAll(/["']/g, "");
    if (!line.startsWith(" ")) {
      topLevelKey = unquoted;
      return unquoted;
    }
    return `${topLevelKey}\n${unquoted}`;
  };
};

/**
 * Puts the full-line comments of a hand-written yaml file back in its dump,
 * which js-yaml writes without them: each block before the key or the list
 * item it preceded, the trailing one at the end. A comment at the end of a
 * line is lost, and so is the comment of a key the dump no longer has.
 */
export const keepYamlComments = (
  original: string | undefined,
  dumped: string,
): string => {
  if (original === undefined) return dumped;
  const commentsByAnchor = new Map<string, string[]>();
  const getOriginalAnchor = createYamlLineAnchors();
  let pending: string[] = [];
  for (const line of original.split("\n")) {
    if (isYamlComment(line)) {
      pending.push(line);
    } else if (line.trim() !== "") {
      if (pending.length > 0) {
        commentsByAnchor.set(getOriginalAnchor(line), pending);
      } else getOriginalAnchor(line);
      pending = [];
    }
  }
  if (commentsByAnchor.size === 0 && pending.length === 0) return dumped;

  const getDumpedAnchor = createYamlLineAnchors();
  const lines = dumped
    .replace(/\n$/, "")
    .split("\n")
    .flatMap((line) => [
      ...(commentsByAnchor.get(getDumpedAnchor(line)) ?? []),
      line,
    ]);
  return `${[...lines, ...pending].join("\n")}\n`;
};

export interface RunCommandOptions {
  env?: Record<string, string>;
  /** failures of builds were ignored by the yeoman generators */
  ignoreFailure?: boolean;
}

export const runCommand = (
  cwd: string,
  file: string,
  args: readonly string[],
  { env, ignoreFailure = false }: RunCommandOptions = {},
): void => {
  const result = spawnSync(file, args, {
    cwd,
    stdio: "inherit",
    env: env ? { ...process.env, ...env } : process.env,
  });
  if (ignoreFailure) return;
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      `${[file, ...args].join(" ")} exited with ${String(result.status)}`,
    );
  }
};
