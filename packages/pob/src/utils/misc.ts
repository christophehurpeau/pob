/**
 * Small helpers shared by several step groups, ported from lib/utils.
 */
import type { AppType, PobConfig } from "../engine/config.ts";
import type { JsonObject } from "../engine/model.ts";

export const latestLTS = "26";
export const maintenanceLTS = "24";

/** Majors older than the maintenance LTS, migrated to a supported one. */
export const unsupportedNodeMajors: ReadonlySet<string> = new Set([
  "4",
  "6",
  "8",
  "10",
  "12",
  "14",
  "16",
  "18",
  "20",
  "22",
]);

/**
 * Own packages published by the monorepos of the owner, exempt from the
 * minimum release age so a repository can use their releases right away.
 */
export const ownPackages = [
  "pob",
  "pob-dependencies",
  "check-package-dependencies",
  "babel-preset-pob-env",
  "repository-check-dirty",
  "yarn-version",
  "pnpm-dedup",
  "yarn-berry-deduplicate",
  "bun-dedup",
  "pm-dedup-core",
  "yarn-why-duplicate",
  "error-html",
  "react-error-html",
  "router-segments",
  "object-properties",
  "deep-freeze-es6",
  "graceful-kill",
  "rollup-config-external-dependencies",
  "use-react-intl-formatters",
  "use-formatted-message",
  "@reviewflow/sdk",
  "@reviewflow/ui",
  "@reviewflow/app",
  "nightingale",
  "nightingale-ansi-formatter",
  "nightingale-app-console",
  "nightingale-app-react-native",
  "nightingale-browser-console",
  "nightingale-browser-console-formatter",
  "nightingale-console",
  "nightingale-console-output",
  "nightingale-debug",
  "nightingale-formatter",
  "nightingale-html-formatter",
  "nightingale-json-formatter",
  "nightingale-level-names",
  "nightingale-levels",
  "nightingale-logger",
  "nightingale-markdown-formatter",
  "nightingale-raw-formatter",
  "nightingale-react-native-console",
  "nightingale-sentry",
  "nightingale-slack",
  "nightingale-string",
  "nightingale-types",
  "nightingale-unit-testing",
  "nightingale-web-processor",
  "nightingale-winston-adapter",
  "alouette",
  "alouette-dnd",
  "alouette-editor",
  "alouette-files",
  "alouette-icons",
  "alouette-install-skills",
  "alp-body-parser",
  "alp-migrations",
  "alp-node",
  "alp-node-auth",
  "alp-rollup-plugin-config",
  "extended-json",
  "liwi",
  "liwi-mongo",
  "liwi-resources",
  "liwi-resources-client",
  "liwi-resources-direct-client",
  "liwi-resources-http-client",
  "liwi-resources-http-server",
  "liwi-resources-server",
  "liwi-resources-void-client",
  "liwi-resources-websocket-client",
  "liwi-resources-websocket-client-node",
  "liwi-resources-websocket-server",
  "liwi-store",
  "liwi-subscribe-store",
  "react-liwi",
  "@reviewtools/cli",
  "@reviewtools/shared",
];

/**
 * Packages pinned to the exact version they were published with
 * (`workspace:*`), by package: a release of one is installable only with the
 * release of its pins (nightingale-logger pins nightingale-levels and
 * nightingale-types), so the pins are exempt with it.
 */
