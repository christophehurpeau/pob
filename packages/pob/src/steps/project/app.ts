import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject } from "../../engine/model.ts";
import { defineStep } from "../../engine/step.ts";
import { getVscePackageCommand } from "../../utils/misc.ts";
import { packageManagerRun } from "../../utils/packageManager.ts";
import { getAppSettings, getProjectKind } from "../settings.ts";
import { escapeHtml } from "./escape.ts";
import {
  createAppJson,
  htmlTemplate,
  isExpoBeforeServerDocument,
  updateExpoPlugins,
} from "./expo.ts";
import { planUntrackBuild } from "./gitIndex.ts";
import type { ProjectAppSettings } from "./settings.ts";
import { getProjectAppSettings, shouldEnableHashSlash } from "./settings.ts";

const isApp = (ctx: PackageContext): boolean => getProjectKind(ctx) === "app";

const updateHashSlashImport = (
  ctx: PackageContext,
  settings: ProjectAppSettings,
): void => {
  const { pkg } = ctx;
  if (shouldEnableHashSlash(settings.type)) {
    pkg.set(["imports", "#/*"], `./${settings.srcDirectory}/*`);
    return;
  }
  const imports = pkg.get<JsonObject>("imports");
  if (!imports) return;
  pkg.delete(["imports", "#/*"]);
  if (Object.keys(imports).every((key) => key === "#/*")) {
    pkg.delete("imports");
  }
};

/**
 * Consumers and their tools (bundlers, type-aware lint) resolve the package
 * through package.json, not through the tsconfig paths.
 */
const updateUntranspiledLibraryEntry = (
  ctx: PackageContext,
  settings: ProjectAppSettings,
): void => {
  const { pkg } = ctx;
  const entry =
    ["ts", "tsx", "js"]
      .map((extension) => `./${settings.srcDirectory}/index.${extension}`)
      .find((entryPath) => ctx.initial.exists(entryPath)) ??
    `./${settings.srcDirectory}/index.${settings.useTypescript ? "ts" : "js"}`;
  if (!pkg.get("main")) pkg.set("main", entry);
  const exports = pkg.get("exports");
  if (!exports) {
    pkg.set("exports", { ".": entry });
  } else if (typeof exports === "object" && !(exports as JsonObject)["."]) {
    pkg.set("exports", { ".": entry, ...(exports as JsonObject) });
  }
};

/** what pob:app wrote itself */
export const appStep = defineStep<PackageContext>({
  name: "app",
  when: isApp,
  writes: [
    "pkg.imports",
    "pkg.main",
    "pkg.exports",
    "pkg.expo",
    "pkg.scripts.upgrade-expo",
    "files:coverage",
    "files:coverage/**",
    "files:dist",
    "files:dist/**",
  ],
  run(ctx) {
    const { pkg, output } = ctx;
    const settings = getProjectAppSettings(ctx);

    output.removed("coverage", { transient: true });
    // the build output of a distributed node app can be committed
    if (!settings.buildInGit) output.removed("dist", { transient: true });

    updateHashSlashImport(ctx, settings);
    if (settings.type === "untranspiled-library") {
      updateUntranspiledLibraryEntry(ctx, settings);
    }

    if (settings.type === "expo") {
      pkg.set("expo", { install: { exclude: ["typescript"] } });
    } else {
      pkg.delete("expo");
    }
    pkg.addOrRemoveScripts(settings.type === "expo", {
      "upgrade-expo": "expo install expo@58 --fix",
    });

    if (!settings.buildInGit) {
      planUntrackBuild(ctx, settings.buildDirectory);
    }
  },
});

const viteConfigFileNames = [
  "vite.config.js",
  "vite.config.mjs",
  "vite.config.ts",
  "vite.config.mts",
];

const viteConfigTemplate = `import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
  },
});
`;

const viteIndexHtmlTemplate = (name: string): string => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(name)}</title>
  </head>
  <body>
    <script type="module" src="./index.ts"></script>
  </body>
