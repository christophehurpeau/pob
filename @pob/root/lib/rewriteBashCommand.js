/**
 * Rewrites a Bash command run by Claude Code so that tools go through the
 * project's package manager and scripts: `npx eslint .` becomes
 * `pnpm run lint:oxlint`, `npm test` becomes `pnpm test` in a pnpm project...
 *
 * A command is only rewritten when its meaning is kept: anything the parser
 * cannot read statically is left as is.
 */

import { existsSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { forEachChild, parse } from "unbash";
import { detectFromLockfiles } from "./which-pm-runs.js";

/**
 * @typedef {import("unbash").Word} Word
 * @typedef {import("unbash").Command} Command
 * @typedef {import("unbash").SyntaxNode} SyntaxNode
 * @typedef {"npm" | "pnpm" | "yarn" | "bun"} PackageManager
 * @typedef {{ text: string, value: string | undefined }} Arg
 * @typedef {{ from: string, to: string }} Rewrite
 * @typedef {{ command: string, rewrites: Rewrite[], askReasons: string[] }} RewriteResult
 * @typedef {{ dir: string | undefined }} DirState
 * @typedef {{
 *   kind: "exec",
 *   runnerPm: PackageManager | undefined,
 *   download: boolean,
 *   tool: string,
 *   versioned: boolean,
 *   args: Arg[],
 * } | {
 *   kind: "run",
 *   runnerPm: PackageManager,
 *   script: string,
 *   args: Arg[],
 * }} Invocation
 */

const KEYWORDS_REGEXP =
  /\b(?:npx|pnpx|bunx|pnpm|yarn|npm|bun|eslint|oxlint|vitest|jest|tsc|prettier|node_modules)\b/;

const KNOWN_TOOLS = new Set([
  "eslint",
  "oxlint",
  "vitest",
  "jest",
  "tsc",
  "prettier",
]);

const LINT_SHARED_FLAGS = new Set(["--fix", "--quiet"]);

const GLOB_REGEXP = /[*?[\]{}]/;

/**
 * A directory without a file oxlint supports would make it fail, and `&&`
 * would skip eslint: createLintStagedConfig.js passes it too.
 * @type {Arg}
 */
const OXLINT_NO_ERROR_ON_UNMATCHED = {
  text: "--no-error-on-unmatched-pattern",
  value: "--no-error-on-unmatched-pattern",
};

/** tsc options for which the project's `tsc` script is equivalent. */
const TSC_SCRIPT_EQUIVALENT_OPTIONS = new Set([
  "--noEmit",
  "-b",
  "--build",
  "--pretty",
]);

const TEST_RUNNER_OPTIONS_WITH_VALUE = new Set([
  "-t",
  "--testNamePattern",
  "-c",
  "--config",
  "-r",
  "--root",
  "--dir",
  "--project",
  "--reporter",
  "--reporters",
  "--outputFile",
  "--environment",
  "--shard",
  "--pool",
  "--maxWorkers",
  "--testTimeout",
  "--retry",
  "--bail",
  "--mode",
  "--exclude",
  "--selectProjects",
  "--testPathPattern",
]);

/** A test script that runs the test runner itself, not another package's test script. */
const SCRIPT_COMMAND_SEPARATOR_REGEXP = /[;&|]/;

/**
 * The test runner of a script that runs only it: the arguments appended by
 * `pnpm test <args>` reach it, and nothing else runs before it.
 *
 * @param {string} script
 * @returns {string | undefined}
 */
const testScriptRunner = (script) => {
  if (SCRIPT_COMMAND_SEPARATOR_REGEXP.test(script)) return undefined;
  const words = script
    .trim()
    .split(/\s+/)
    .filter((word) => !/^\w+=/.test(word));
  const [bin, first] = words;
  if (bin === "vitest" || bin === "jest") return bin;
  if (bin === "node" && words.includes("--test")) return "node";
  if (bin === "bun" && first === "test") return "bun";
  return undefined;
};

/**
 * `pnpm run --dir '../..' test -- 'packages/a'`, as pob writes it: a single
 * command running another package's test script.
 *
 * @param {string} script
 */
const delegatesTestScript = (script) =>
  !SCRIPT_COMMAND_SEPARATOR_REGEXP.test(script) &&
  /^(?:pnpm|yarn|npm|bun)\s(?:\S+\s)*test(?:\s|$)/.test(script.trim());

const VITEST_SUBCOMMANDS_TO_KEEP = new Set([
  "watch",
  "dev",
  "bench",
  "list",
  "typecheck",
  "init",
  "related",
]);

/** @param {Word | import("unbash").Assignment} word */
const isStatic = (word) => {
  if (word.type !== "Word") return false;
  if (!word.parts) return true;
  return word.parts.every(
    (part) =>
      part.type === "Literal" ||
      part.type === "SingleQuoted" ||
      (part.type === "DoubleQuoted" &&
        (part.parts ?? []).every((inner) => inner.type === "Literal")),
  );
};

/** @param {Word | import("unbash").Assignment} word @returns {Arg} */
const toArg = (word) => ({
  text: word.text,
  value: isStatic(word) ? /** @type {Word} */ (word).value : undefined,
});

const joinCommand = (/** @type {string[]} */ ...parts) =>
  parts.filter(Boolean).join(" ");

const argsText = (/** @type {Arg[]} */ args) =>
  args.map((arg) => arg.text).join(" ");

/** @param {string} value */
const quoteArg = (value) =>
  /^[\w./@:+=-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;

/** @param {string} filePath */
const readJson = (filePath) => {
  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch {
    return undefined;
  }
};

/** @param {string} dir @returns {Generator<string>} */
function* ancestors(dir) {
  let current = dir;
  while (true) {
    yield current;
    const parent = path.dirname(current);
    if (parent === current) return;
    current = parent;
  }
}

/** @param {unknown} name @returns {PackageManager | undefined} */
const toPackageManager = (name) =>
  name === "npm" || name === "pnpm" || name === "yarn" || name === "bun"
    ? name
    : undefined;

/** @param {any} pkg @returns {PackageManager | undefined} */
const packageManagerFromPackageJson = (pkg) => {
  if (typeof pkg?.packageManager === "string") {
    return toPackageManager(pkg.packageManager.split("@")[0]);
  }
  const devEnginesPm = pkg?.devEngines?.packageManager;
  const devEnginesName = Array.isArray(devEnginesPm)
    ? devEnginesPm[0]?.name
    : devEnginesPm?.name;
  return toPackageManager(devEnginesName);
};

const createProjectReader = () => {
  /** @type {Map<string, any>} */
  const packageJsonCache = new Map();
  /** @param {string} dir */
  const readPackageJson = (dir) => {
    if (!packageJsonCache.has(dir)) {
      const filePath = path.join(dir, "package.json");
      packageJsonCache.set(
        dir,
        existsSync(filePath) ? (readJson(filePath) ?? null) : null,
      );
    }
    return packageJsonCache.get(dir);
  };

  return {
    /** @param {string} dir @returns {{ dir: string, scripts: Record<string, string> } | undefined} */
    nearestPackage: (dir) => {
      for (const current of ancestors(dir)) {
        const pkg = readPackageJson(current);
        if (pkg) return { dir: current, scripts: pkg.scripts ?? {} };
      }
      return undefined;
    },
    /** @param {string} dir @returns {TestRunnerPackage | undefined} */
    testRunnerPackage: (dir) => {
      for (const current of ancestors(dir)) {
        const testScript = readPackageJson(current)?.scripts?.test;
        const runner =
          typeof testScript === "string"
            ? testScriptRunner(testScript)
            : undefined;
        if (runner) return { dir: current, runner };
      }
      return undefined;
    },
    /** @param {string} dir @returns {PackageManager | undefined} */
    packageManager: (dir) => {
      for (const current of ancestors(dir)) {
        const fromPackageJson = packageManagerFromPackageJson(
          readPackageJson(current),
        );
        if (fromPackageJson) return fromPackageJson;
        const fromLockfile = toPackageManager(
          detectFromLockfiles(current)?.name,
        );
        if (fromLockfile) return fromLockfile;
      }
      return undefined;
    },
    /** @param {string} dir @param {string} bin */
    hasBin: (dir, bin) => {
      for (const current of ancestors(dir)) {
        if (existsSync(path.join(current, "node_modules", ".bin", bin))) {
          return true;
        }
      }
      return false;
    },
  };
};

/** @param {PackageManager} pm @param {string} script @param {Arg[]} args */
const runScript = (pm, script, args) => {
  const base =
    script === "test" && pm !== "bun" ? `${pm} test` : `${pm} run ${script}`;
  if (args.length === 0) return base;
  return pm === "npm"
    ? joinCommand(base, "--", argsText(args))
    : joinCommand(base, argsText(args));
};

/** @param {PackageManager} pm @param {string} bin @param {Arg[]} args */
const execBin = (pm, bin, args) => {
  const prefix = {
    pnpm: "pnpm exec",
    yarn: "yarn",
    npm: "npx --no-install",
    bun: "bun run",
  }[pm];
  return joinCommand(prefix, bin, argsText(args));
};

/** @param {string} spec */
const parsePackageSpec = (spec) => {
  const versionAt = spec.indexOf("@", 1);
  return versionAt === -1
    ? { tool: spec, versioned: false }
    : { tool: spec.slice(0, versionAt), versioned: true };
};

/**
 * @param {Arg[]} args arguments after the runner (`npx`, `pnpm exec`...)
 * @param {{ runnerPm: PackageManager | undefined, download: boolean, optionsWithoutValue?: Set<string> }} options
 * @returns {Invocation | undefined}
 */
const parseExec = (args, { runnerPm, download, optionsWithoutValue }) => {
  let index = 0;
  while (index < args.length) {
    const value = args[index].value;
    if (value === undefined) return undefined;
    if (value === "--") {
      index++;
      break;
    }
    if (!value.startsWith("-")) break;
    // -p/--package/-c change what runs: leave them alone.
    if (!optionsWithoutValue?.has(value)) return undefined;
    index++;
  }
  const spec = args[index]?.value;
  if (!spec || spec.startsWith("-")) return undefined;
  return {
    kind: "exec",
    runnerPm,
    download,
    ...parsePackageSpec(spec),
    args: args.slice(index + 1),
  };
};

const NPX_OPTIONS = new Set(["-y", "--yes", "--no-install", "--no", "-q"]);

/** @param {PackageManager} runnerPm @param {string | undefined} script @param {Arg[]} rest @returns {Invocation | undefined} */
const parseRun = (runnerPm, script, rest) => {
  if (!script || script.startsWith("-")) return undefined;
  // npm needs `--` before the script arguments, the others do not.
  const args = rest[0]?.value === "--" ? rest.slice(1) : rest;
  return { kind: "run", runnerPm, script, args };
};

/** @param {string} tool @param {Arg[]} args @returns {Invocation} */
const directExec = (tool, args) => ({
  kind: "exec",
  runnerPm: undefined,
  download: false,
  tool,
  versioned: false,
  args,
});

/** @param {Arg[]} args @returns {Invocation | undefined} */
const parseNpm = (args) => {
  switch (args[0]?.value) {
    case "run":
    case "run-script":
      return parseRun("npm", args[1]?.value, args.slice(2));
    case "test":
    case "t":
      return parseRun("npm", "test", args.slice(1));
    case "exec":
    case "x":
      return parseExec(args.slice(1), {
        runnerPm: "npm",
        download: true,
        optionsWithoutValue: NPX_OPTIONS,
      });
    default:
      return undefined;
  }
};

/**
 * `pnpm run eslint`, `yarn run eslint`, `bun run eslint` run the binary when
 * there is no such script.
 *
 * @param {PackageManager} runnerPm @param {Arg[]} rest arguments after `run` @param {Record<string, string>} scripts
 * @returns {Invocation | undefined}
 */
const parsePmRun = (runnerPm, rest, scripts) => {
  const target = rest[0]?.value;
  if (target && !scripts[target] && KNOWN_TOOLS.has(target)) {
    return parseExec(rest, { runnerPm, download: false });
  }
  return parseRun(runnerPm, target, rest.slice(1));
};

/** @param {"pnpm" | "yarn"} pm @param {Arg[]} args @param {Record<string, string>} scripts @returns {Invocation | undefined} */
const parsePnpmOrYarn = (pm, args, scripts) => {
  const first = args[0]?.value;
  switch (first) {
    case undefined:
      return undefined;
    case "exec":
      return parseExec(args.slice(1), { runnerPm: pm, download: false });
    case "dlx":
      return parseExec(args.slice(1), { runnerPm: pm, download: true });
    case "test":
      return parseRun(pm, "test", args.slice(1));
    case "run":
    case "run-script":
      return parsePmRun(pm, args.slice(1), scripts);
    default:
      if (scripts[first]) return parseRun(pm, first, args.slice(1));
      // `yarn eslint` and `pnpm eslint` run the binary.
      if (KNOWN_TOOLS.has(first)) {
        return parseExec(args, { runnerPm: pm, download: false });
      }
      return undefined;
  }
};

/** @param {Arg[]} args @param {Record<string, string>} scripts @returns {Invocation | undefined} */
const parseBun = (args, scripts) => {
  switch (args[0]?.value) {
    case "x":
      return parseExec(args.slice(1), { runnerPm: "bun", download: true });
    case "run":
      return parsePmRun("bun", args.slice(1), scripts);
    default:
      // `bun test` is bun's own test runner, not the test script.
      return undefined;
  }
};

/**
 * Reads what a command runs, independently of the project.
 *
 * @param {Arg} name
 * @param {Arg[]} args
 * @param {Record<string, string>} scripts
 * @returns {Invocation | undefined}
 */
const parseInvocation = (name, args, scripts) => {
  const command = name.value;
  switch (command) {
    case undefined:
      return undefined;
    case "npx":
      return parseExec(args, {
        runnerPm: "npm",
        download: true,
        optionsWithoutValue: NPX_OPTIONS,
      });
    case "pnpx":
      return parseExec(args, { runnerPm: "pnpm", download: true });
    case "bunx":
      return parseExec(args, { runnerPm: "bun", download: true });
    case "npm":
      return parseNpm(args);
    case "pnpm":
    case "yarn":
      return parsePnpmOrYarn(command, args, scripts);
    case "bun":
      return parseBun(args, scripts);
    default: {
      const binMatch = /^(?:\.\/)?node_modules\/\.bin\/([^/]+)$/.exec(command);
      if (binMatch) return directExec(binMatch[1], args);
      if (KNOWN_TOOLS.has(command)) return directExec(command, args);
      return undefined;
    }
  }
};

/**
 * @typedef {{ dir: string, runner: string }} TestRunnerPackage
 * @typedef {{
 *   pm: PackageManager,
 *   dir: string,
 *   packageDir: string,
 *   scripts: Record<string, string>,
 *   atPackageRoot: boolean,
 *   hasBin: (bin: string) => boolean,
 *   testRunnerPackage: () => TestRunnerPackage | undefined,
 * }} Project
 * `compound` replacements cannot follow prefix assignments (`FOO=1 { a; }`)
 * nor wrappers (`env { a; }`).
 * @typedef {{ to: string, compound?: boolean } | { ask: string } | undefined} Resolution
 */

/** @param {Arg[]} args @param {Set<string>} optionsWithValue */
const splitPaths = (args, optionsWithValue) => {
  /** @type {number[]} */
  const pathIndexes = [];
  for (let index = 0; index < args.length; index++) {
    const value = args[index].value;
    if (value?.startsWith("-")) {
      if (optionsWithValue.has(value)) index++;
      continue;
    }
    pathIndexes.push(index);
  }
  return pathIndexes;
};

/**
 * Rewrites a binary run by a runner that is not the project's one, or that
 * downloads it although it is installed.
 *
 * @param {Extract<Invocation, { kind: "exec" }>} invocation
 * @param {Project} project
 * @returns {Resolution}
 */
const resolveGenericExec = (invocation, project) => {
  if (project.hasBin(invocation.tool) && !invocation.versioned) {
    const usesProjectRunner =
      invocation.runnerPm === undefined ||
      (invocation.runnerPm === project.pm && !invocation.download) ||
      (invocation.runnerPm === "npm" && project.pm === "npm");
    if (usesProjectRunner) return undefined;
    return { to: execBin(project.pm, invocation.tool, invocation.args) };
  }
  if (invocation.download) {
    return {
      ask: `\`${invocation.tool}\` is not installed in the project: the command downloads and runs it.`,
    };
  }
  return undefined;
};

/** Same check as createLintStagedConfig.js. @param {string} value */
const isOxlintSupportedFile = (value) =>
  /\.[cm]?[jt]sx?$/.test(value) && !value.endsWith(".d.ts");

/** @param {string} dir @param {string} value */
const isDirectory = (dir, value) => {
  try {
    return statSync(path.resolve(dir, value)).isDirectory();
  } catch {
    return false;
  }
};

/**
 * Options eslint and oxlint read the same way: with any other option, eslint
 * runs alone.
 *
 * @param {Arg[]} args
 */
const hasOnlySharedLintOptions = (args) => {
  for (let index = 0; index < args.length; index++) {
    const value = args[index].value;
    if (value === undefined || !value.startsWith("-")) continue;
    if (/^--max-warnings=\d+$/.test(value)) continue;
    if (value === "--max-warnings") {
      if (!/^\d+$/.test(args[index + 1]?.value ?? "")) return false;
      index++;
      continue;
    }
    if (!LINT_SHARED_FLAGS.has(value)) return false;
  }
  return true;
};

/**
 * eslint runs on every file it got, oxlint only on the files it supports,
 * like createLintStagedConfig.js: eslint keeps the rules oxlint does not have.
 *
 * @param {Extract<Invocation, { kind: "exec" }>} invocation
 * @param {Project} project
 * @returns {Resolution}
 */
const resolveEslint = (invocation, project) => {
  const { args } = invocation;
  const canAddOxlint =
    project.hasBin("oxlint") &&
    project.hasBin("eslint") &&
    args.every((arg) => arg.value !== undefined) &&
    hasOnlySharedLintOptions(args);
  if (!canAddOxlint) return resolveGenericExec(invocation, project);

  const { pm, scripts } = project;
  const pathIndexes = new Set(splitPaths(args, new Set(["--max-warnings"])));
  const paths = args.filter((_, index) => pathIndexes.has(index));
  const options = args.filter((_, index) => !pathIndexes.has(index));

  const wholePackage =
    project.atPackageRoot &&
    options.length === 0 &&
    paths.every((arg) => arg.value === ".");
  if (wholePackage) {
    const oxlint = scripts["lint:oxlint"]
      ? runScript(pm, "lint:oxlint", [])
      : execBin(pm, "oxlint", [OXLINT_NO_ERROR_ON_UNMATCHED]);
    const eslint = scripts["lint:eslint"]
      ? runScript(pm, "lint:eslint", [])
      : execBin(pm, "eslint", []);
    return { to: `{ ${oxlint} && ${eslint}; }`, compound: true };
  }

  // oxlint does not expand quoted globs, eslint does.
  const oxlintPaths = paths.filter(
    (arg) =>
      !GLOB_REGEXP.test(arg.value ?? "") &&
      (isOxlintSupportedFile(arg.value ?? "") ||
        isDirectory(project.dir, arg.value ?? "")),
  );
  const eslint = execBin(pm, "eslint", args);
  if (paths.length > 0 && oxlintPaths.length === 0) return { to: eslint };
  return {
    to: `{ ${execBin(pm, "oxlint", [OXLINT_NO_ERROR_ON_UNMATCHED, ...options, ...oxlintPaths])} && ${eslint}; }`,
    compound: true,
  };
};

/** @param {Extract<Invocation, { kind: "exec" }>} invocation @param {Project} project @returns {Resolution} */
const resolveOxlint = (invocation, project) => {
  if (invocation.args.length === 0 && project.scripts["lint:oxlint"]) {
    return { to: runScript(project.pm, "lint:oxlint", []) };
  }
  return resolveGenericExec(invocation, project);
};

/**
 * A monorepo package test script that delegates to the root adds its own
 * filter, and the runner ORs positional filters: `pnpm test src/a.test.ts`
 * would also run the whole package. Paths run from the root package instead.
 *
 * @param {Arg[]} args
 * @param {Project} project
 * @param {TestRunnerPackage} runnerPackage
 * @returns {Resolution | null} null when the package test script fits
 */
const resolveDelegatedTestPaths = (args, project, runnerPackage) => {
  const pathIndexes = splitPaths(args, TEST_RUNNER_OPTIONS_WITH_VALUE);
  if (pathIndexes.length === 0) return null;
  const runnerDir = runnerPackage.dir;
  if (runnerDir === project.packageDir) return null;

  const rebased = [...args];
  for (const index of pathIndexes) {
    const value = args[index].value;
    // A filter that is not a path cannot be scoped to the package from the root.
    if (value === undefined || !existsSync(path.resolve(project.dir, value))) {
      return undefined;
    }
    rebased[index] = {
      text: quoteArg(
        path.relative(runnerDir, path.resolve(project.dir, value)),
      ),
      value: undefined,
    };
  }
  return {
    to: `(cd ${quoteArg(path.relative(project.dir, runnerDir))} && ${runScript(project.pm, "test", rebased)})`,
    compound: true,
  };
};

/**
 * The test script runs the same runner as the command, itself or by
 * delegating to the test script of a parent package.
 *
 * @param {string} tool
 * @param {Project} project
 */
const findTestRunnerPackage = (tool, project) => {
  const packageScript = project.scripts.test;
  if (!packageScript) return undefined;
  const runnerPackage = project.testRunnerPackage();
  if (!runnerPackage) return undefined;
  if (runnerPackage.runner !== tool) return undefined;
  if (
    runnerPackage.dir !== project.packageDir &&
    !delegatesTestScript(packageScript)
  ) {
    return undefined;
  }
  return runnerPackage;
};

/** @param {Extract<Invocation, { kind: "exec" }>} invocation @param {Project} project @returns {Resolution} */
const resolveTestRunner = (invocation, project) => {
  const runnerPackage = findTestRunnerPackage(invocation.tool, project);
  if (!runnerPackage) return resolveGenericExec(invocation, project);
  let { args } = invocation;
  if (invocation.tool === "vitest") {
    const subcommand = args[0]?.value;
    if (subcommand === undefined && args.length > 0) return undefined;
    if (subcommand && VITEST_SUBCOMMANDS_TO_KEEP.has(subcommand)) {
      return resolveGenericExec(invocation, project);
    }
    if (subcommand === "run") args = args.slice(1);
  }
  const delegated = resolveDelegatedTestPaths(args, project, runnerPackage);
  if (delegated !== null) return delegated;
  return { to: runScript(project.pm, "test", args) };
};

/** @param {Extract<Invocation, { kind: "exec" }>} invocation @param {Project} project @returns {Resolution} */
const resolveTsc = (invocation, project) => {
  const scriptEquivalent = invocation.args.every(
    (arg) =>
      arg.value !== undefined && TSC_SCRIPT_EQUIVALENT_OPTIONS.has(arg.value),
  );
  if (project.scripts.tsc && scriptEquivalent) {
    return { to: runScript(project.pm, "tsc", []) };
  }
  return resolveGenericExec(invocation, project);
};

/** @param {Extract<Invocation, { kind: "exec" }>} invocation @param {Project} project @returns {Resolution} */
const resolvePrettier = (invocation, project) => {
  if (!project.scripts.format?.includes("oxfmt")) {
    return resolveGenericExec(invocation, project);
  }
  const { args } = invocation;
  if (args.some((arg) => arg.value === undefined)) {
    return resolveGenericExec(invocation, project);
  }
  const isWrite = (/** @type {Arg} */ arg) =>
    arg.value === "--write" || arg.value === "-w";
  const isCheck = (/** @type {Arg} */ arg) =>
    arg.value === "--check" || arg.value === "-c";
  const flags = args.filter((arg) => arg.value?.startsWith("-"));
  if (flags.some((arg) => !isWrite(arg) && !isCheck(arg))) {
    return resolveGenericExec(invocation, project);
  }
  const paths = args.filter((arg) => !arg.value?.startsWith("-"));
  const wholePackage =
    paths.length === 0 ||
    (project.atPackageRoot && paths.every((arg) => arg.value === "."));
  if (wholePackage) {
    if (flags.some(isCheck)) {
      return project.scripts["format:check"]
        ? { to: runScript(project.pm, "format:check", []) }
        : { to: execBin(project.pm, "oxfmt", [...flags, ...paths]) };
    }
    return { to: runScript(project.pm, "format", []) };
  }
  return {
    to: execBin(
      project.pm,
      "oxfmt",
      args.filter((arg) => !isWrite(arg)),
    ),
  };
};

/** @param {Invocation} invocation @param {Project} project @returns {Resolution} */
const resolveInvocation = (invocation, project) => {
  if (invocation.kind === "run") {
    if (invocation.runnerPm === project.pm) return undefined;
    if (!project.scripts[invocation.script]) return undefined;
    return { to: runScript(project.pm, invocation.script, invocation.args) };
  }
  if (invocation.versioned) return resolveGenericExec(invocation, project);
  switch (invocation.tool) {
    case "eslint":
      return resolveEslint(invocation, project);
    case "oxlint":
      return resolveOxlint(invocation, project);
    case "vitest":
    case "jest":
      return resolveTestRunner(invocation, project);
    case "tsc":
      return resolveTsc(invocation, project);
    case "prettier":
      return resolvePrettier(invocation, project);
    default:
      return resolveGenericExec(invocation, project);
  }
};

/**
 * The arguments of a command, when they all come before its redirections so
 * that they can be replaced as one range.
 *
 * @param {Command} node
 * @returns {(Word | import("unbash").Assignment)[] | undefined}
 */
const leadingArguments = (node) => {
  /** @type {(Word | import("unbash").Assignment)[]} */
  const args = [];
  let afterRedirection = false;
  for (const item of node.suffix) {
    if (item.type === "Word" || item.type === "Assignment") {
      if (afterRedirection) return undefined;
      args.push(item);
    } else {
      afterRedirection = true;
    }
  }
  return args;
};

/**
 * After prefix assignments or a wrapper, a `{ …; }` replacement is not valid
 * shell: only the runner changes there.
 *
 * @param {Invocation} invocation
 * @param {Project} project
 * @param {boolean} cannotBeCompound
 * @returns {Resolution}
 */
const resolveAt = (invocation, project, cannotBeCompound) => {
  const resolution = resolveInvocation(invocation, project);
  if (
    !cannotBeCompound ||
    !resolution ||
    !("to" in resolution) ||
    !resolution.compound
  ) {
    return resolution;
  }
  return invocation.kind === "exec"
    ? resolveGenericExec(invocation, project)
    : undefined;
};

/** @typedef {Word | import("unbash").Assignment} ArgNode */

const TIMEOUT_FLAGS = new Set([
  "--foreground",
  "--preserve-status",
  "-v",
  "--verbose",
]);
const TIMEOUT_OPTIONS_WITH_VALUE = new Set([
  "-s",
  "--signal",
  "-k",
  "--kill-after",
]);

/**
 * Index of the command run by `env`, `timeout` or `command`, or undefined when
 * an option makes it unclear.
 *
 * @param {string} wrapper
 * @param {ArgNode[]} args
 * @returns {number | undefined}
 */
const wrappedCommandIndex = (wrapper, args) => {
  let index = 0;
  /** @param {ArgNode | undefined} arg */
  const valueOf = (arg) => (arg && isStatic(arg) ? arg.value : undefined);
  switch (wrapper) {
    case "env":
      while (
        args[index]?.type === "Assignment" ||
        /^[a-z_]\w*=/i.test(valueOf(args[index]) ?? "")
      ) {
        index++;
      }
      break;
    case "timeout": {
      while (valueOf(args[index])?.startsWith("-")) {
        const option = valueOf(args[index]) ?? "";
        const isFlag =
          TIMEOUT_FLAGS.has(option) || /^--(?:signal|kill-after)=/.test(option);
        if (TIMEOUT_OPTIONS_WITH_VALUE.has(option)) index += 2;
        else if (isFlag) index++;
        else return undefined;
      }
      if (!/^\d+(?:\.\d+)?[smhd]?$/.test(valueOf(args[index]) ?? "")) {
        return undefined;
      }
      index++;
      break;
    }
    default:
      break;
  }
  const commandValue = valueOf(args[index]);
  if (commandValue === undefined || commandValue.startsWith("-")) {
    return undefined;
  }
  return index;
};

const WRAPPERS = new Set(["env", "timeout", "command"]);

/**
 * @param {Word} name
 * @param {ArgNode[]} args
 * @returns {{ name: Word, args: ArgNode[], wrapped: boolean } | undefined}
 */
const unwrapCommand = (name, args) => {
  let current = { name, args, wrapped: false };
  while (WRAPPERS.has(current.name.value)) {
    const index = wrappedCommandIndex(current.name.value, current.args);
    if (index === undefined) return undefined;
    current = {
      name: /** @type {Word} */ (current.args[index]),
      args: current.args.slice(index + 1),
      wrapped: true,
    };
  }
  return current;
};

/**
 * @param {string} command
 * @param {{ cwd: string, home?: string }} options
 * @returns {RewriteResult}
 */
export function rewriteBashCommand(command, { cwd, home = os.homedir() }) {
  /** @type {RewriteResult} */
  const unchanged = { command, rewrites: [], askReasons: [] };
  if (!KEYWORDS_REGEXP.test(command)) return unchanged;

  const ast = parse(command);
  if (ast.errors?.length) return unchanged;

  const reader = createProjectReader();
  /** @type {{ pos: number, end: number, from: string, to: string }[]} */
  const edits = [];
  /** @type {string[]} */
  const askReasons = [];

  /** @param {string | undefined} dir @param {string} target */
  const changeDir = (dir, target) => {
    if (dir === undefined) return undefined;
    if (target === "-") return undefined;
    if (target === "~") return home;
    if (target.startsWith("~/")) return path.join(home, target.slice(2));
    return path.resolve(dir, target);
  };

  /**
   * Follows `cd`: returns true when the command changes the directory.
   * @param {Command} node @param {string | undefined} nameValue @param {DirState} state
   */
  const followDirectoryChange = (node, nameValue, state) => {
    if (nameValue === "popd") {
      state.dir = undefined;
      return true;
    }
    if (nameValue !== "cd" && nameValue !== "pushd") return false;
    const words = node.suffix.filter((item) => item.type === "Word");
    if (words.length === 0) state.dir = changeDir(state.dir, "~");
    else if (words.length === 1 && isStatic(words[0])) {
      state.dir = changeDir(state.dir, words[0].value);
    } else state.dir = undefined;
    return true;
  };

  /** @param {Command} node @param {DirState} state */
  const visitCommand = (node, state) => {
    const name = node.name;
    if (!name) return;
    const nameValue = isStatic(name) ? name.value : undefined;
    if (followDirectoryChange(node, nameValue, state)) return;
    if (state.dir === undefined || nameValue === undefined) return;

    const leading = leadingArguments(node);
    if (!leading) return;
    const unwrapped = unwrapCommand(name, leading);
    if (!unwrapped) return;
    const { name: commandName, args: argNodes, wrapped } = unwrapped;

    const nearestPackage = reader.nearestPackage(state.dir);
    const pm = reader.packageManager(state.dir);
    if (!nearestPackage || !pm) return;
    const { scripts } = nearestPackage;

    const args = argNodes.map(toArg);
    const invocation = parseInvocation(toArg(commandName), args, scripts);
    if (!invocation) return;

    const dir = state.dir;
    /** @type {Project} */
    const project = {
      pm,
      dir,
      packageDir: nearestPackage.dir,
      scripts,
      atPackageRoot: nearestPackage.dir === dir,
      hasBin: (bin) => reader.hasBin(dir, bin),
      testRunnerPackage: () => reader.testRunnerPackage(dir),
    };
    const resolution = resolveAt(
      invocation,
      project,
      node.prefix.length > 0 || wrapped,
    );
    if (!resolution) return;
    if ("ask" in resolution) {
      askReasons.push(resolution.ask);
      return;
    }

    const end = argNodes.length > 0 ? argNodes.at(-1).end : commandName.end;
    const from = command.slice(commandName.pos, end);
    if (from === resolution.to) return;
    edits.push({ pos: commandName.pos, end, from, to: resolution.to });
  };

  /** @param {SyntaxNode} node @param {DirState} state */
  const visit = (node, state) => {
    switch (node.type) {
      case "Script":
        // Escaped backticks have their own decoded source: positions do not
        // match the command.
        if (node.source !== undefined) return;
        for (const statement of node.commands) visit(statement, state);
        return;
      case "CompoundList":
        for (const statement of node.commands) visit(statement, state);
        return;
      case "Statement":
        visit(node.command, state);
        return;
      case "AndOr":
        for (const child of node.commands) visit(child, state);
        return;
      case "Pipeline":
        // Each side of a pipe runs in its own subshell.
        for (const child of node.commands) {
          visit(child, node.commands.length > 1 ? { ...state } : state);
        }
        return;
      case "Subshell":
        visit(node.body, { ...state });
        return;
      case "Command": {
        visitCommand(node, state);
        const nested = { ...state };
        forEachChild(node, (child) => visit(child, nested));
        return;
      }
      default: {
        // Compound commands (if, for, while, case...): a `cd` inside them
        // makes the directory unknown for what follows.
        const nested = { ...state };
        forEachChild(node, (child) => visit(child, nested));
        if (nested.dir !== state.dir) state.dir = undefined;
      }
    }
  };

  visit(ast, { dir: cwd });

  // An outer command replaced as a whole keeps its nested commands as they are.
  /** @type {typeof edits} */
  const kept = [];
  for (const edit of edits.toSorted((a, b) => a.pos - b.pos || b.end - a.end)) {
    if (kept.length > 0 && edit.pos < kept.at(-1).end) continue;
    kept.push(edit);
  }

  let rewritten = command;
  for (const edit of kept.toReversed()) {
    rewritten =
      rewritten.slice(0, edit.pos) + edit.to + rewritten.slice(edit.end);
  }

  return {
    command: rewritten,
    rewrites: kept.map(({ from, to }) => ({ from, to })),
    askReasons,
  };
}