const exactSiblingPins: Readonly<Record<string, readonly string[]>> = {
  pob: [
    "@pob/codemods",
    "@pob/eslint-config",
    "@pob/eslint-config-typescript-react",
    "@pob/sort-object",
    "@pob/sort-pkg",
    "pob-dependencies",
  ],
  "@pob/eslint-config": ["@pob/eslint-plugin"],
  "@pob/eslint-config-typescript-react": ["@pob/eslint-config"],
  "@pob/sort-pkg": ["@pob/sort-object"],
  "alp-migrations": ["alp-node"],
  "bun-dedup": ["pm-dedup-core"],
  "pnpm-dedup": ["pm-dedup-core"],
  "yarn-berry-deduplicate": ["pm-dedup-core"],
  "nightingale-ansi-formatter": ["nightingale"],
  "nightingale-app-console": ["nightingale"],
  "nightingale-app-react-native": ["nightingale"],
  "nightingale-browser-console-formatter": ["nightingale"],
  "nightingale-browser-console": ["nightingale"],
  "nightingale-console-output": ["nightingale"],
  "nightingale-console": ["nightingale"],
  "nightingale-debug": ["nightingale"],
  "nightingale-formatter": ["nightingale"],
  "nightingale-html-formatter": ["nightingale"],
  "nightingale-json-formatter": ["nightingale"],
  "nightingale-markdown-formatter": ["nightingale"],
  "nightingale-string": ["nightingale"],
  "nightingale-unit-testing": ["nightingale"],
  nightingale: [
    "nightingale-levels",
    "nightingale-logger",
    "nightingale-types",
  ],
  "nightingale-logger": ["nightingale-levels", "nightingale-types"],
  "nightingale-raw-formatter": ["nightingale", "nightingale-types"],
  "nightingale-slack": ["nightingale", "nightingale-types"],
  "nightingale-react-native-console": ["nightingale-app-react-native"],
  "nightingale-sentry": ["nightingale-levels", "nightingale-types"],
  "nightingale-types": ["nightingale-levels"],
  "nightingale-web-processor": ["nightingale-types"],
  "nightingale-winston-adapter": [
    "nightingale-level-names",
    "nightingale-types",
  ],
  "liwi-mongo": ["liwi-store", "liwi-subscribe-store"],
  "liwi-resources-client": ["extended-json", "liwi-resources", "liwi-store"],
  "liwi-resources-direct-client": [
    "extended-json",
    "liwi-resources-client",
    "liwi-resources-server",
  ],
  "liwi-resources-http-client": ["extended-json", "liwi-resources-client"],
  "liwi-resources-http-server": ["extended-json", "liwi-resources-server"],
  "liwi-resources-server": ["extended-json", "liwi-resources", "liwi-store"],
  "liwi-resources-void-client": [
    "liwi-resources-client",
    "liwi-resources-server",
  ],
  "liwi-resources-websocket-client-node": [
    "liwi-resources-client",
    "liwi-resources-websocket-client",
  ],
  "liwi-resources-websocket-client": ["extended-json", "liwi-resources-client"],
  "liwi-resources-websocket-server": [
    "extended-json",
    "liwi-resources-server",
    "liwi-store",
  ],
  "liwi-resources": ["extended-json", "liwi-store"],
  "liwi-subscribe-store": ["liwi-store"],
  "react-liwi": ["liwi-resources-client", "liwi-store"],
  "alouette-dnd": ["alouette", "alouette-icons"],
  "@reviewtools/cli": ["@reviewtools/shared"],
};

// bun matches exact names only (no glob): every published @pob package,
// including @pob/eslint-config-typescript, no longer in this repository.
export const pobScopePackages = [
  "@pob/codemods",
  "@pob/commitlint-config",
  "@pob/esbuild",
  "@pob/eslint-config",
  "@pob/eslint-config-typescript",
  "@pob/eslint-config-typescript-react",
  "@pob/eslint-plugin",
  "@pob/pretty-pkg",
  "@pob/rollup",
  "@pob/rollup-esbuild",
  "@pob/rollup-typescript",
  "@pob/root",
  "@pob/sort-object",
  "@pob/sort-pkg",
  "@pob/version",
];

/**
 * Always exempt: the push-renovate-pob_root workflow runs pob with dlx, so no
 * manifest nor lockfile declares it. Without its exemption, dlx takes an older
 * pob, whose output differs.
 */
const releaseAgeExemptTools = ["pob"] as const;

const withExactSiblingPins = (
  installed: ReadonlySet<string>,
): ReadonlySet<string> => {
  const closure = new Set(installed);
  for (const name of closure) {
    for (const pinned of exactSiblingPins[name] ?? []) closure.add(pinned);
  }
  return closure;
};

