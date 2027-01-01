// JS plugin of oxlint/*.json, see ./regexp.js. Named "import-js": "import" and
// "import-x" are reserved for oxlint's native plugin.
//
// The rules need resolvers and parsers, JS objects .oxlintrc.json cannot
// express, and settings per file, which oxlint overrides do not have: they get
// a context whose settings are computed here from the path of the file and
// `settings["import-js"]` of .oxlintrc.json.
import fs from "node:fs";
import path from "node:path";
import typescriptParser from "@typescript-eslint/parser";
import { createNodeResolver, rules } from "eslint-plugin-import-x";

/**
 * `settings["import-js"]` of .oxlintrc.json. oxlint does not inherit settings
 * through `extends`: a nested config repeats them.
 *
 * @typedef {{
 *   platform?: "react-native" | "react-native-web";
 *   coreModules?: string[];
 * }} ImportJsSettings
 */

/** @typedef {NonNullable<Parameters<typeof createNodeResolver>[0]>} NodeResolverOptions */

/** @type {Record<"module" | "commonjs" | "typescript", NodeResolverOptions>} */
const resolverOptionsByFileType = {
  module: { conditionNames: ["node", "import"] },
  commonjs: { conditionNames: ["require", "default", "node"] },
  typescript: {
    extensions: [".mjs", ".js", ".json", ".ts", ".tsx", ".d.ts", ".d.tsx"],
    // "require": bundlers like metro accept it for imports, and tsc reports the
    // packages node cannot import
    conditionNames: ["node", "import", "require"],
  },
};

// js files are needed to resolve node_modules
const reactNativeExtensions = [".js", ".cjs", ".mjs", ".ts", ".tsx"];

/**
 * Resolvers of every file of a platform, instead of the ones above.
 *
 * @type {Record<NonNullable<ImportJsSettings["platform"]>, NodeResolverOptions>}
 */
const resolverOptionsByPlatform = {
  "react-native": {
    extensions: [
      ...reactNativeExtensions,
      ".ios.ts",
      ".ios.tsx",
      ".android.ts",
      ".android.tsx",
    ],
    conditionNames: ["import", "react-native"],
  },
  "react-native-web": {
    extensions: [...reactNativeExtensions, ".web.ts", ".web.tsx"],
    conditionNames: ["import", "browser"],
  },
};

const typescriptFileRegExp = /\.(?:ts|cts|mts|tsx)$/;

const testFileRegExp =
  /(?:^|\/)(?:(?:__tests__|__mocks__|tests?)\/.*|[^/]*\.(?:test|test-e2e|spec)\.[^./]+)$/;

// non-published typescript run in place: scripts/**/*.ts, root *.config.ts
const toolsFileRegExp =
  /(?:(?:^|\/)(?:scripts|e2e)\/.*|^[^/]*\.config)\.(?:ts|mts|cts)$/;

/** @type {Map<string, boolean>} */
const commonjsPackages = new Map();

/**
 * .js files are CommonJS in projects with "type": "commonjs", which extend
 * oxlint/commonjs.json.
 *
 * @param {string} cwd
 */
const isCommonjsPackage = (cwd) => {
  let isCommonjs = commonjsPackages.get(cwd);
  if (isCommonjs === undefined) {
    const packageJsonPath = path.join(cwd, "package.json");
    isCommonjs =
      fs.existsSync(packageJsonPath) &&
      JSON.parse(fs.readFileSync(packageJsonPath, "utf8")).type === "commonjs";
    commonjsPackages.set(cwd, isCommonjs);
  }
  return isCommonjs;
};

/**
 * @param {string} filename
 * @param {string} cwd
 */
const getFileType = (filename, cwd) => {
  if (typescriptFileRegExp.test(filename)) return "typescript";
  return filename.endsWith(".cjs") ||
    (filename.endsWith(".js") && isCommonjsPackage(cwd))
    ? "commonjs"
    : "module";
};

/**
 * @param {unknown} settings
 * @returns {ImportJsSettings}
 */
const validateSettings = (settings) => {
  const { platform, coreModules } = /** @type {ImportJsSettings} */ (
    settings ?? {}
  );
  if (
    platform !== undefined &&
    !Object.hasOwn(resolverOptionsByPlatform, platform)
  ) {
    throw new Error(
      `.oxlintrc.json: settings["import-js"].platform must be one of ${Object.keys(resolverOptionsByPlatform).join(", ")}, got ${JSON.stringify(platform)}`,
    );
  }
  if (
    coreModules !== undefined &&
    !(
      Array.isArray(coreModules) &&
      coreModules.every((name) => typeof name === "string")
    )
  ) {
    throw new Error(
      '.oxlintrc.json: settings["import-js"].coreModules must be an array of module names',
    );
  }
  return { platform, coreModules };
};

// eslint-plugin-import-x caches by settings: same settings, same object
/** @type {Map<string, Record<string, unknown>>} */
const settingsCache = new Map();

/**
 * The eslint-plugin-import-x settings of a file.
 *
 * @param {string} filename absolute path
 * @param {string} cwd
 * @param {unknown} [importJsSettings] `settings["import-js"]`
 */
export const getImportXSettings = (filename, cwd, importJsSettings) => {
  const { platform, coreModules = [] } = validateSettings(importJsSettings);
  const relativeFilename = path
    .relative(cwd, filename)
    .replaceAll(path.sep, "/");
  const fileType = getFileType(relativeFilename, cwd);
  // in a monorepo, vitest is a dependency of the root, not of each package
  const usesVitest =
    testFileRegExp.test(relativeFilename) ||
    toolsFileRegExp.test(relativeFilename);
  const fileCoreModules = [
    ...new Set([...(usesVitest ? ["vitest"] : []), ...coreModules]),
  ];

  const cacheKey = JSON.stringify([fileType, platform, fileCoreModules]);
  let settings = settingsCache.get(cacheKey);
  if (!settings) {
    settings = {
      "import-x/core-modules": fileCoreModules,
      "import-x/extensions":
        fileType === "typescript"
          ? [".js", ".mjs", ".ts", ".d.ts"]
          : [".js", ".mjs"],
      "import-x/ignore": ["node_modules"],
      // explicit for every extension: context.languageOptions.parser is
      // oxlint's
      "import-x/parsers": { espree: [".js", ".cjs", ".mjs"] },
      "import-x/parsers-next": [
        {
          parser: typescriptParser,
          extensions: [".ts", ".cts", ".mts", ".tsx"],
        },
      ],
      "import-x/resolver-next": [
        createNodeResolver(
          platform
            ? resolverOptionsByPlatform[platform]
            : resolverOptionsByFileType[fileType],
        ),
      ],
    };
    settingsCache.set(cacheKey, settings);
  }
  return settings;
};

/**
 * @param {string} ruleName
 * @returns {import("eslint").Rule.RuleModule}
 */
const createRule = (ruleName) => {
  const rule = /** @type {import("eslint").Rule.RuleModule | undefined} */ (
    /** @type {Record<string, unknown>} */ (rules)[ruleName]
  );
  if (!rule) throw new Error(`Unknown import-x rule "${ruleName}"`);
  return {
    ...rule,
    create: (context) =>
      rule.create(
        Object.create(context, {
          settings: {
            value: getImportXSettings(
              context.physicalFilename,
              context.cwd,
              context.settings["import-js"],
            ),
          },
        }),
      ),
  };
};

export default {
  meta: { name: "import-js" },
  rules: Object.fromEntries(
    Object.keys(rules).map((ruleName) => [ruleName, createRule(ruleName)]),
  ),
};
