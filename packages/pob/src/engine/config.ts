/**
 * The pob config of a package: the content of `pob.json`. Older projects store
 * it in `.yo-rc.json` (`pob` key), `.pob.json` and `package.json#pob`: they are
 * read and migrated on every run by {@link resolveConfig}.
 */

import { isDeepStrictEqual } from "node:util";

export type PackageManager = "yarn" | "npm" | "pnpm" | "bun";
export type YarnNodeLinker = "node-modules" | "pnp" | "pnpm";
export type TestRunner = "vitest" | "node";
export type EnvLoader = "varlock";

export type AppType =
  | "alp"
  | "vite"
  | "vite-with-server"
  | "next.js"
  | "node"
  | "node-library"
  | "untranspiled-library"
  /**
   * a node package run from its typescript sources, with no build: node
   * strips the types, so only erasable syntax is allowed. It emits its
   * declarations when another workspace package depends on it.
   */
  | "untranspiled-node"
  | "alp-node"
  | "expo"
  | "yarn-plugin"
  | "vscode-extension"
  /** a desktop app, run from its typescript sources like untranspiled-node */
  | "electron"
  | "storybook"
  | "other";

export interface ProjectConfig {
  /** kind of project */
  type: "lib" | "app";
  /** package manager of the repository, only at the root */
  packageManager?: PackageManager;
  /** yarn only */
  yarnNodeLinker?: YarnNodeLinker;
  /** continuous integration with github actions, only at the root */
  ci?: boolean;
  /**
   * url of the reviewtools server that measures the pull requests (dependencies,
   * size, public api, coverage), only at the root and with ci. Its github app has
   * to be installed on the repository. The audit sends the names and the versions
   * of all the packages of the lockfile to the npm registry, private ones included
   */
  reviewtools?: string;
  /** see https://yarnpkg.com/features/caching#offline-mirror, default true */
  disableYarnGitCache?: boolean;
  /**
   * only support the latest LTS of node, default false. Read at the root of a
   * monorepo and in node apps, which use the option of the root by default
   */
  onlyLatestLTS?: boolean;
  /** @deprecated replaced by onlyLatestLTS */
  supportsNode14?: boolean;
}

export interface LibTestingConfig {
  runner?: TestRunner;
  codecov?: boolean;
}

export interface LibConfig {
  /** documentation site: the markdown pages of website/, on github pages */
  documentation?: boolean;
  /** agent skills in skills/, published with the package */
  skills?: boolean;
  testing?: false | LibTestingConfig;
  /** playwright e2e tests */
  e2e?: boolean;
  /** commit the build output in git */
  buildInGit?: boolean;
  /**
   * importing the package does something by itself (configures, registers): the
   * bundlers keep the imports whose exports are not used. Default false
   */
  sideEffects?: boolean;
}

export interface AppConfig {
  type: AppType;
  testing?: boolean;
  testRunner?: TestRunner;
  codecov?: boolean;
  e2e?: boolean;
  /** build to dist and publish, instead of building to build */
  distribute?: boolean;
  buildInGit?: boolean;
  /** expo: on-device react-native storybook */
  storybook?: boolean;
  /** expo: alouette (tailwind with nativewind) */
  alouette?: boolean;
  /**
   * node, alp-node, untranspiled-node: what loads the env. varlock validates it
   * against .env.schema, and is the default when it is a dependency. false
   * removes what pob generated for it
   */
  envLoader?: EnvLoader | false;
  /** next.js: next export */
  export?: boolean;
}

export interface MonorepoConfig {
  ci?: boolean;
  disablePushWorkflow?: boolean;
  testing?: boolean;
  testRunner?: TestRunner;
  /** path of the package running the e2e tests, or true to detect it */
  e2eTesting?: boolean | string;
  codecov?: boolean;
  /** documentation site: the markdown pages of website/, on github pages */
  documentation?: boolean;
  /** agent skills in the skills/ of the packages, published with them */
  skills?: boolean;
  typescript?: boolean | "check-only";
  eslint?: boolean;
  storybook?: boolean;
  storybookReactNative?: boolean;
  /** file whose hash is the cache key of the mongodb binaries in ci */
  mongodbBinaryCacheKeyFile?: string;
}

export interface BuildEnv {
  target: "node" | "browser";
  version?: string | number;
  formats?: ("es" | "cjs")[];
  omitVersionInFileName?: boolean;
  executable?: boolean;
}