/**
 * Packages exempt from the minimum release age for a repository installing
 * `installed`: pob, the own packages it declares, and their exact pins. pnpm and
 * yarn take globs (`@pob/*`), bun exact names only.
 */
export const releaseAgeExclusions = (
  installed: ReadonlySet<string>,
  { globs }: { globs: boolean },
): string[] => {
  const closure = withExactSiblingPins(
    new Set([...releaseAgeExemptTools, ...installed]),
  );
  // pob pins packages of the scope: the glob is always needed
  const pobScopeEntries = globs
    ? ["@pob/*"]
    : pobScopePackages.filter((name) => closure.has(name));
  return [
    ...pobScopeEntries,
    ...ownPackages.filter((name) => closure.has(name)),
  ];
};

/**
 * Whether a release-age exemption entry names one of the own packages (the
 * `@pob/*` glob, a name, or a name with an exact version): pob decides them.
 */
export const isOwnPackageReleaseAgeEntry = (entry: string): boolean => {
  if (entry === "@pob/*") return true;
  const versionIndex = entry.lastIndexOf("@");
  const name = versionIndex > 0 ? entry.slice(0, versionIndex) : entry;
  return (
    name.startsWith("@pob/") ||
    ownPackages.includes(name) ||
    pobScopePackages.includes(name)
  );
};

/**
 * Repository name for a package name: without its scope, nor the "-monorepo"
 * suffix of monorepo roots.
 */
