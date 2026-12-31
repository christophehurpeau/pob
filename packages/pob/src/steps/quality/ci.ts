import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";
import { latestLTS } from "../../utils/misc.ts";
import {
  packageManagerExec,
  packageManagerExecWithCwd,
  packageManagerRun,
} from "../../utils/packageManager.ts";
import {
  renderDependencyReviewWorkflow,
  renderDocumentationWorkflow,
  renderPushWorkflow,
  renderPushWorkflowSplit,
} from "./ciTemplates.ts";
import {
  getCiNodeMajorVersions,
  getPushWorkflowRequiredChecks,
} from "./requiredChecks.ts";
import type { RequiredCheck } from "./requiredChecks.ts";
import type { CiOptions } from "./settings.ts";
import { getCiOptions, getImportedPackagesBuild } from "./settings.ts";

const pushWorkflowPath = ".github/workflows/push.yml";
const documentationWorkflowPath = ".github/workflows/gh-pages.yml";
const dependencyReviewWorkflowPath = ".github/workflows/dependency-review.yml";
const dependencyReviewCheck = "dependency-review";

// the dependency graph reads npm, pnpm and yarn lockfiles, not bun.lock
const hasDependencyReview = (options: CiOptions): boolean =>
  options.enable && options.packageManager !== "bun";

const writePushWorkflow = (
  ctx: PackageContext,
  options: CiOptions,
  checks: boolean,
): string[] => {
  const { packageManager } = options;
  const nodeMajorVersions = getCiNodeMajorVersions(options.onlyLatestLTS);
  const templateOptions = {
    packageManager,
    disableYarnGitCache: options.disableYarnGitCache,
    testing: options.testing,
    testRunner: options.testRunner,
    e2eTesting: options.e2eTesting,
    checks,
    dedupeCheck: !!ctx.pkg.get("scripts.dedupe:check"),
    docsScripts: ["docs:check", "docs:build"].filter(
      (script) => !!ctx.pkg.get(`scripts.${script}`),
    ),
    build: options.build,
    importedPackagesBuild: getImportedPackagesBuild(ctx),
    typescript: options.typescript,
    codecov: options.codecov,
    nodeMajorVersions,
    nodeLatestMajorVersion: latestLTS,
    installPlaywrightBrowserCommand: options.playwrightBrowserTestingPath
      ? packageManagerExecWithCwd(
          packageManager,
          options.playwrightBrowserTestingPath,
          // vitest browser tests run headless in CI: the headless shell is
          // enough, smaller and faster to download than the full chromium
          "playwright install --with-deps --only-shell chromium",
        )
      : "",
    mongodbBinaryCacheKeyFile: options.mongodbBinaryCacheKeyFile,
    packageManagerRun: (script: string, packagePath?: string) =>
      packageManagerRun(packageManager, script, packagePath),
    packageManagerExec: (command: string) =>
      packageManagerExec(packageManager, command),
  };
  ctx.output.owned(
    pushWorkflowPath,
    options.splitJobs
      ? renderPushWorkflowSplit(templateOptions)
      : renderPushWorkflow(templateOptions),
    { format: "oxfmt" },
  );
  return getPushWorkflowRequiredChecks({
    splitJobs: options.splitJobs,
    checks,
    build: options.build,
    testing: options.testing,
    nodeMajorVersions,
  });
};

/**
 * Github actions workflows of a root. Publishes the status checks the push
 * and dependency review workflows report in `ci.requiredChecks`, required by
 * the branch protection.
 */
export const ciStep = defineStep<PackageContext>({
  name: "ci",
  reads: [
    "pkg.scripts.build",
    "pkg.scripts.checks",
    "pkg.scripts.dedupe:check",
    "pkg.scripts.docs:check",
    "pkg.scripts.docs:build",
  ],
  writes: [
    "ci.requiredChecks",
    `files:${pushWorkflowPath}`,
    `files:${documentationWorkflowPath}`,
    `files:${dependencyReviewWorkflowPath}`,
  ],
  run: (ctx) => {
    const options = getCiOptions(ctx);
    const pushContexts =
      options.enable && !options.disablePushWorkflow
        ? writePushWorkflow(ctx, options, !!ctx.pkg.get("scripts.checks"))
        : [];
    if (pushContexts.length === 0) ctx.output.removed(pushWorkflowPath);

    const dependencyReview = hasDependencyReview(options);
    if (dependencyReview) {
      ctx.output.owned(
        dependencyReviewWorkflowPath,
        renderDependencyReviewWorkflow(),
        { format: "oxfmt" },
      );
    } else {
      ctx.output.removed(dependencyReviewWorkflowPath);
    }

    const requiredChecks: RequiredCheck[] = [
      ...pushContexts.map((context) => ({ context })),
      ...(dependencyReview
        ? [
            {
              context: dependencyReviewCheck,
              workflow: dependencyReviewWorkflowPath,
            },
          ]
        : []),
    ];
    ctx.model("ci").set("requiredChecks", requiredChecks);

    if (options.enable && !options.isApp && options.documentation) {
      ctx.output.owned(
        documentationWorkflowPath,
        renderDocumentationWorkflow({
          packageManager: options.packageManager,
          disableYarnGitCache: options.disableYarnGitCache,
          nodeLatestMajorVersion: latestLTS,
        }),
        { format: "oxfmt" },
      );
    } else {
      ctx.output.removed(documentationWorkflowPath);
    }
  },
});
