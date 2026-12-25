import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { format } from "oxfmt";
import semver from "semver";
import type { BuildEnv, PobConfig } from "../engine/config.ts";
import type { PackageContext } from "../engine/context.ts";
import { createDiskFiles } from "../engine/files.ts";
import type { JsonObject, TrackedJson } from "../engine/model.ts";
import { defineStep } from "../engine/step.ts";
import {
  packageManagerExecWithCwd,
  packageManagerRun,
  quoteArg,
} from "../utils/packageManager.ts";
import { runOxlintOnlyCodemods } from "./lintCodemods.ts";
import {
  getAppIgnorePaths,
  getAppSettings,
  getLibSettings,
  getMonorepoSettings,
  getProjectKind,
  getRootMonorepoSettingsFromWorkspace,
  hasReact as pkgHasReact,
} from "./settings.ts";

/** The options the orchestrators gave to pob:common:format-lint */
interface LintOptions {
  monorepo: boolean;
  isApp: boolean;
  /** undefined: detected from the babel envs */
  babel: boolean | undefined;
  documentation: boolean;
  typescript: boolean;
  build: boolean;
  storybook: boolean;
  storybookReactNative: boolean;
  vscodeExtension: boolean;
  workspacesHaveReact: boolean;
  appTypes: string[] | undefined;
  rootIgnorePaths: string[];
  ignorePaths: string[];
  srcDirectory: string;
  buildDirectory: string;
}

const getLintOptions = (ctx: PackageContext): LintOptions => {
  const defaults = {
    monorepo: false,
    isApp: false,
    babel: undefined,
    storybook: false,
    storybookReactNative: false,
    vscodeExtension: false,
    workspacesHaveReact: false,
    appTypes: undefined,
    rootIgnorePaths: [],
    ignorePaths: [],
    srcDirectory: "src",
    buildDirectory: "dist",
  };
  switch (getProjectKind(ctx)) {
    case "lib": {
      const settings = getLibSettings(ctx.config);
      return {
        ...defaults,
        typescript: settings.withTypescript,
        build: settings.withTypescript,
        documentation: settings.documentation || settings.codecov,
        ignorePaths:
          settings.withBabel || settings.withTypescript ? ["/dist"] : [],
      };
    }
    case "app": {
      const settings = getAppSettings(ctx.config);
      return {
        ...defaults,
        isApp: true,
        babel: settings.babel,
        documentation: false,
        storybookReactNative: !!settings.app.storybook,
        vscodeExtension: settings.app.type === "vscode-extension",
        typescript: settings.typescript,
        build: ctx.config.build?.typescript === true || settings.babel,
        rootIgnorePaths: getAppIgnorePaths(
          settings.app,
          ctx.initial.readJson("package.json"),
        ),
        srcDirectory: settings.srcDirectory,
        buildDirectory: settings.app.type === "expo" ? ".expo" : "build",
      };
    }
    case "monorepo": {
      const settings = getMonorepoSettings(ctx);
      const { monorepo, packages } = settings;
      const isLibWithEnvs = (
        config: (typeof packages)[number]["config"],
      ): boolean =>
        config?.project.type === "lib" &&
        ((config.build?.babelEnvs as BuildEnv[] | undefined)?.length ?? 0) +
          (config.build?.envs?.length ?? 0) >
          0;
      const hasAlpNode = packages.some(
        ({ config }) =>
          config?.project.type === "app" && config.app?.type === "alp-node",
      );
      if (
        packages.some(
          ({ pkg }) =>
            !!(pkg.dependencies as JsonObject | undefined)?.tamagui ||
            !!(pkg.dependencies as JsonObject | undefined)?.["@tamagui/core"],
        )
      ) {
        throw new Error(
          "Tamagui is no longer supported. Please migrate to native-wind.",
        );
      }
      return {
        ...defaults,
        monorepo: true,
        documentation: !!monorepo.documentation,
        storybook: !!monorepo.storybook,
        storybookReactNative: !!monorepo.storybookReactNative,
        typescript: !!monorepo.typescript,
        build: settings.hasRootBuild,
        appTypes: settings.appTypes,
        workspacesHaveReact: packages.some(({ pkg }) => pkgHasReact(pkg)),
        ignorePaths: [
          packages.some(({ config }) => isLibWithEnvs(config)) && "/dist",
          hasAlpNode && "/build",
          hasAlpNode && "/data",
        ].filter((value): value is string => !!value),
        rootIgnorePaths: settings.rootIgnorePaths,
      };
    }
    default:
      throw new Error("Unknown project kind");
  }
};