/** How the sources are built and type-checked: package.json#pob before. */
export interface BuildConfig {
  bundler?:
    | "rollup-esbuild"
    | "rollup-typescript"
    | "rollup-babel"
    | "tsc"
    | "esbuild";
  typescript?: boolean | "check-only";
  envs?: BuildEnv[];
  entries?: string[];
  extraEntries?: unknown[];
  jsx?: boolean;
  /** @deprecated */
  rollup?: boolean;
  [key: string]: unknown;
}

export interface PobConfig {
  $schema?: string;
  project: ProjectConfig;
  lib?: LibConfig;
  app?: AppConfig;
  monorepo?: MonorepoConfig;
  renovate?: { enable: boolean };
  build?: BuildConfig;
  /** paths added to the generated .gitignore, for files pob does not know about */
  gitignore?: string[];
  /** paths that oxfmt and oxlint ignore, for files pob does not know about (test fixtures) */
  lintIgnore?: string[];
  /** paths added to the include of the generated tsconfig.json, for files pob does not know about (a declaration file outside the sources) */
  tsconfigInclude?: string[];
}

/** Config as found on disk, before migrations. */
export interface RawConfigSources {
  /** pob.json */
  pobJson?: Record<string, unknown>;
  /** the pob key of .yo-rc.json */
  yoRc?: Record<string, unknown>;
  /** .pob.json of old versions */
  legacyPobJson?: Record<string, unknown>;
  /** package.json#pob */
  pkgPob?: Record<string, unknown>;
}

type RawConfig = Record<string, unknown> & {
  build?: Record<string, unknown>;
};

export type Migration = (config: RawConfig) => RawConfig;

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/** `pob.type` of very old versions held the project config. */
const migrateProjectStorage: Migration = (config) => {
  if (isObject(config.project) || !isObject(config.type)) return config;
  const { type, ...rest } = config;
  return { ...rest, project: type };
};

const migrateYarn2: Migration = (config) => {
  if (!isObject(config.project) || !("yarn2" in config.project)) return config;
  const { yarn2, ...project } = config.project;
  if (yarn2) project.yarnNodeLinker = "node-modules";
  return { ...config, project };
};

const migrateProjectPackageManagerOptions: Migration = (config) => {
  if (!isObject(config.project)) return config;
  if (config.project.packageManager === "yarn") return config;
  if (!("yarnNodeLinker" in config.project)) return config;
  const { yarnNodeLinker: _, ...project } = config.project;
  return { ...config, project };
};

const legacyLibKeys = ["pob", "pob-config", "pob-lib-config"] as const;

/** lib config of old versions: `pob`, `pob-config`, `pob-lib-config` keys */
const migrateLibStorage: Migration = (config) => {
  const { libtest: _, ...withoutLibtest } = config;
  let lib = withoutLibtest.lib;
  for (const key of legacyLibKeys) {
    if (lib === undefined) lib = withoutLibtest[key];
  }
  const rest = Object.fromEntries(
    Object.entries(withoutLibtest).filter(
      ([key]) => !(legacyLibKeys as readonly string[]).includes(key),
    ),
  );
  return lib === undefined ? rest : { ...rest, lib };
};

const babelEnvFromString = (env: string): Record<string, unknown> => {
  switch (env) {
    case "node6":
    case "node7":
    case "node8":
    case "node10":
      return { target: "node", version: 14, formats: ["cjs"] };
    case "webpack-node7":
    case "module-node7":
    case "module-node8":
      return { target: "node", version: 14, formats: ["es"] };
    case "module":
    case "webpack":
      return { target: "browser", formats: ["es"] };
    case "module-modern-browsers":
    case "webpack-modern-browsers":
      return { target: "browser", version: "modern", formats: ["es"] };
    case "browsers":
      return { target: "browser", formats: ["cjs"] };
    default:
      throw new Error(`Unsupported env ${env}`);
  }
};

/**
 * The lib config held envs, entries and withReact before they moved to
 * package.json#pob, as babel envs.
 */
