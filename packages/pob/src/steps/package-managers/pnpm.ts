import { execFileSync } from "node:child_process";
import { FAILSAFE_SCHEMA, load } from "js-yaml";
import { satisfies } from "semver";
import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject } from "../../engine/model.ts";
import { defineStep } from "../../engine/step.ts";
import {
  isOwnPackageReleaseAgeEntry,
  isVscodeExtensionApp,
  releaseAgeExclusions,
} from "../../utils/misc.ts";
import { fetchPublishTime } from "../../utils/npmRegistry.ts";
import {
  getResolvedOwnPackageNames,
  parseLockfilePackages,
  pruneReleaseAgeEntries,
} from "../../utils/releaseAgeEntries.ts";
import { getPnpmVersionRanges } from "./pnpmVersion.ts";
import {
  getDeclaredPackageNames,
  keepYamlComments,
  parseYamlConfig,
  releaseAgeReads,
  serializeYamlConfig,
} from "./shared.ts";

export const parsePnpmWorkspace = parseYamlConfig();

/** build scripts of the dependencies pob adds itself */
const trustedBuilds = ["esbuild"];

/** installs the binary vsce verifies the signature of a package with */
const vscodeExtensionTrustedBuilds = ["@vscode/vsce-sign"];

/**
 * @rspress/core > unhead 2 asks for parse5 7, which has a vulnerability only
 * fixed in 8.1.1 (GHSA-wp8c-jm64-5g84): the dependency review fails on it.
 */
const documentationOverrides = { "unhead>parse5": "^8.1.1" };

const hasDocumentation = (ctx: PackageContext): boolean =>
  !!(ctx.facts.isMonorepoRoot
    ? ctx.config.monorepo?.documentation
    : ctx.config.lib?.documentation);

const hasVscodeExtension = (ctx: PackageContext): boolean =>
  isVscodeExtensionApp(ctx.config) ||
  ctx.workspacePackages.some((workspacePackage) =>
    isVscodeExtensionApp(workspacePackage.config),
  );

/**
 * pnpm 12 writes its version in a first document of pnpm-lock.yaml when
 * devEngines.packageManager is not ignored. Removes it when it has nothing
 * else (no config dependencies).
 */
export const removePackageManagerLockfileDocument = (
  lockfile: string,
): string => {
  if (!lockfile.startsWith("---\n")) return lockfile;
  const end = lockfile.indexOf("\n---\n", 4);
  if (end === -1) return lockfile;
  const envDocument = load(lockfile.slice(4, end), {
    schema: FAILSAFE_SCHEMA,
  }) as { importers?: Record<string, JsonObject> } | null;
  const importer = envDocument?.importers?.["."] ?? {};
  const hasOtherEntries = Object.keys(importer).some(
    (key) =>
      key !== "packageManagerDependencies" && key !== "configDependencies",
  );
  if (
    hasOtherEntries ||
    Object.keys((importer.configDependencies as JsonObject | undefined) ?? {})
      .length > 0
  ) {
    return lockfile;
  }
  return lockfile.slice(end + "\n---\n".length);
};

const getRunningPnpmVersion = (cwd: string): string | undefined => {
  try {
    return execFileSync("pnpm", ["--version"], {
      cwd,
      encoding: "utf8",
    }).trim();
  } catch {
    return undefined;
  }
};

/**
 * The running pnpm can be older than the version pob requires, for example in
 * the renovate workflow after a pnpm major update.
 */
export const getPnpmArgs = (cwd: string, versionRange: string): string[] => {
  const runningVersion = getRunningPnpmVersion(cwd);
  return runningVersion && satisfies(runningVersion, versionRange)
    ? []
    : ["with", versionRange];
};

export const isPnpmEnabled = (ctx: PackageContext): boolean =>
  ctx.facts.isRoot && ctx.facts.packageManager === "pnpm";

/** booleans are read as strings: other values are placeholders of pnpm */
const parseAllowBuilds = (value: unknown): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries((value as JsonObject | undefined) ?? {}).map(
      ([key, allowed]) => {
        if (allowed === "true") return [key, true];
        if (allowed === "false") return [key, false];
        return [key, allowed];
      },
    ),
  );

const minimumReleaseAgeMinutes = 1440 * 2.5;

