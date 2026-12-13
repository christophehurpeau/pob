import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";
import { getVscePackageCommand } from "../../utils/misc.ts";
import { packageManagerRun } from "../../utils/packageManager.ts";
import { getInitialPackageName, getReleaseOptions } from "./settings.ts";
import {
  releaseWorkflowTemplate,
  vscodeExtensionReleaseWorkflowTemplate,
} from "./templates.ts";

const releaseWorkflowPath = ".github/workflows/release.yml";

/** port of pob:common:release: release workflow, or preversion without ci */
export const releaseStep = defineStep<PackageContext>({
  name: "release",
  reads: ["pkg.version", "pkg.activationEvents", "pkg.scripts.build"],
  writes: ["pkg.scripts.preversion", `files:${releaseWorkflowPath}`],
  run: (ctx) => {
    const { pkg, output } = ctx;
    const options = getReleaseOptions(ctx);
    const packageManager = ctx.facts.packageManager;

    if (options.enable && options.ci && options.publishVscodeExtension) {
      output.owned(
        releaseWorkflowPath,
        vscodeExtensionReleaseWorkflowTemplate({
          packageManager,
          build: options.build,
          disableYarnGitCache: options.disableYarnGitCache,
          vscePackageCommand: getVscePackageCommand(
            pkg.get("activationEvents"),
          ),
        }),
      );
    } else if (options.enable && options.ci) {
      const version = pkg.get<string | undefined>("version");
      output.owned(
        releaseWorkflowPath,
        releaseWorkflowTemplate({
          packageManager,
          enablePublish: options.enablePublish,
          build: options.build,
          disableYarnGitCache: options.disableYarnGitCache,
          isMonorepo: options.isMonorepo,
          isMonorepoIndependent:
            options.isMonorepo && (!version || version === "0.0.0"),
        }),
      );
    } else {
      output.removed(releaseWorkflowPath);
    }

    if (options.enable && !options.ci) {
      // the build script is the one the other steps wrote: an app monorepo
      // without a bundler has none, even with monorepo.typescript
      const withBuild = options.build && pkg.get("scripts.build") !== undefined;
      pkg.addScripts({
        preversion: [
          packageManagerRun(packageManager, "lint"),
          withBuild && packageManagerRun(packageManager, "build"),
          "repository-check-dirty",
        ]
          .filter(Boolean)
          .join(" && "),
      });
    } else if (getInitialPackageName(ctx) !== "pob-dependencies") {
      pkg.removeScripts(["preversion"]);
    }
  },
});
