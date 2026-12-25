import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";
import { packageManagerRun } from "../../utils/packageManager.ts";
import { getEnvLoader, getProjectKind } from "../settings.ts";

const schemaPath = ".env.schema";

/** varlock refuses to run with a schema without any variable */
const schemaTemplate = (
  name: string,
): string => `# Configuration of ${name}, loaded by varlock (https://varlock.dev).
# Values come from \`.env\` and \`.env.local\` (gitignored) and from the process
# environment, which takes precedence.
#
# @defaultRequired=false
# @defaultSensitive=true
# ---

# @sensitive=false @type=enum(development, test, production)
NODE_ENV=
`;

const isVarlockEnabled = (ctx: PackageContext): boolean =>
  getEnvLoader(ctx.config.app) === "varlock";

const managesVarlock = (ctx: PackageContext): boolean =>
  getProjectKind(ctx) === "app" &&
  (isVarlockEnabled(ctx) || getEnvLoader(ctx.config.app) === false);

/**
 * The env of a node app, validated by varlock against .env.schema. The app
 * imports varlock/auto-load itself: varlock is a runtime dependency.
 */
export const appVarlockStep = defineStep<PackageContext>({
  name: "app:varlock",
  when: managesVarlock,
  reads: ["pkg.name"],
  writes: ["pkg.dependencies", "pkg.devDependencies", `files:${schemaPath}`],
  run(ctx) {
    const { pkg, output } = ctx;
    const enabled = isVarlockEnabled(ctx);
    pkg.removeDevDependencies(["varlock"]);
    pkg.addOrRemoveDependencies(enabled, ["varlock"]);
    if (enabled) {
      output.seed(
        schemaPath,
        schemaTemplate(pkg.get<string>("name") ?? "the app"),
      );
    }
  },
});

/**
 * Apart from app:varlock: steps writing scripts.start read the dependencies.
 * varlock run resolves the env once, the app restarted by the watcher of the
 * start script reuses it.
 */
export const appVarlockDevStep = defineStep<PackageContext>({
  name: "app:varlock:dev",
  when: managesVarlock,
  reads: ["pkg.scripts.start"],
  writes: ["pkg.scripts.dev"],
  run(ctx) {
    const { pkg } = ctx;
    const devScript = `varlock run -- ${packageManagerRun(ctx.facts.packageManager, "start")}`;
    const currentScript = pkg.get("scripts.dev");
    if (currentScript !== undefined && currentScript !== devScript) return;
    pkg.addOrRemoveScripts(isVarlockEnabled(ctx) && pkg.get("scripts.start"), {
      dev: devScript,
    });
  },
});