const writePnpmWorkspace = async (ctx: PackageContext): Promise<void> => {
  const { pkg, output } = ctx;
  const workspace = ctx.model(
    "pnpmWorkspace",
    "pnpm-workspace.yaml",
    parsePnpmWorkspace,
  );

  const allowBuilds = parseAllowBuilds(workspace.get("allowBuilds"));
  // set even before a package needs them: the root is generated before its
  // packages, and an ignored build makes pnpm fail
  for (const name of [
    ...trustedBuilds,
    ...(hasVscodeExtension(ctx) ? vscodeExtensionTrustedBuilds : []),
  ]) {
    if (typeof allowBuilds[name] !== "boolean") allowBuilds[name] = true;
  }
  workspace.set("allowBuilds", allowBuilds);
  const pendingAllowBuilds = Object.keys(allowBuilds).filter(
    (name) => typeof allowBuilds[name] !== "boolean",
  );
  if (pendingAllowBuilds.length > 0) {
    ctx.warn(
      `pnpm-workspace.yaml: set allowBuilds to true or false for ${pendingAllowBuilds.join(", ")}`,
    );
  }

  const workspaces = pkg.get("workspaces");
  if (workspaces) workspace.set("packages", workspaces);
  else workspace.delete("packages");
  workspace.set("savePrefix", ctx.config.project.type === "app" ? "" : "^");
  workspace.set("minimumReleaseAge", minimumReleaseAgeMinutes);
  // keeps the entries added by renovate for security updates, or by hand,
  // except the own packages (pob decides them from what is installed) and the
  // ones no longer needed: not in the lockfile, or pinned to a version
  // published before the minimum release age
  const lockfile = ctx.initial.read("pnpm-lock.yaml");
  const resolved =
    lockfile === undefined ? undefined : parseLockfilePackages(lockfile);
  const keptEntries = await pruneReleaseAgeEntries(
    (workspace.get<string[]>("minimumReleaseAgeExclude") ?? []).filter(
      (entry) => !isOwnPackageReleaseAgeEntry(entry),
    ),
    {
      resolved,
      lookup: ctx.options.lookupPublishTime ?? fetchPublishTime,
      now: new Date(),
      minimumReleaseAgeMinutes,
    },
  );
  workspace.set("minimumReleaseAgeExclude", [
    ...new Set([
      ...releaseAgeExclusions(
        new Set([
          ...getDeclaredPackageNames(ctx),
          ...getResolvedOwnPackageNames(resolved),
        ]),
        { globs: true },
      ),
      ...keptEntries,
    ]),
  ]);
  // fails on a version published with weaker trust evidence than an earlier
  // one (no provenance after trusted publishing): the trace of a stolen token
  workspace.set("trustPolicy", "no-downgrade");
  // exclusions are decided per repository, by hand, each with its reason;
  // pruning drops them once the lockfile no longer resolves them
  workspace.set("trustPolicyExcludePrune", true);
  // true by default, deprecated: pnpm 13 does not read it
  workspace.delete("dedupePeerDependents");
  workspace.set("nodeLinker", "hoisted");
  if (hasDocumentation(ctx)) {
    workspace.set("overrides", {
      ...workspace.get<JsonObject>("overrides"),
      ...documentationOverrides,
    });
  }

  const initialContent = ctx.initial.read("pnpm-workspace.yaml");
  output.merged(
    "pnpm-workspace.yaml",
    workspace,
    (model) => keepYamlComments(initialContent, serializeYamlConfig(model)),
    { format: "oxfmt" },
  );
};

/** pob:core:pnpm: pnpm-workspace.yaml, devEngines.packageManager */
export const pnpmStep = defineStep<PackageContext>({
  name: "pnpm",
  // MonorepoWorkspaces sets workspaces: the yeoman generator read it before
  reads: ["pkg.workspaces", ...releaseAgeReads],
  writes: [
    "pkg.packageManager",
    "pkg.devEngines.packageManager",
    "pnpmWorkspace",
    "files:pnpm-lock.yaml",
    "files:pnpm-workspace.yaml",
    "files:package-lock.json",
    "files:yarn.lock",
  ],
  async run(ctx) {
    const { pkg, output } = ctx;

    if (!isPnpmEnabled(ctx)) {
      if (pkg.get<string>("packageManager")?.startsWith("pnpm@")) {
        pkg.delete("packageManager");
      }
      if (pkg.get("devEngines.packageManager.name") === "pnpm") {
        pkg.delete("devEngines.packageManager");
      }
      output.removed("pnpm-lock.yaml");
      output.removed("pnpm-workspace.yaml");
      return;
    }

    // devEngines.packageManager is read by pnpm/action-setup. onFail is
    // "ignore": otherwise pnpm writes its version in pnpm-lock.yaml and it has
    // to be updated by hand. The version is checked by engines.pnpm.
    pkg.delete("packageManager");
    pkg.set("devEngines.packageManager", {
      name: "pnpm",
      version: getPnpmVersionRanges(
        ctx.initial.readJson<JsonObject>("package.json") ?? {},
      ).devEnginesRange,
      onFail: "ignore",
    });

    const lockfile = ctx.initial.read("pnpm-lock.yaml");
    if (lockfile !== undefined) {
      const newLockfile = removePackageManagerLockfileDocument(lockfile);
      if (newLockfile !== lockfile) output.owned("pnpm-lock.yaml", newLockfile);
    }

    await writePnpmWorkspace(ctx);

    output.removed("package-lock.json");
    output.removed("yarn.lock");
  },
});