const getConfigLintIgnore = (
  config: Pick<PobConfig, "lintIgnore"> | undefined,
): string[] => {
  const paths: unknown = config?.lintIgnore ?? [];
  if (
    !Array.isArray(paths) ||
    !paths.every((path): path is string => typeof path === "string")
  ) {
    throw new TypeError("pob.json: lintIgnore must be an array of paths");
  }
  return paths;
};

/** from this major, eslint no longer runs the rules checked by oxlint */
const OXLINT_ONLY_ESLINT_CONFIG_MAJOR = 68;

const isBeforeOxlintOnlyEslintConfig = (range: unknown): boolean => {
  if (typeof range !== "string" || !semver.validRange(range)) return false;
  const minVersion = semver.minVersion(range);
  return (
    minVersion !== null && minVersion.major < OXLINT_ONLY_ESLINT_CONFIG_MAJOR
  );
};

/**
 * same as the base ignores of @pob/eslint-config: ignorePatterns are not
 * inherited through "extends"
 */
const oxlintBaseIgnorePatterns = [
  ".yarn",
  "**/dist/",
  "**/build/",
  "**/coverage/",
  "**/.next/",
  "**/.tamagui/",
  "**/.expo/",
  "**/.claude/worktrees/",
  "**/*.d.ts",
];

interface EslintConfig {
  imports: string[];
  flatCascade: string[];
}

const renderEslintConfig = async (
  eslintConfigPath: string,
  { imports, flatCascade }: EslintConfig,
): Promise<string> => {
  const { code } = await format(
    eslintConfigPath,
    `${imports.map((value) => `${value};\n`).join("")}
export default [
${flatCascade.map((value) => `  ${value},\n`).join("")}];
`,
    { printWidth: 80 },
  );
  return code;
};

const escapeXml = (value: string): string =>
  value.replaceAll(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&#34;";
      default:
        return "&#39;";
    }
  });

interface OxfmtrcOptions {
  documentation: boolean;
  packageManager: string;
  yarnNodeLinker: string | undefined;
  inRoot: boolean;
  rootIgnorePatterns: string[];
  ignorePatterns: string[];
  workspaces: string[] | undefined;
}

export const renderOxfmtrc = (options: OxfmtrcOptions): string => {
  const patterns = [
    ...(options.documentation ? ["/generated-docs"] : []),
    ...(options.packageManager === "yarn" && options.inRoot
      ? [
          "/.yarnrc.yml",
          "/.yarn/**/*",
          ...(options.yarnNodeLinker === "pnp" ? ["/.pnp.*"] : []),
        ]
      : []),
    ...options.rootIgnorePatterns,
    ...(options.workspaces
      ? options.workspaces.flatMap((workspace) =>
          options.ignorePatterns.map((pattern) =>
            pattern.startsWith("*") ? pattern : `/${workspace}${pattern}`,
          ),
        )
      : options.ignorePatterns),
    // copies of the repository made by Claude Code: oxfmt skips them as
    // gitignored, but not when given their files, like the PostToolUse hook
    "**/.claude/worktrees/",
    "CHANGELOG.md",
  ];
  return `// Generated by pob: do not edit, it is overwritten on each pob run.
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "printWidth": 80,
  "sortPackageJson": { "sortScripts": true },
  "ignorePatterns": [
${patterns.map((pattern) => `    "${escapeXml(pattern)}",\n`).join("")}  ],
}
`;
};

const serializeFormattedJson = (model: TrackedJson): string =>
  JSON.stringify(model.snapshot(), null, 2);

const pobOxlintConfigPath = (name: string): string =>
  `./node_modules/@pob/eslint-config/oxlint/${name}.json`;
const pobReactOxlintConfigPath = (name: string, toRoot = "."): string =>
  `${toRoot}/node_modules/@pob/eslint-config-typescript-react/oxlint/${name}.json`;

const reactOxlintConfigNames = ["react", "react-native", "react-native-web"];