export const getRepoName = (pkgName: string): string =>
  pkgName.replace(/^@[^/]+\//, "").replace(/-monorepo$/, "");

// characters allowed by GitHub and GitLab in account, group and repository names
const validGitNameRegex = /^[\w.-]+$/;

export interface ParsedGitUrl {
  /** full host name, without user info nor port */
  host: string;
  /** path segments, the last one being the repository name, without .git */
  segments: string[];
}

// the user info may hold a token: anything up to the last @ before the path
const urlRegex = /^(?:https?|ssh|git):\/\/(?:[^/]*@)?([^/:@]+)(?::\d*)?\/(.+)$/;
const scpLikeRegex = /^(?:[^/:@]+@)?([^/:@]+):(?!\/)(.+)$/;

/**
 * Parses a git remote url of any host: https (with user info), ssh, git and
 * scp-like (git@host:path), with `git+` prefix and nested groups.
 */
export const parseGitUrl = (url: string): ParsedGitUrl | undefined => {
  const withoutPrefix = url.replace(/^git\+/, "");
  const match =
    urlRegex.exec(withoutPrefix) ?? scpLikeRegex.exec(withoutPrefix);
  if (!match) return undefined;
  const [, host = "", pathname = ""] = match;
  const segments = pathname
    .replace(/\/+$/, "")
    .replace(/\.git$/, "")
    .split("/");
  if (
    segments.length < 2 ||
    !segments.every((segment) => validGitNameRegex.test(segment))
  ) {
    return undefined;
  }
  return { host: host.toLowerCase(), segments };
};

export type KnownGitHost = "github" | "gitlab" | "bitbucket";

/** bitbucket.com: the init prompt wrote https://<host>.com for every host */
const knownGitHosts: Record<string, KnownGitHost | undefined> = {
  "github.com": "github",
  "gitlab.com": "gitlab",
  "bitbucket.org": "bitbucket",
  "bitbucket.com": "bitbucket",
};

export interface ParsedRepositoryUrl {
  gitHost: KnownGitHost;
  /** account, organization or group: nested groups joined by / on gitlab */
  gitAccount: string;
  repoName: string;
}

const getRepositoryUrlString = (repository: unknown): string | undefined => {
  const url =
    typeof repository === "string"
      ? repository
      : (repository as { url?: unknown } | undefined)?.url;
  return typeof url === "string" && url ? url : undefined;
};

/** Whether a package.json "repository" field holds a git url, of any host. */
export const isGitRepositoryField = (repository: unknown): boolean => {
  const url = getRepositoryUrlString(repository);
  return url !== undefined && parseGitUrl(url) !== undefined;
};

/**
 * Parses a git remote url, or the "repository" field of a package.json, on a
 * known host. Undefined for another host or an invalid url.
 */
export const parseRepositoryUrl = (
  repository: unknown,
): ParsedRepositoryUrl | undefined => {
  const url = getRepositoryUrlString(repository);
  if (!url) return undefined;
  const parsed = parseGitUrl(url);
  if (!parsed) return undefined;
  const gitHost = knownGitHosts[parsed.host];
  if (!gitHost) return undefined;
  const { segments } = parsed;
  if (gitHost !== "gitlab" && segments.length !== 2) return undefined;
  return {
    gitHost,
    gitAccount: segments.slice(0, -1).join("/"),
    repoName: segments.at(-1) ?? "",
  };
};

/* oxlint-disable regexp/no-super-linear-backtracking, regexp/match-any */

// <h1>, the hand-written intro, then the packages table
const monorepoHeaderRegex =
  /^<h1 align="center">[^]*?<\/h1>\n([^]*?)<h3>📦 Packages<\/h3>\n[^|]*(?:\|[^\n]*\n)+([^]*)$/;

// <h1>, then the <p> description and badges blocks
const libHeaderRegex =
  /^<h1 align="center">[^]*?<\/h1>\n(?:\s*<p align="center">[^]*?<\/p>\n)+([^]*)$/;

const matchFirst = (content: string, regexes: RegExp[]): string => {
  for (const regex of regexes) {
    const match = regex.exec(content);
    if (match) return (match[1] ?? "").trim();
  }
  return content;
};

/** Removes the badges pob writes first under the title, see listReviewtoolsBadges */
const removeReviewtoolsBadges = (intro: string): string => {
  const end = "</p>";
  const trimmed = intro.trimStart();
  const endIndex = trimmed.indexOf(end);
  const isBadges =
    trimmed.startsWith('<p align="center">') &&
    trimmed.slice(0, endIndex).includes("/api/badges/github/");
  return isBadges ? trimmed.slice(endIndex + end.length) : intro;
};

export interface MonorepoReadmeParts {
  /** between the title and the packages table */
  intro: string;
  /** after the packages table */
  content: string;
}

/**
 * The hand-written parts of a monorepo README, around the generated title and
 * packages table. They are found by matching the header itself, not the first
 * heading.
 */
export const extractMonorepoReadmeParts = (
  readmeFullContent: string,
  { hasBadges }: { hasBadges: boolean },
): MonorepoReadmeParts => {
  const match = monorepoHeaderRegex.exec(readmeFullContent);
  if (match) {
    const [, intro = ""] = match;
    return {
      // without badges of its own, pob keeps those written by hand
      intro: (hasBadges ? removeReviewtoolsBadges(intro) : intro).trim(),
      content: (match[2] ?? "").trim(),
    };
  }
  return {
    intro: "",
    content: matchFirst(readmeFullContent, [
      // legacy headers
      /^<h1 align="center"[^#*]+([^]+)$/,
      /^<h3 align="center"[^#*]+([^]+)$/,
      /^<h3[^#*]+([^]+)$/,
      /^#[^#*]+([^]+)$/,
    ]),
  };
};

/** The hand-written body of a lib README, after the generated header. */
export const extractLibReadmeContent = (readmeFullContent: string): string =>
  matchFirst(readmeFullContent, [
    // legacy headers with badges as reference links at the end
    /^<h1 align="center"[^#*]+([^]+)\[npm-image\]:/,
    /^<h1 align="center"[^#*]+([^]+)\[daviddm-image\]:/,
    /^<h3 align="center"[^#*]+([^]+)\[npm-image\]:/,
    /^<h3 align="center"[^#*]+([^]+)\[daviddm-image\]:/,
    libHeaderRegex,
    // legacy headers
    /^<h1 align="center"[^#*]+([^]+)$/,
    /^<h3 align="center"[^#*]+([^]+)$/,
    /^<h3[^#*]+([^]+)$/,
    /^#[^#*]+([^]+)\[npm-image\]:/,
    /^#[^#*]+([^]+)\[daviddm-image\]:/,
    /^#[^#*]+([^]+)$/,
  ]);

/* oxlint-enable regexp/no-super-linear-backtracking, regexp/match-any */

export const appsWithBrowser: readonly AppType[] = [
  "alp",
  "next.js",
  "vite",
  "vite-with-server",
];

const expoTsconfigTarget = "@pob/root/tsconfigs/targets/expo.json";

/**
 * Based on the app type from the pob config rather than on the package.json
 * dependencies, which can change without pob being run again.
 */
export const getAppTsconfigTarget = ({
  appType,
  dom,
  withBun,
}: {
  appType: AppType | undefined;
  dom: boolean;
  withBun: boolean;
}): string | undefined => {
  if (appType === "expo") return expoTsconfigTarget;
  if (dom) {
    return appType === "vite" || appType === "vite-with-server"
      ? "@pob/root/tsconfigs/targets/vite.json"
      : "@pob/root/tsconfigs/targets/webpack.json";
  }
  if (withBun) return "@pob/root/tsconfigs/targets/bun.json";
  return undefined;
};

/**
 * Node backend apps: their scripts run in the same environment as their
 * sources, so the package tsconfig.json type-checks them too instead of a
 * separate tsconfig.tools.json.
 */
export const nodeAppTypes: readonly AppType[] = [
  "node",
  "node-library",
  "alp-node",
];

export const isNodeApp = (config: PobConfig | undefined): boolean =>
  config?.project.type === "app" &&
  !!config.app &&
  nodeAppTypes.includes(config.app.type);

export const isExpoApp = (config: PobConfig | undefined): boolean =>
  config?.project.type === "app" && config.app?.type === "expo";

export const isVscodeExtensionApp = (config: PobConfig | undefined): boolean =>
  config?.project.type === "app" && config.app?.type === "vscode-extension";

/**
 * The extension ships its bundle, without node_modules: vsce cannot walk the
 * dependencies of every package manager (pnpm). vsce refuses the "*"
 * activation event without its flag.
 */
export const getVscePackageCommand = (activationEvents: unknown): string =>
  `vsce package --no-dependencies${
    Array.isArray(activationEvents) && activationEvents.includes("*")
      ? " --allow-star-activation"
      : ""
  }`;

/** alouette styles components with tailwind (nativewind) and tailwind-variants */
export const detectAlouette = (pkg: JsonObject): boolean =>
  [pkg.dependencies, pkg.devDependencies].some(
    (dependencies) =>
      (dependencies as JsonObject | undefined)?.alouette !== undefined,
  );

/** Fallback on the dependencies for an app config missing the option. */
export const isAlouetteApp = (
  config: PobConfig | undefined,
  pkg: JsonObject,
): boolean =>
  isExpoApp(config) && (config?.app?.alouette ?? detectAlouette(pkg));

const escapeRegExp = (value: string): string =>
  value.replaceAll(/[$()*+.?[\\\]^{|}]/g, String.raw`\$&`);

/**
 * Names of the workspace packages imported by a rollup config (e.g. a rollup
 * plugin): the root rollup config loads them from their build output, so
 * they must be built before it runs. Only packages with a build script.
 */
export const getRollupConfigDependencies = (
  packages: readonly JsonObject[],
  rollupConfigContents: readonly string[],
): string[] =>
  packages
    .filter((pkg) => {
      if (!(pkg.scripts as JsonObject | undefined)?.build) return false;
      const importRegex = new RegExp(
        String.raw`from\s+["']${escapeRegExp(pkg.name as string)}(?:/[^"']*)?["']`,
      );
      return rollupConfigContents.some((content) => importRegex.test(content));
    })
    .map((pkg) => pkg.name as string);

const GENERATED_DOCS_MARKERS = [
  ".nojekyll",
  "assets",
  "index.html",
  "coverage.lcov",
];

/**
 * Whether the legacy "docs" directory (now "generated-docs") still looks
 * generated: a hand-written markdown "docs" directory is kept.
 */
export const isLegacyGeneratedDocs = (
  exists: (filePath: string) => boolean,
): boolean =>
  exists("docs") &&
  GENERATED_DOCS_MARKERS.some((marker) => exists(`docs/${marker}`));
