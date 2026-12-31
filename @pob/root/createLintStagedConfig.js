import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "lint-staged/config";
import picomatch from "picomatch";
import { assertYarnBerry } from "./lib/assert-yarn-berry.js";
import { whichPmRuns } from "./lib/which-pm-runs.js";

const pm = whichPmRuns();

assertYarnBerry(pm);

const pkg = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf8"));

const { lockfile, configfile, installAndDedupe } = (() => {
  if (pm.name === "yarn") {
    return {
      lockfile: "yarn.lock",
      configfile: ".yarnrc.yml",
      installAndDedupe: [
        // suppress useless error codes and reformat and sort yarnrc.yml.
        `yarn config set logFilters --json '[
    {"code": "YN0002","level": "discard"},
    {"code": "YN0007","level": "discard"},
    {"code": "YN0008","level": "discard"},
    {"code": "YN0013","level": "discard"},
    {"code": "YN0018","level": "discard"},
    {"code": "YN0060","level": "discard"},
    {"code": "YN0061","level": "discard"}
  ]'`,
        "yarn",
        "yarn dedupe",
        "yarn config unset logFilters",
      ],
    };
  }
  if (pm.name === "npm") {
    return {
      lockfile: "package-lock.json",
      installAndDedupe: ["npm install", "npm dedupe"],
    };
  }
  if (pm.name === "bun") {
    return {
      lockfile: "bun.lock",
      // bun has no dedupe: the lockfile pass of bun-dedup is the equivalent,
      // it only rewrites the lockfile
      installAndDedupe: pkg.devDependencies?.["bun-dedup"]
        ? ["bun i", "bun run bun-dedupe --no-clusters", "bun i"]
        : ["bun i"],
    };
  }
  if (pm.name === "pnpm") {
    return {
      lockfile: "pnpm-lock.yaml",
      installAndDedupe: ["pnpm install", "pnpm dedupe"],
    };
  }

  throw new Error(
    `Package manager not supported: ${pm.name}. Please run with yarn, npm, bun or pnpm !`,
  );
})();

const workspaces = pkg.workspaces || false;

const workspacesPattern = (() => {
  if (!workspaces) return undefined;
  return workspaces.length === 1 ? workspaces[0] : `{${workspaces.join(",")}}`;
})();

// written by pob, projects not yet migrated do not have it
const DEDUPE_CHECK = pkg.scripts?.["dedupe:check"]
  ? `${pm.name} run dedupe:check`
  : undefined;

const OXFMT = "oxfmt --no-error-on-unmatched-pattern";
// Above this many files, commands run on the whole project instead.
const MAX_FILENAMES = 100;
const ESLINT_FIX = "eslint --fix --quiet";
const OXLINT_FIX = "oxlint --fix --quiet --no-error-on-unmatched-pattern";

// projects not yet migrated by pob have no oxlint config
const hasOxlint = fs.existsSync(path.resolve(".oxlintrc.json"));
const isCodeFile = (filename) => /\.[cm]?[jt]sx?$/.test(filename);
const isOxlintSupportedFile = (filename) =>
  isCodeFile(filename) && !filename.endsWith(".d.ts");

// oxfmt runs after the linters, as their fixes are not formatted.
const CODE_COMMANDS = [hasOxlint && OXLINT_FIX, ESLINT_FIX, OXFMT].filter(
  Boolean,
);

// a monorepo without packages has no tsconfig.json, and tsc fails without one
const hasTsconfig = fs.existsSync(path.resolve("tsconfig.json"));

// same compiler as the "tsc" script added by pob: tsrs and tsc do not share
// their .tsbuildinfo
const TSC = pkg.devDependencies?.tsrs ? "tsrs" : "tsc";

// type-checks the typescript run in place. Without it, as in node apps, the
// package tsconfig.json includes these files.
const hasTsconfigTools = fs.existsSync(path.resolve("tsconfig.tools.json"));

const getSrcDirectories = () => {
  if (workspacesPattern) {
    return `${workspacesPattern}/{src,lib}`;
  }

  return "{src,lib}";
};

// Changing the lockfile, the package manager config or any package.json
// requires a reinstall before anything else runs.
const getPmFilesPattern = () =>
  `{${lockfile},${configfile ? `${configfile},` : ""}package.json${
    workspaces
      ? `,${workspaces.map((workspacePath) => `${workspacePath}/package.json`).join(",")}`
      : ""
  }}`;