/**
 * react.json, then react-native-web.json for a package depending on it and
 * react-native.json when added by hand: after module.json and node.json, which
 * they override for import/extensions
 */
const getReactOxlintExtends = (
  currentExtends: readonly string[],
  dependencies: JsonObject | undefined,
  toRoot?: string,
): string[] =>
  reactOxlintConfigNames
    .filter(
      (configName) =>
        configName === "react" ||
        (configName === "react-native-web" &&
          !!dependencies?.["react-native-web"]) ||
        currentExtends.includes(pobReactOxlintConfigPath(configName, toRoot)),
    )
    .map((configName) => pobReactOxlintConfigPath(configName, toRoot));

/**
 * The oxlint rules of react apply to every file under the config extending
 * them: in a monorepo where only some workspaces use react, they go in the
 * .oxlintrc.json of those workspaces, which extends the root one.
 */
const isReactScopedToWorkspaces = (
  workspacePkgs: readonly JsonObject[],
): boolean =>
  workspacePkgs.some((workspacePkg) => pkgHasReact(workspacePkg)) &&
  !workspacePkgs.every((workspacePkg) => pkgHasReact(workspacePkg));

/**
 * A nested config does not inherit the ignorePatterns of the root one: the
 * root patterns of this workspace, relative to it, and the unanchored ones.
 */
const getWorkspaceOxlintIgnorePatterns = (
  rootPatterns: readonly string[],
  workspaceLocation: string,
): string[] => {
  const prefix = `/${workspaceLocation}/`;
  return rootPatterns.flatMap((pattern) => {
    if (pattern.startsWith(prefix)) return [`/${pattern.slice(prefix.length)}`];
    return pattern.startsWith("/") ? [] : [pattern];
  });
};

interface RootOxlintIgnoreOptions {
  storybook: boolean;
  storybookReactNative: boolean;
  rootIgnorePaths: readonly string[];
  configLintIgnore: readonly string[];
  /** paths at the root, which a workspace config never needs */
  rootLevel?: {
    generatedDocs: boolean;
    buildPath: string | undefined;
    rollupConfig: boolean;
    designSync: boolean;
  };
}

/** ignorePatterns of the root .oxlintrc.json, after oxlintBaseIgnorePatterns */
const getRootOxlintIgnorePatterns = ({
  storybook,
  storybookReactNative,
  rootIgnorePaths,
  configLintIgnore,
  rootLevel,
}: RootOxlintIgnoreOptions): string[] => {
  const ignorePatterns = new Set<string>();
  if (rootLevel?.generatedDocs) ignorePatterns.add("/generated-docs");
  if (rootLevel?.buildPath && !rootIgnorePaths.includes(rootLevel.buildPath)) {
    ignorePatterns.add(rootLevel.buildPath);
  }
  if (rootLevel?.rollupConfig) ignorePatterns.add("/rollup.config.mjs");
  if (storybook) ignorePatterns.add("**/storybook-static/");
  if (storybookReactNative) {
    ignorePatterns.add("**/.rnstorybook/");
    // generated in .storybook/ by sb-rn-get-stories
    ignorePatterns.add("**/storybook.requires.ts");
  }
  if (rootLevel?.designSync) {
    ignorePatterns.add("/.design-sync/");
    ignorePatterns.add("/.ds-sync/");
    ignorePatterns.add("/ds-bundle/");
  }
  for (const ignorePath of rootIgnorePaths) {
    if (!ignorePath.startsWith("#")) ignorePatterns.add(ignorePath);
  }
  for (const ignorePath of configLintIgnore) ignorePatterns.add(ignorePath);
  return [...ignorePatterns];
};

/** the patterns the root .oxlintrc.json ignores, computed from a workspace */
const getWorkspaceRootOxlintIgnorePatterns = (
  ctx: PackageContext,
): string[] => {
  const rootSettings = getRootMonorepoSettingsFromWorkspace(ctx);
  if (!rootSettings || !ctx.facts.inMonorepo) return [];
  return getRootOxlintIgnorePatterns({
    storybook: !!rootSettings.monorepo.storybook,
    storybookReactNative: !!rootSettings.monorepo.storybookReactNative,
    rootIgnorePaths: rootSettings.rootIgnorePaths,
    configLintIgnore: getConfigLintIgnore(ctx.facts.inMonorepo.rootConfig),
  });
};