</html>
`;

const viteIndexTsTemplate = (name: string): string =>
  `document.body.append("${escapeHtml(name)}");\n`;

/** pob:app:vite */
export const appViteStep = defineStep<PackageContext>({
  name: "app:vite",
  when: (ctx) =>
    isApp(ctx) &&
    (ctx.config.app?.type === "vite" ||
      ctx.config.app?.type === "vite-with-server"),
  reads: ["pkg.name"],
  writes: [
    "pkg.devDependencies",
    "pkg.scripts.build",
    "pkg.scripts.build:analyze",
    "pkg.scripts.build:client",
    "pkg.scripts.build:server",
    "pkg.scripts.preview",
    "pkg.scripts.serve",
    "pkg.scripts.start",
    "pkg.scripts.start:prod",
    "files:vite.config.js",
    "files:src/index.html",
    "files:src/index.ts",
  ],
  run(ctx) {
    const { pkg, output } = ctx;
    const run = (script: string): string =>
      packageManagerRun(ctx.facts.packageManager, script);

    pkg.addDevDependencies(["vite"]);

    if (ctx.config.app?.type === "vite-with-server") {
      pkg.addScripts({
        build: `${run("build:client")} && ${run("build:server")}`,
        "build:client": "vite build --outDir dist/client",
        "build:server":
          "vite build --ssr src/entry-server.tsx --outDir dist/server",
        preview: `${run("build")} && ${run("start:prod")}`,
        start: "node server.js",
        "start:prod": "NODE_ENV=production node server.js",
      });
      return;
    }

    pkg.addScripts({
      "build:analyze": "ENABLE_ANALYZER=true vite build",
      build: "vite build",
      start: "vite",
      serve: "vite preview",
    });

    // a new app: the files are never overwritten
    if (viteConfigFileNames.some((fileName) => ctx.initial.exists(fileName))) {
      return;
    }
    const name = pkg.get<string>("name") ?? "";
    output.seed("vite.config.js", viteConfigTemplate, { format: "oxfmt" });
    output.seed("src/index.html", viteIndexHtmlTemplate(name), {
      format: "oxfmt",
    });
    output.seed("src/index.ts", viteIndexTsTemplate(name), { format: "oxfmt" });
  },
});

const appEntryPath = "src/AppEntry.tsx";
const htmlPath = "src/app/+html.tsx";
const appJsonPath = "app.json";

const htmlFileNames = ["tsx", "ts", "jsx", "js"].map(
  (extension) => `src/app/+html.${extension}`,
);

const appConfigFileNames = [
  appJsonPath,
  "app.config.js",
  "app.config.ts",
  "app.config.cjs",
  "app.config.mjs",
];

const isNewExpoApp = (ctx: PackageContext): boolean =>
  !["app", "src/app", ...appConfigFileNames].some((filePath) =>
    ctx.initial.exists(filePath),
  );

/**
 * An existing app without src/app has its routes in app/, which src/app would
 * hide, or does not use expo-router at all (a storybook app).
 */
const hasSrcRoutes = (ctx: PackageContext): boolean =>
  isNewExpoApp(ctx) || ctx.initial.isDirectory("src/app");

const seedExpoHtml = (ctx: PackageContext): void => {
  if (
    !hasSrcRoutes(ctx) ||
    htmlFileNames.some((fileName) => ctx.initial.exists(fileName)) ||
    isExpoBeforeServerDocument(ctx.pkg.get(["dependencies", "expo"]))
  ) {
    return;
  }
  ctx.output.seed(htmlPath, htmlTemplate, { format: "oxfmt" });
};

/** app.json belongs to the app: only what an SDK upgrade needs is changed */
const updateAppJson = (ctx: PackageContext): void => {
  if (isNewExpoApp(ctx)) {
    const name = ctx.pkg.get<string>("name") ?? path.basename(ctx.dir);
    ctx.output.seed(appJsonPath, createAppJson(name), { format: "oxfmt" });
    return;
  }
  let content;
  try {
    content = ctx.initial.readJson(appJsonPath);
  } catch {
    ctx.warn(`${appJsonPath} is not valid JSON: left unchanged`);
    return;
  }
  if (!content) return;
  const appJson = ctx.model("appJson", appJsonPath);
  const pluginsPath = content.expo ? ["expo", "plugins"] : ["plugins"];
  const plugins = appJson.get(pluginsPath);
  if (!Array.isArray(plugins)) return;
  const updated = updateExpoPlugins(plugins);
  if (isDeepStrictEqual(updated, plugins)) return;
  appJson.set(pluginsPath, updated);
  ctx.output.merged(
    appJsonPath,
    appJson,
    (model) => JSON.stringify(model.snapshot(), null, 2),
    { format: "oxfmt" },
  );
};

/**
 * pob:app:expo. main is always src/AppEntry.tsx, which imports expo-router's
 * entry: the app adds its side-effect imports there (a global stylesheet),
 * so the file is created only when absent.
 */
export const appExpoStep = defineStep<PackageContext>({
  name: "app:expo",
  when: (ctx) => isApp(ctx) && ctx.config.app?.type === "expo",
  reads: ["pkg.name", "pkg.dependencies.expo"],
  writes: [
    "pkg.main",
    "appJson.expo.plugins",
    "appJson.plugins",
    `files:${appEntryPath}`,
    `files:${htmlPath}`,
    `files:${appJsonPath}`,
  ],
  run(ctx) {
    ctx.pkg.set("main", `./${appEntryPath}`);
    ctx.output.seed(appEntryPath, 'import "expo-router/entry";\n');
    seedExpoHtml(ctx);
    updateAppJson(ctx);
  },
});

/**
 * A VS Code extension: packaged by vsce, which builds through
 * vscode:prepublish. The build script itself is written by hand.
 */
export const appVscodeExtensionStep = defineStep<PackageContext>({
  name: "app:vscode-extension",
  when: (ctx) => isApp(ctx) && ctx.config.app?.type === "vscode-extension",
  reads: ["pkg.activationEvents"],
  writes: [
    "pkg.devDependencies",
    "pkg.scripts.package",
    "pkg.scripts.vscode:prepublish",
  ],
  run(ctx) {
    const { pkg } = ctx;
    const settings = getAppSettings(ctx.config);
    const hasBuild = settings.babel || ctx.config.build?.typescript === true;

    pkg.addDevDependencies(["@vscode/vsce", "ovsx"]);
    pkg.addScripts({
      package: getVscePackageCommand(pkg.get("activationEvents")),
    });
    pkg.addOrRemoveScripts(hasBuild, {
      "vscode:prepublish": packageManagerRun(ctx.facts.packageManager, "build"),
    });
  },
});