const migrateLibBuildKeys: Migration = (config) => {
  if (!isObject(config.lib)) return config;
  const removedLibKeys = new Set([
    "doclets",
    "flow",
    "react",
    "entries",
    "envs",
    "withReact",
  ]);
  const lib = Object.fromEntries(
    Object.entries(config.lib).filter(([key]) => !removedLibKeys.has(key)),
  );
  const libEnvs = config.lib.envs;
  const libEntries = config.lib.entries;
  const libWithReact = config.lib.withReact;
  const build = { ...config.build };
  let babelEnvs =
    libEnvs ??
    build.babelEnvs ??
    (build.bundler === "rollup-babel" && build.envs);
  const entries = libEntries ?? build.entries;
  const jsx = libWithReact ?? build.withReact ?? build.jsx;
  if (Array.isArray(babelEnvs) && typeof babelEnvs[0] === "string") {
    babelEnvs = (babelEnvs as string[]).map(babelEnvFromString);
  }
  if (config.lib.babelEnvs) {
    // the old lib generator started over from prompts
    return { ...config, lib: {} };
  }
  delete build.withReact;
  if (Array.isArray(babelEnvs) && babelEnvs.length > 0) {
    delete build.babelEnvs;
    build.bundler = "rollup-babel";
    build.envs = babelEnvs;
    build.entries = entries;
    build.jsx = jsx;
  }
  return { ...config, lib, build };
};

const migrateLibTesting: Migration = (config) => {
  if (!isObject(config.lib)) return config;
  const lib = { ...config.lib };
  if (lib.testing === true) {
    lib.testing = { codecov: true };
  } else if (isObject(lib.testing)) {
    const { travisci: _t, circleci: _c, ci: _ci, ...testing } = lib.testing;
    lib.testing = testing;
  }
  if (isObject(lib.documentation)) lib.documentation = true;
  return { ...config, lib };
};

/** babel envs: the babel generator moves pob.babelEnvs to pob.envs */
const migrateBabelEnvs: Migration = (config) => {
  const build = config.build;
  if (!build) return config;
  if (
    build.babelEnvs ||
    (build.envs &&
      ((!build.bundler && build.typescript !== true) ||
        build.bundler === "rollup-babel"))
  ) {
    const { babelEnvs, ...rest } = build;
    return {
      ...config,
      build: {
        ...rest,
        bundler: "rollup-babel",
        envs: babelEnvs ?? build.envs,
      },
    };
  }
  return config;
};

const migrateAppStorage: Migration = (config) => {
  const { "pob-app-config": legacyApp, ...rest } = config;
  const app = rest.app ?? legacyApp;
  if (!isObject(app)) return rest;
  const { ci: _, ...appWithoutCi } = app;
  return { ...rest, app: appWithoutCi };
};

const migrateMonorepoDerivedKeys: Migration = (config) => {
  if (!isObject(config.monorepo)) return config;
  const { packageNames: _, ...monorepo } = config.monorepo;
  return { ...config, monorepo };
};

/** answers yeoman stored for the prompts: not config */
const dropPromptValues: Migration = (config) => {
  const { promptValues: _, ...rest } = config;
  return rest;
};

/** Applied in this order on every run: never removed, never reordered. */
export const legacyMigrations: readonly Migration[] = [
  migrateProjectStorage,
  migrateYarn2,
  migrateProjectPackageManagerOptions,
  migrateLibStorage,
  migrateLibBuildKeys,
  migrateLibTesting,
  migrateBabelEnvs,
  migrateAppStorage,
  migrateMonorepoDerivedKeys,
  dropPromptValues,
];

export interface ResolvedConfig {
  config: PobConfig;
  /** where the config came from */
  source: "pob.json" | "legacy";
  /** keys that must be set (by a prompt or by hand) before running */
  missing: string[];
}

const migrate = (config: RawConfig): RawConfig => {
  let migrated = structuredClone(config);
  for (const migration of legacyMigrations) migrated = migration(migrated);
  return migrated;
};

/** dotted paths of the values of a config: arrays are values */
const leafPaths = (value: unknown, prefix: string[] = []): string[][] => {
  if (!isObject(value)) return prefix.length > 0 ? [prefix] : [];
  return Object.entries(value).flatMap(([key, child]) =>
    leafPaths(child, [...prefix, key]),
  );
};

const getAt = (value: unknown, segments: readonly string[]): unknown => {
  let current = value;
  for (const segment of segments) {
    current = isObject(current) ? current[segment] : undefined;
  }
  return current;
};

const legacySources = [
  {
    name: ".yo-rc.json (pob key)",
    toConfig: (sources: RawConfigSources) => sources.yoRc,
  },
  {
    name: "package.json#pob",
    toConfig: (sources: RawConfigSources) =>
      sources.pkgPob && { build: sources.pkgPob },
  },
  {
    name: ".pob.json",
    toConfig: (sources: RawConfigSources) =>
      sources.legacyPobJson && { lib: sources.legacyPobJson },
  },
] as const;