const sameOverrideFiles = (a: JsonObject, b: JsonObject): boolean =>
  isDeepStrictEqual(a.files, b.files) &&
  isDeepStrictEqual(a.excludeFiles, b.excludeFiles);

/**
 * A root glob, relative to the workspace: undefined when it matches no file of
 * the workspace. oxlint matches a glob without a slash at any depth. A `**`
 * segment in the workspace path can match deeper directories too, so the glob
 * keeps it.
 */
const rebaseOxlintGlobOnWorkspace = (
  pattern: string,
  workspaceLocation: string,
): string | undefined => {
  if (!pattern.includes("/") || pattern.startsWith("**/")) return pattern;
  const segments = pattern.split("/");
  const locationSegments = workspaceLocation.split("/");
  for (const [index, locationSegment] of locationSegments.entries()) {
    const segment = segments[index];
    if (segment === undefined) return undefined;
    if (segment === "**") return segments.slice(index).join("/");
    if (!path.posix.matchesGlob(locationSegment, segment)) return undefined;
  }
  const rebased = segments.slice(locationSegments.length).join("/");
  return rebased || undefined;
};

const rebaseOxlintGlobsOnWorkspace = (
  patterns: unknown,
  workspaceLocation: string,
): string[] =>
  Array.isArray(patterns)
    ? patterns.flatMap((pattern: unknown) => {
        if (typeof pattern !== "string") return [];
        const rebased = rebaseOxlintGlobOnWorkspace(pattern, workspaceLocation);
        return rebased === undefined ? [] : [rebased];
      })
    : [];

/**
 * oxlint resolves the globs of an override relative to the config holding it:
 * a root override copied in a workspace config, with its globs relative to the
 * workspace. undefined when none of its files are in the workspace.
 */
export const rebaseOxlintOverrideOnWorkspace = (
  override: JsonObject,
  workspaceLocation: string,
): JsonObject | undefined => {
  const files = rebaseOxlintGlobsOnWorkspace(override.files, workspaceLocation);
  if (files.length === 0) return undefined;
  const { excludeFiles, ...rebased } = override;
  const rebasedExcludeFiles = rebaseOxlintGlobsOnWorkspace(
    excludeFiles,
    workspaceLocation,
  );
  return {
    ...rebased,
    files,
    ...(rebasedExcludeFiles.length > 0 && {
      excludeFiles: rebasedExcludeFiles,
    }),
  };
};

/**
 * oxlint applies the overrides of the extended configs in order, then the own
 * ones: the root config's own overrides would lose to those of the react
 * configs extended after it. Copied first in the workspace overrides, they
 * keep their precedence, as when react was in the root config. An override
 * with the files of a root override, rebased on the workspace or not, is its
 * copy, replaced by its current version: an override removed from the root,
 * or whose files changed, stays.
 */
export const getWorkspaceOxlintOverrides = (
  rootOverrides: readonly JsonObject[],
  workspaceOverrides: readonly JsonObject[],
  workspaceLocation: string,
): JsonObject[] => {
  const rebasedRootOverrides = rootOverrides.flatMap((rootOverride) => {
    const rebased = rebaseOxlintOverrideOnWorkspace(
      rootOverride,
      workspaceLocation,
    );
    return rebased ? [rebased] : [];
  });
  return [
    ...rebasedRootOverrides,
    ...workspaceOverrides.filter(
      (override) =>
        ![...rootOverrides, ...rebasedRootOverrides].some((rootOverride) =>
          sameOverrideFiles(rootOverride, override),
        ),
    ),
  ];
};