// tsc must also run when the typescript project layout or the dependencies
// change, not only when a source file changes.
const getTscTriggerPattern = (srcDirectories) =>
  `{${[
    `${srcDirectories}/**/*.{ts,tsx}`,
    "tsconfig*.json",
    "package.json",
    workspacesPattern && `${workspacesPattern}/tsconfig*.json`,
    workspacesPattern && `${workspacesPattern}/package.json`,
  ]
    .filter(Boolean)
    .join(",")}}`;

// typescript run in place, that no build includes
const getToolsPatterns = () => {
  const toolsPattern = "{scripts,e2e}/**/*.{ts,mts,cts}";
  return [
    toolsPattern,
    workspacesPattern && `${workspacesPattern}/${toolsPattern}`,
  ].filter(Boolean);
};

const getGitAddPmFilesCommand = () =>
  `git add ${lockfile}${configfile ? ` ${configfile}` : ""}${pm.name === "yarn" ? " .yarn" : ""}`;

/**
 * Matches a file against a list of patterns, with the same picomatch options
 * lint-staged itself uses (see lint-staged/lib/matchFiles.js), so both config
 * flavors match the exact same files.
 */
const createMatcher = (patterns) => {
  const matchers = patterns.map((pattern) =>
    picomatch(pattern, {
      dot: true,
      // If the pattern doesn't look like a path, match against the basename in
      // every directory.
      matchBase: !pattern.includes("/"),
      posixSlashes: true,
      strictBrackets: true,
    }),
  );

  return (filename) => matchers.some((isMatch) => isMatch(filename));
};

// lint-staged passes absolute paths unless `relative: true` is set.
const toRelativePosixPath = (filename) =>
  (path.isAbsolute(filename)
    ? path.relative(process.cwd(), filename)
    : filename
  )
    .split(path.sep)
    .join("/");

const withFilenames = (command, filenames) =>
  `${command} "${filenames.join('" "')}"`;

/**
 * Legacy: one entry per pattern group, each running its own oxfmt and eslint on
 * the files it matched. Kept behind POB_LEGACY_LINT_STAGED_CONFIG.
 */
const createLegacyConfig = ({
  buildTasks,
  cssPattern,
  otherJsonPattern,
  pmFilesPattern,
  rootConfigPattern,
  rootFilesPattern,
  configDirsCodePattern,
  srcCodePattern,
  srcDocsPattern,
  tscTriggerPattern,
  workspaceConfigPattern,
}) =>
  defineConfig({
    [pmFilesPattern]: (filenames) => {
      const packagejsonFilenames = filenames.filter((filename) =>
        filename.endsWith(".json"),
      );

      return [
        ...installAndDedupe,
        DEDUPE_CHECK,
        pkg.scripts?.checks ? `${pm.name} run checks` : undefined,
        ESLINT_FIX,
        packagejsonFilenames.length === 0
          ? undefined
          : withFilenames("oxfmt", packagejsonFilenames),
        getGitAddPmFilesCommand(),
      ].filter(Boolean);
    },
    [otherJsonPattern]: [OXFMT],
    [srcDocsPattern]: [OXFMT],
    [rootFilesPattern]: [OXFMT],
    [srcCodePattern]: CODE_COMMANDS,
    [configDirsCodePattern]: CODE_COMMANDS,
    [rootConfigPattern]: CODE_COMMANDS,
    ...(workspaceConfigPattern && {
      [workspaceConfigPattern]: CODE_COMMANDS,
    }),
    [cssPattern]: [OXFMT],
    // Tasks are declared as functions so that lint-staged does not append the
    // matched filenames: both commands build the whole project.
    ...(buildTasks.length > 0 && { [tscTriggerPattern]: buildTasks }),
  });

/**
 * A single entry, which builds the command list itself: oxfmt and eslint each
 * run once on all the files they should handle, instead of once per pattern
 * group, and the build runs after them instead of alongside.
 *
 * oxfmt receives every staged file, and the linters every staged code file: they
 * skip the files ignored by their config, so no file is left out because of the
 * directory it is in.
 */
