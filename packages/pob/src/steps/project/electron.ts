import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject } from "../../engine/model.ts";
import { defineStep } from "../../engine/step.ts";
import { getProjectKind } from "../settings.ts";
import {
  electronBuilderConfigPath,
  electronBuilderTemplate,
  electronBuilderVersion,
  electronSourceTemplates,
} from "./electronTemplates.ts";

const mainPath = "src/main.ts";

/** @scope/desktop is the app of its scope, @scope/name-desktop is name */
export const getElectronProductName = (packageName: string): string => {
  const [, scope, name = packageName] =
    /^@([^/]+)\/(.+)$/.exec(packageName) ?? [];
  if (name === "desktop") return scope ?? name;
  return name.replace(/-desktop$/, "");
};

/** com.<owner of the repository>.<product> */
export const getElectronAppId = (
  productName: string,
  repositoryUrl: string | undefined,
): string => {
  const owner = /[/:]([^/:]+)\/[^/]+$/.exec(repositoryUrl ?? "")?.[1];
  return ["com", owner ?? "example", productName]
    .map((part) => part.toLowerCase().replaceAll(/[^\da-z-]+/g, "-"))
    .join(".");
};

const getRepositoryUrl = (ctx: PackageContext): string | undefined => {
  if (ctx.facts.originUrl) return ctx.facts.originUrl;
  const repository = (
    ctx.facts.inMonorepo?.rootPkg ??
    ctx.initial.readJson<JsonObject>("package.json")
  )?.repository as string | { url?: string } | undefined;
  return typeof repository === "string" ? repository : repository?.url;
};

const isNewApp = (ctx: PackageContext): boolean =>
  !ctx.pkg.get("main") &&
  !ctx.initial.exists(mainPath) &&
  !ctx.initial.exists(electronBuilderConfigPath);

/**
 * An Electron app run from its typescript sources, packaged by
 * electron-builder. Only `electron` is kept up to date: the files and the
 * build scripts are written for a new app, then belong to it.
 */
export const appElectronStep = defineStep<PackageContext>({
  name: "app:electron",
  when: (ctx) =>
    getProjectKind(ctx) === "app" && ctx.config.app?.type === "electron",
  reads: ["pkg.name"],
  writes: [
    "pkg.main",
    "pkg.productName",
    "pkg.devDependencies",
    "pkg.scripts.start",
    "pkg.scripts.build:linux",
    "pkg.scripts.build:mac",
    "pkg.scripts.build:windows",
    `files:${electronBuilderConfigPath}`,
    ...Object.keys(electronSourceTemplates).map((file) => `files:${file}`),
  ],
  run(ctx) {
    const { pkg, output } = ctx;
    const isNew = isNewApp(ctx);
    if (!pkg.get("main")) pkg.set("main", `./${mainPath}`);
    if (!pkg.get("productName")) {
      pkg.set(
        "productName",
        getElectronProductName(pkg.get<string>("name") ?? ""),
      );
    }
    pkg.addDevDependencies(["electron"]);

    const build = (platform: string): string =>
      `npx electron-builder@${electronBuilderVersion} --${platform} --publish never`;
    const scripts = {
      start: "electron .",
      // an app may not target every system: it removes the others
      ...(isNew && {
        "build:linux": build("linux"),
        "build:mac": build("mac"),
        "build:windows": build("win"),
      }),
    };
    for (const [name, command] of Object.entries(scripts)) {
      if (!pkg.get(["scripts", name])) pkg.addScripts({ [name]: command });
    }

    if (!isNew) return;
    output.seed(
      electronBuilderConfigPath,
      electronBuilderTemplate(
        getElectronAppId(
          pkg.get<string>("productName") ?? "",
          getRepositoryUrl(ctx),
        ),
      ),
      { format: "oxfmt" },
    );
    for (const [filePath, content] of Object.entries(electronSourceTemplates)) {
      output.seed(filePath, content, { format: "oxfmt" });
    }
  },
});