/** format, oxlint and eslint: configs, scripts and dependencies */
export const lintStep = defineStep<PackageContext>({
  name: "lint",
  reads: [
    "pkg.name",
    "pkg.type",
    "pkg.dependencies",
    "pkg.peerDependencies",
    "pkg.workspaces",
  ],
  writes: [
    "pkg.devDependencies",
    "pkg.scripts.lint",
    "pkg.scripts.lint:eslint",
    "pkg.scripts.lint:oxlint",
    "pkg.scripts.format",
    "pkg.scripts.format:check",
    "oxlintrc.extends",
    "oxlintrc.ignorePatterns",
    "oxlintrc.overrides",
    "files:.oxfmtrc.jsonc",
    "files:.oxlintrc.json",
    "files:eslint.config.js",
    "files:eslint.config.mjs",
  ],
  async run(ctx) {
    const options = getLintOptions(ctx);
    const { pkg, facts } = ctx;
    const packageManager = facts.packageManager;
    const name = pkg.get<string>("name") ?? "";
    const type = pkg.get<string>("type");
    const dependencies = pkg.get<JsonObject>("dependencies");
    const peerDependencies = pkg.get<JsonObject>("peerDependencies");
    const initialPkg = ctx.initial.readJson<JsonObject>("package.json") ?? {};

    const isMonorepoRoot = facts.isMonorepoRoot;
    const inMonorepoPackage = !!facts.inMonorepo;
    const inRootOrStandalone = !inMonorepoPackage;
    const rootConfig = isMonorepoRoot
      ? ctx.config
      : facts.inMonorepo?.rootConfig;
    const monorepoConfig = rootConfig?.monorepo;
    // the yeoman generator only knew the root project config in a monorepo
    const rootPackageManager = rootConfig?.project.packageManager;
    const rootYarnNodeLinker = rootConfig?.project.yarnNodeLinker;
    const rootProjectType = rootConfig?.project.type;

    if (
      inRootOrStandalone &&
      isBeforeOxlintOnlyEslintConfig(
        (initialPkg.devDependencies as JsonObject | undefined)?.[
          "@pob/eslint-config"
        ],
      )
    ) {
      ctx.effects.add({
        id: "codemods:oxlint-only",
        reason:
          "@pob/eslint-config 68: eslint-disable comments of rules checked by oxlint are rewritten",
        after: ["install"],
        mayModify: ["**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}", "eslint.config.js"],
        run: ({ cwd }) => runOxlintOnlyCodemods(cwd),
      });
    }

    const babelEnvs = getLibSettings(ctx.config).babelEnvs;
    const useBabel =
      options.babel !== undefined ? options.babel : babelEnvs.length > 0;
    const useTypescript = options.typescript;
    const hasReact =
      useTypescript &&
      (!!dependencies?.react ||
        !!peerDependencies?.react ||
        (isMonorepoRoot && options.workspacesHaveReact));
    const useAppConfig = hasReact && options.isApp;
    const reactScopedToWorkspaces = isMonorepoRoot
      ? isReactScopedToWorkspaces(
          ctx.monorepoWorkspaces.map((workspace) => workspace.pkg),
        )
      : inMonorepoPackage &&
        isReactScopedToWorkspaces([
          initialPkg,
          ...ctx.siblingPackages.map((sibling) => sibling.pkg),
        ]);
    const rootOxlintHasReact =
      hasReact &&
      (!isMonorepoRoot ||
        !!dependencies?.react ||
        !!peerDependencies?.react ||
        !reactScopedToWorkspaces);
    const useNode = !useBabel || babelEnvs.some((env) => env.target === "node");

    const configLintIgnore = getConfigLintIgnore(ctx.config);

    if (inRootOrStandalone) {
      const rootIgnorePatterns = new Set([
        ...options.rootIgnorePaths,
        ...configLintIgnore,
      ]);
      if (options.storybookReactNative) {
        // regenerated by metro on each start (sb-rn-get-stories)
        rootIgnorePatterns.add("**/storybook.requires.ts");
      }
      const ignorePatterns = new Set(options.ignorePaths);
      for (const appType of options.appTypes ?? []) {
        for (const ignorePath of getAppIgnorePaths(
          { type: appType as never },
          undefined,
        )) {
          if (!ignorePath.startsWith("#")) ignorePatterns.add(ignorePath);
        }
      }
      ctx.output.owned(
        ".oxfmtrc.jsonc",
        renderOxfmtrc({
          inRoot: true,
          documentation: options.documentation,
          packageManager,
          yarnNodeLinker: facts.yarnNodeLinker,
          workspaces: pkg.get<string[]>("workspaces"),
          rootIgnorePatterns: [...rootIgnorePatterns],
          ignorePatterns: [...ignorePatterns],
        }),
        { format: "oxfmt" },
      );
    } else {
      ctx.output.removed(".oxfmtrc.jsonc");
    }

    const globalEslint =
      options.monorepo || (!!monorepoConfig && monorepoConfig.eslint !== false);
    const composite = !!monorepoConfig?.typescript;
    const shouldHavePluginsDependencies =
      rootPackageManager === "yarn" && rootYarnNodeLinker !== "node-modules";

    if (options.monorepo && !globalEslint) {
      throw new Error("Please enable global eslint");
    }

    if (globalEslint && !isMonorepoRoot) {
      if (
        !name.startsWith("@pob/eslint-config") &&
        !name.startsWith("@pob/eslint-plugin")
      ) {
        pkg.removeDevDependencies(
          [
            "eslint",
            "prettier",
            "@pob/eslint-config",
            "@pob/eslint-config-typescript",
            "@pob/eslint-config-typescript-react",
            "@pob/eslint-config-react",
            "@typescript-eslint/eslint-plugin",
            "@typescript-eslint/parser",
            "eslint-plugin-node",
            "eslint-plugin-unicorn",
            "eslint-plugin-import",
          ],
          true,
        );
      }
    } else {
      if (name !== "pob-monorepo" && name !== "pob") {
        pkg.removeDevDependencies(["oxfmt"]);
      }
      pkg.addOrRemoveDevDependencies(
        !globalEslint ||
          isMonorepoRoot ||
          rootProjectType === "app" ||
          shouldHavePluginsDependencies ||
          !!peerDependencies?.eslint,
        ["eslint"],
      );

      if (
        !name.startsWith("eslint-config") &&
        !name.startsWith("@pob/eslint-config") &&
        name !== "@pob/use-eslint-plugin"
      ) {
        pkg.addDevDependencies(["@pob/eslint-config"]);
        // eslint plugins are dependencies of @pob/eslint-config, loaded by
        // the flat config
        pkg.removeDevDependencies([
          "eslint-plugin-import",
          "eslint-plugin-node",
          "eslint-plugin-unicorn",
          "@typescript-eslint/eslint-plugin",
        ]);

        if (isMonorepoRoot) {
          if (hasReact) {
            pkg.addDevDependencies(["@pob/eslint-config-typescript-react"]);
          } else if (options.typescript) {
            pkg.updateDevDependenciesIfPresent([
              "@pob/eslint-config-typescript-react",
            ]);
          } else if (name !== "@pob/eslint-config-monorepo") {
            pkg.removeDevDependencies(["@pob/eslint-config-typescript-react"]);
          }
          // import-x loads the TypeScript parser by name, from the project
          // with yarn PnP
          pkg.addOrRemoveDevDependencies(
            options.typescript && shouldHavePluginsDependencies,
            ["@typescript-eslint/parser"],
          );
        } else {
          pkg.addOrRemoveDevDependencies(
            useTypescript && shouldHavePluginsDependencies,
            ["@typescript-eslint/parser"],
          );
          pkg.addOrRemoveDevDependencies(hasReact, [
            "@pob/eslint-config-typescript-react",
          ]);
        }
      }
    }

    /**
     * @param legacy the output of pob before @pob/eslint-config 68, to
     *   update it
     */
    const getEslintConfig = (
      withReact: boolean,
      legacy = false,
    ): EslintConfig => {
      if (name === "@pob/eslint-config-monorepo") {
        return {
          imports: [
            'import pobConfig from "@pob/eslint-config"',
            'import pobTypescriptConfigReact from "@pob/eslint-config-typescript-react"',
          ],
          flatCascade: [],
        };
      }
      const commonjsSuffix = type === "commonjs" ? "Commonjs" : "Module";
      const flatCascade = ((): (string | false | undefined)[] => {
        if (!useTypescript && legacy) {
          return [
            useNode
              ? `...pobConfig.configs.node${commonjsSuffix}`
              : `...pobConfig.configs.base${commonjsSuffix}`,
          ];
        }
        // configs.node and configs.baseModule handle "type": "commonjs"
        if (!useTypescript || !withReact) {
          return [
            useNode
              ? "...pobConfig.configs.node"
              : `...pobConfig.configs.${legacy ? "base" : "baseModule"}`,
          ];
        }
        return [
          useNode
            ? "...pobTypescriptConfigReact.configs.node"
            : "...pobTypescriptConfigReact.configs.base",
          legacy && options.isApp && "...pobConfig.configs.app",
          !!dependencies?.["react-native-web"] &&
            '...pobTypescriptConfigReact.configs["react-native-web"]',
        ];
      })().filter((value): value is string => !!value);

      if (options.vscodeExtension) {
        flatCascade.push("...pobConfig.configs.vscodeExtension");
      }

      // non-published typescript is type-checked against tsconfig.tools.json:
      // the monorepo root and single repos own it
      if ((isMonorepoRoot || !inMonorepoPackage) && useTypescript) {
        flatCascade.push("...pobConfig.configs.toolsProject");
      }

      return {
        imports: [
          'import pobConfig from "@pob/eslint-config"',
          useTypescript &&
            withReact &&
            'import pobTypescriptConfigReact from "@pob/eslint-config-typescript-react"',
        ].filter((value): value is string => !!value),
        flatCascade,
      };
    };

    const eslintConfigFile =
      type === "commonjs" ? "eslint.config.mjs" : "eslint.config.js";
    const invalidEslintConfigFile =
      type === "commonjs" ? "eslint.config.js" : "eslint.config.mjs";
    ctx.output.removed(invalidEslintConfigFile);

    if (inRootOrStandalone) {
      const eslintConfigPath = path.join(ctx.dir, eslintConfigFile);
      const eslintConfigContent = await renderEslintConfig(
        eslintConfigPath,
        getEslintConfig(hasReact),
      );
      const previousConfigs = [false, true].flatMap((legacy) => {
        const configs: EslintConfig[] = [getEslintConfig(!hasReact, legacy)];
        if (legacy) configs.push(getEslintConfig(hasReact, legacy));
        // before the react configs were used when react is detected
        if (hasReact) {
          const config = getEslintConfig(hasReact, legacy);
          configs.push({
            ...config,
            flatCascade: config.flatCascade.map((value) =>
              value.replace(
                /^\.\.\.pobTypescriptConfigReact\.configs\.(node|base)$/,
                "...pobConfig.configs.$1",
              ),
            ),
          });
        }
        return configs;
      });
      const previousContents = await Promise.all(
        previousConfigs.map((config) =>
          renderEslintConfig(eslintConfigPath, config),
        ),
      );
      const currentEslintConfig = ctx.initial.read(eslintConfigFile);
      ctx.output.ownedIfPristine(
        eslintConfigFile,
        eslintConfigContent,
        previousContents,
        {
          warning:
            hasReact &&
            currentEslintConfig !== undefined &&
            !currentEslintConfig.includes("@pob/eslint-config-typescript-react")
              ? `${eslintConfigFile} was edited by hand and is not updated: use the configs of @pob/eslint-config-typescript-react to lint react`
              : undefined,
        },
      );

      // keeps existing options, only enforces the shared config and ignores.
      // ignorePatterns are fully owned: merging with existing ones would never
      // remove stale patterns
      const oxlintrc = ctx.model("oxlintrc", ".oxlintrc.json");
      const oxlintExtends = oxlintrc.get<string[]>("extends") ?? [];
      oxlintrc.set(
        "extends",
        [
          pobOxlintConfigPath("base"),
          // ES module rules, not for .js files of "type": "commonjs" packages
          (useTypescript || type !== "commonjs") &&
            pobOxlintConfigPath("module"),
          useNode && pobOxlintConfigPath("node"),
          // .js files of "type": "commonjs" packages, after node.json
          useNode &&
            !useTypescript &&
            type === "commonjs" &&
            pobOxlintConfigPath("commonjs"),
          // rules that do not fit the VS Code api (webview messaging)
          options.vscodeExtension && pobOxlintConfigPath("vscode-extension"),
          // type-aware rules: oxlint fails without tsgolint, even in a
          // project without TypeScript files
          useTypescript && pobOxlintConfigPath("typescript"),
          // overrides of typescript.json. Only app is known here: the others
          // are kept when added by hand.
          ...(useTypescript
            ? [
                "app",
                "allow-implicit-return-type",
                "allow-unsafe",
                "allow-unsafe-as-warn",
              ]
                .filter(
                  (configName) =>
                    (configName === "app" && useAppConfig) ||
                    oxlintExtends.includes(pobOxlintConfigPath(configName)),
                )
                .map(pobOxlintConfigPath)
            : []),
          ...(rootOxlintHasReact
            ? getReactOxlintExtends(oxlintExtends, dependencies)
            : []),
          ...oxlintExtends.filter(
            (value) =>
              !value.includes("@pob/eslint-config/") &&
              !value.includes("@pob/eslint-config-typescript-react/"),
          ),
        ].filter((value): value is string => !!value),
      );
      oxlintrc.set("ignorePatterns", [
        ...new Set([
          ...oxlintBaseIgnorePatterns,
          ...getRootOxlintIgnorePatterns({
            storybook: options.storybook,
            storybookReactNative: options.storybookReactNative,
            rootIgnorePaths: options.rootIgnorePaths,
            configLintIgnore,
            rootLevel: {
              generatedDocs: isMonorepoRoot && options.documentation,
              buildPath:
                !isMonorepoRoot && useTypescript
                  ? `/${options.buildDirectory}`
                  : undefined,
              rollupConfig: isMonorepoRoot && options.build,
              designSync: ctx.initial.exists(".design-sync/config.json"),
            },
          }),
        ]),
      ]);
      ctx.output.merged(".oxlintrc.json", oxlintrc, serializeFormattedJson, {
        format: "oxfmt",
        always: true,
      });
    } else {
      ctx.output.removed(eslintConfigFile);
      const inMonorepo = facts.inMonorepo;
      if (inMonorepo && hasReact && reactScopedToWorkspaces) {
        const toRoot = path.posix.relative(inMonorepo.relative, "") || ".";
        const rootOxlintrcPath = `${toRoot}/.oxlintrc.json`;
        const oxlintrc = ctx.model("oxlintrc", ".oxlintrc.json");
        const oxlintExtends = oxlintrc.get<string[]>("extends") ?? [];
        oxlintrc.set("extends", [
          rootOxlintrcPath,
          ...getReactOxlintExtends(oxlintExtends, dependencies, toRoot),
          ...oxlintExtends.filter(
            (value) =>
              value !== rootOxlintrcPath &&
              !value.includes("@pob/eslint-config-typescript-react/"),
          ),
        ]);
        const rootOxlintrc = createDiskFiles(
          inMonorepo.rootDir,
        ).readJson<JsonObject>(".oxlintrc.json");
        const overrides = getWorkspaceOxlintOverrides(
          (rootOxlintrc?.overrides as JsonObject[] | undefined) ?? [],
          oxlintrc.get<JsonObject[]>("overrides") ?? [],
          inMonorepo.relative,
        );
        if (overrides.length > 0) oxlintrc.set("overrides", overrides);
        oxlintrc.set("ignorePatterns", [
          ...new Set([
            ...oxlintBaseIgnorePatterns,
            ...getWorkspaceOxlintIgnorePatterns(
              getWorkspaceRootOxlintIgnorePatterns(ctx),
              inMonorepo.relative,
            ),
            ...configLintIgnore,
          ]),
        ]);
        ctx.output.merged(".oxlintrc.json", oxlintrc, serializeFormattedJson, {
          format: "oxfmt",
          always: true,
        });
      } else {
        ctx.output.removed(".oxlintrc.json");
      }
    }

    if (!isMonorepoRoot) {
      const args = "--quiet";
      const relativeFromRoot = path.relative(
        path.resolve(ctx.dir, "../.."),
        ctx.dir,
      );
      const lint = `${packageManagerRun(packageManager, "lint:oxlint")} && ${
        useTypescript && !composite ? "tsrs && " : ""
      }${packageManagerRun(packageManager, "lint:eslint")}`;
      pkg.addScripts({
        "lint:eslint": globalEslint
          ? `${packageManagerExecWithCwd(packageManager, "../..", "eslint")} ${args} ${quoteArg(relativeFromRoot)}`
          : `eslint ${args} .`,
        "lint:oxlint": globalEslint
          ? `${packageManagerExecWithCwd(packageManager, "../..", "oxlint")} ${args} ${quoteArg(relativeFromRoot)}`
          : `oxlint ${args}`,
        lint: inMonorepoPackage
          ? lint
          : `${packageManager} run format && ${lint}`,
      });

      if (inMonorepoPackage) {
        pkg.removeScripts(["format", "format:check"]);
      } else {
        pkg.addScripts({ format: "oxfmt", "format:check": "oxfmt --check ." });
      }
    }
  },
});