export class LegacyConfigConflictError extends Error {
  constructor(conflicts: readonly string[]) {
    super(
      `pob.json and legacy config files disagree, nothing was changed. Move the values to keep into pob.json, then remove them from the legacy file:\n${conflicts.join("\n")}`,
    );
    this.name = "LegacyConfigConflictError";
  }
}

/** sets a value, replacing the non-object values on its path */
const setAt = (
  target: Record<string, unknown>,
  segments: readonly string[],
  value: unknown,
): void => {
  let current = target;
  for (const [index, segment] of segments.entries()) {
    if (index === segments.length - 1) {
      current[segment] = structuredClone(value);
      return;
    }
    const child = current[segment];
    if (!isObject(child)) current[segment] = {};
    current = current[segment] as Record<string, unknown>;
  }
};

/**
 * The legacy sources are removed once pob.json exists: they must not hold a
 * value pob.json does not have, or it would be lost. A legacy value is lost
 * only when the config pob would write with it differs from the config it
 * writes from pob.json: pob normalizes the config (node envs updated by the
 * transpiler, no documentation in monorepo packages...), so pob.json does not
 * hold the raw legacy values.
 */
export const assertLegacySourcesMatch = (
  sources: RawConfigSources,
  pobJsonConfig: PobConfig,
  normalize: (config: PobConfig) => PobConfig = (config) => config,
): void => {
  const normalizedPobJson = normalize(pobJsonConfig);
  const conflicts = legacySources.flatMap(({ name, toConfig }) => {
    const legacyConfig = toConfig(sources);
    if (!legacyConfig) return [];
    const migrated = migrate(legacyConfig);
    const legacyPaths = leafPaths(migrated);
    const withLegacyValues = structuredClone(
      pobJsonConfig,
    ) as unknown as Record<string, unknown>;
    for (const segments of legacyPaths) {
      setAt(withLegacyValues, segments, getAt(migrated, segments));
    }
    const normalizedWithLegacyValues = normalize(
      withLegacyValues as unknown as PobConfig,
    );
    const differing = legacyPaths.filter(
      (segments) =>
        !isDeepStrictEqual(
          getAt(normalizedWithLegacyValues, segments),
          getAt(normalizedPobJson, segments),
        ),
    );
    if (differing.length === 0) return [];
    return [
      `  - ${name}: ${differing.map((segments) => segments.join(".")).join(", ")}`,
    ];
  });
  if (conflicts.length > 0) throw new LegacyConfigConflictError(conflicts);
};

export interface ResolveConfigOptions {
  isRoot: boolean;
  /**
   * Throw a {@link LegacyConfigConflictError} when pob.json exists and a
   * legacy source holds a different raw value. The pipeline compares the
   * normalized configs with {@link assertLegacySourcesMatch} instead. Default
   * true.
   */
  checkLegacySources?: boolean;
}

/**
 * Merges the config sources and applies the legacy migrations. Pure: the
 * sources are read by the caller.
 */
export const resolveConfig = (
  sources: RawConfigSources,
  { isRoot, checkLegacySources = true }: ResolveConfigOptions,
): ResolvedConfig => {
  const source = sources.pobJson ? "pob.json" : "legacy";
  let raw: RawConfig = sources.pobJson
    ? structuredClone(sources.pobJson)
    : {
        ...structuredClone(sources.yoRc ?? {}),
        ...(sources.pkgPob ? { build: structuredClone(sources.pkgPob) } : {}),
      };
  if (
    !sources.pobJson &&
    sources.legacyPobJson &&
    raw.lib === undefined &&
    legacyLibKeys.every((key) => raw[key] === undefined)
  ) {
    raw.lib = structuredClone(sources.legacyPobJson);
  }
  raw = migrate(raw);
  if (sources.pobJson && checkLegacySources) {
    assertLegacySourcesMatch(sources, raw as unknown as PobConfig);
  }

  const missing: string[] = [];
  const project = (
    isObject(raw.project) ? raw.project : {}
  ) as Partial<ProjectConfig>;
  if (!project.type) missing.push("project.type");
  if (isRoot && !project.packageManager) missing.push("project.packageManager");
  if (isRoot && project.ci === undefined) missing.push("project.ci");

  return {
    config: raw as unknown as PobConfig,
    source,
    missing,
  };
};