const createConfig = ({
  hasRollup,
  pmFilesPattern,
  toolsPatterns,
  tscTriggerPattern,
}) => {
  const matchesPmFiles = createMatcher([pmFilesPattern]);
  const matchesTscTrigger = createMatcher([tscTriggerPattern]);
  const matchesTools = createMatcher(toolsPatterns);

  // Both build the whole project, in parallel.
  const buildCommands = (
    hasRollup
      ? ["rollup --config rollup.config.mjs", hasTsconfig && `${TSC} -b`]
      : [hasTsconfig && TSC]
  ).filter(Boolean);

  const getToolsTscCommand = (isBuilding) => {
    if (hasTsconfigTools) return `${TSC} -p tsconfig.tools.json`;
    // already type-checked by the build
    if (!hasTsconfig || isBuilding) return undefined;
    return hasRollup ? `${TSC} -b` : TSC;
  };

  // A single function at the top level: lint-staged runs its commands
  // sequentially and does not append the matched filenames. A function inside a
  // list of tasks would have its commands run in parallel.
  return defineConfig({
    "*": (allStagedFiles) => {
      const filenames = allStagedFiles.map(toRelativePosixPath);
      const hasPmFiles = filenames.some(matchesPmFiles);
      const eslintFilenames = filenames.filter(
        (filename) => isCodeFile(filename) || matchesPmFiles(filename),
      );
      const isBuilding =
        buildCommands.length > 0 && filenames.some(matchesTscTrigger);

      // Running on the whole project is simpler and avoids too long command
      // lines when many files are staged.
      const withFilenamesOrWholeProject = (command, commandFilenames) => {
        if (commandFilenames.length === 0) return undefined;
        if (commandFilenames.length > MAX_FILENAMES) return command;
        return withFilenames(command, commandFilenames);
      };

      const getOxlintCommand = () => {
        if (!hasOxlint) return undefined;
        return withFilenamesOrWholeProject(
          OXLINT_FIX,
          eslintFilenames.filter(isOxlintSupportedFile),
        );
      };

      const getEslintCommand = () => {
        // eslint runs on the whole project when a package.json, the lockfile
        // or the package manager config changed, like in the legacy config,
        // as lint rules depend on the dependencies themselves.
        if (hasPmFiles) return ESLINT_FIX;
        return withFilenamesOrWholeProject(ESLINT_FIX, eslintFilenames);
      };

      return [
        ...(hasPmFiles ? [...installAndDedupe, DEDUPE_CHECK] : []),
        hasPmFiles && pkg.scripts?.checks ? `${pm.name} run checks` : undefined,
        getOxlintCommand(),
        getEslintCommand(),
        // after the linters, as their fixes are not formatted
        withFilenamesOrWholeProject(OXFMT, filenames),
        hasPmFiles ? getGitAddPmFilesCommand() : undefined,
        // after the tasks above, so that the build sees the formatted and
        // fixed files
        isBuilding ? buildCommands : undefined,
        // not in parallel with the build, which can write the same .tsbuildinfo
        filenames.some(matchesTools)
          ? getToolsTscCommand(isBuilding)
          : undefined,
      ].filter(Boolean);
    },
  });
};

export default function createLintStagedConfig() {
  const srcDirectories = getSrcDirectories();

  const hasRollup = Boolean(
    pkg.devDependencies && pkg.devDependencies["@pob/rollup-esbuild"],
  );

  const rootConfigPattern = "./*.{js,mjs,cjs,ts}";
  const workspaceConfigPattern = workspacesPattern
    ? `${workspacesPattern}/*.{js,mjs,cjs,ts}`
    : undefined;

  const patterns = {
    buildTasks: hasRollup
      ? [
          [
            () => "rollup --config rollup.config.mjs",
            hasTsconfig && (() => `${TSC} -b`),
          ].filter(Boolean),
        ] // run in parallel
      : [hasTsconfig && (() => TSC)].filter(Boolean),
    cssPattern: `{.storybook,${srcDirectories}}/**/*.css`,
    hasRollup,
    otherJsonPattern: "!(package|package-lock|.eslintrc).json",
    pmFilesPattern: getPmFilesPattern(),
    rootConfigPattern,
    rootFilesPattern: "./*.{yml,yaml,md,jsonc}",
    configDirsCodePattern: "{scripts,config,.storybook}/**/*.{js,mjs,cjs}",
    srcCodePattern: `${srcDirectories}/**/*.{js,ts,tsx}`,
    toolsPatterns: getToolsPatterns(),
    srcDocsPattern: `{.github,scripts,config,${srcDirectories}}/**/*.{yml,yaml,md}`,
    tscTriggerPattern: getTscTriggerPattern(srcDirectories),
    workspaceConfigPattern,
  };

  return process.env.POB_LEGACY_LINT_STAGED_CONFIG
    ? createLegacyConfig(patterns)
    : createConfig(patterns);
}
