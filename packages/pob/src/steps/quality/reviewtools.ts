import type { BuildConfig, PobConfig } from "../../engine/config.ts";
import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject } from "../../engine/model.ts";
import { defineStep } from "../../engine/step.ts";
import { getRepoName, latestLTS } from "../../utils/misc.ts";
import {
  packageManagerExec,
  packageManagerExecWithCwd,
  packageManagerRun,
} from "../../utils/packageManager.ts";
import { getMonorepoSettings, getProjectKind } from "../settings.ts";
import type { Entry } from "../transpiler/exports.ts";
import { entryName } from "../transpiler/exports.ts";
import { generatedHeader } from "./ciTemplates.ts";
import { renderReviewtoolsWorkflow } from "./reviewtoolsTemplate.ts";
import { getCiOptions, getTestingOptions } from "./settings.ts";
import { getWorkspacesPattern } from "./testing.ts";

const workflowPath = ".github/workflows/reviewtools.yml";
const cliPackage = "@reviewtools/cli";

interface BuiltLibrary {
  /** from the root, "" for the root itself */
  prefix: string;
  build: BuildConfig;
}

const getBuiltLibrary = (
  config: PobConfig | undefined,
  pkg: JsonObject,
  location: string,
): BuiltLibrary[] =>
  config?.project.type === "lib" && config.build?.bundler && !pkg.private
    ? [{ prefix: location === "." ? "" : `${location}/`, build: config.build }]
    : [];

/** what the repository builds and publishes */
const listBuiltLibraries = (ctx: PackageContext): BuiltLibrary[] =>
  getProjectKind(ctx) === "monorepo"
    ? getMonorepoSettings(ctx).packages.flatMap(({ config, pkg, location }) =>
        getBuiltLibrary(config, pkg, location),
      )
    : getBuiltLibrary(
        ctx.config,
        ctx.initial.readJson<JsonObject>("package.json") ?? {},
        ".",
      );

/** the files a browser downloads, else those node runs */
const getBundleGlob = ({ prefix, build }: BuiltLibrary): string =>
  build.envs?.some(({ target }) => target === "browser")
    ? `${prefix}dist/*-browser*.js`
    : `${prefix}dist/*.mjs`;

const getDefinitions = ({ prefix, build }: BuiltLibrary): string[] =>
  build.typescript === "check-only"
    ? []
    : ((build.entries ?? ["index"]) as Entry[]).map(
        (entry) =>
          `${prefix}dist/definitions/${entryName(entry).replace(/\.[jt]sx?$/, "")}.d.ts`,
      );

const getSources = (ctx: PackageContext): string => {
  const { monorepo, srcDirectory } = getTestingOptions(ctx);
  return monorepo
    ? `${getWorkspacesPattern(ctx.pkg.get("workspaces") ?? ["packages/*"])}/*/${srcDirectory}`
    : srcDirectory;
};

export interface ReviewtoolsReports {
  url: string;
  /** names the reports, the packages of a monorepo being measured together */
  project: string;
  /** what the repository builds and publishes, measured once built */
  libraries: BuiltLibrary[];
  /** undefined without tests */
  testRunner: string | undefined;
}

/** What the workflow reports of the repository, undefined without reviewtools. */
export const getReviewtoolsReports = (
  ctx: PackageContext,
): ReviewtoolsReports | undefined => {
  const url = ctx.facts.isRoot && ctx.config.project.reviewtools;
  const options = getCiOptions(ctx);
  if (!url || !options.enable) return undefined;
  return {
    url,
    project: getRepoName(
      ctx.initial.readJson<{ name?: string }>("package.json")?.name ?? "",
    ),
    libraries: options.build ? listBuiltLibraries(ctx) : [],
    testRunner: options.testing ? options.testRunner : undefined,
  };
};

/**
 * The workflow that measures the pull requests with reviewtools. A workflow of
 * the same name written by hand is kept when the option is not set.
 */
export const reviewtoolsStep = defineStep<PackageContext>({
  name: "reviewtools",
  reads: ["pkg.workspaces"],
  writes: ["pkg.devDependencies", `files:${workflowPath}`],
  run: (ctx) => {
    if (!ctx.facts.isRoot) return;
    const reports = getReviewtoolsReports(ctx);
    if (!reports) {
      const isGenerated = ctx.initial
        .read(workflowPath)
        ?.startsWith(generatedHeader.join("\n"));
      if (isGenerated) {
        ctx.output.removed(workflowPath);
        ctx.pkg.removeDevDependencies([cliPackage]);
      }
      return;
    }
    const { url, project, libraries, testRunner } = reports;
    const options = getCiOptions(ctx);
    const { packageManager } = options;
    ctx.pkg.addDevDependencies([cliPackage]);
    ctx.output.owned(
      workflowPath,
      renderReviewtoolsWorkflow({
        url,
        project,
        packageManager,
        disableYarnGitCache: options.disableYarnGitCache,
        nodeMajorVersion: latestLTS,
        build: options.build,
        bundles: libraries.map(getBundleGlob),
        definitions: libraries.flatMap(getDefinitions),
        testRunner,
        sources: getSources(ctx),
        installPlaywrightBrowserCommand: options.playwrightBrowserTestingPath
          ? packageManagerExecWithCwd(
              packageManager,
              options.playwrightBrowserTestingPath,
              "playwright install --with-deps --only-shell chromium",
            )
          : "",
        mongodbBinaryCacheKeyFile: options.mongodbBinaryCacheKeyFile,
        packageManagerRun: (script) =>
          packageManagerRun(packageManager, script),
        packageManagerExec: (command) =>
          packageManagerExec(packageManager, command),
      }),
      { format: "oxfmt" },
    );
  },
});
