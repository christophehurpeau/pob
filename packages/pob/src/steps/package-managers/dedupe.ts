import type { PackageManager } from "../../engine/config.ts";
import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";

interface DedupeTool {
  dependency: string;
  check: string;
  /** brings the project to what the check expects, install included */
  fix: string;
}

/**
 * The dedupe of the package managers leaves duplicates that these tools
 * merge, and bun has none. Nothing equivalent exists for npm.
 */
const dedupeTools: Record<PackageManager, DedupeTool | undefined> = {
  yarn: {
    dependency: "yarn-berry-deduplicate",
    check: "yarn-berry-deduplicate --check",
    // it only rewrites the lockfile: yarn installs it, and may split it again
    fix: "yarn && yarn dedupe && yarn-berry-deduplicate && yarn && yarn dedupe",
  },
  pnpm: {
    dependency: "pnpm-dedup",
    check: "pnpm-dedupe --check",
    // it ends with pnpm dedupe, which installs
    fix: "pnpm install && pnpm-dedupe",
  },
  bun: {
    dependency: "bun-dedup",
    check: "bun-dedupe --check",
    // it only rewrites the lockfile
    fix: "bun install && bun-dedupe && bun install",
  },
  npm: undefined,
};

/**
 * Whether the repository is the one of the tool: installed from npm it would
 * shadow its own workspace, which is only there once built.
 */
export const isDedupeToolRepository = (ctx: PackageContext): boolean => {
  const dependency = dedupeTools[ctx.facts.packageManager]?.dependency;
  return (
    dependency !== undefined &&
    ctx.workspacePackages.some(({ pkg }) => pkg.get("name") === dependency)
  );
};

/**
 * dedupe:check, run by lint-staged and the CI, and dedupe:fix, to run when it
 * fails. At the root only: the lockfile is there.
 */
export const dedupeStep = defineStep<PackageContext>({
  name: "dedupe",
  writes: [
    ...Object.values(dedupeTools).flatMap((tool) =>
      tool ? [`pkg.devDependencies.${tool.dependency}`] : [],
    ),
    "pkg.scripts.dedupe:check",
    "pkg.scripts.dedupe:fix",
  ],
  run(ctx) {
    const { pkg, facts } = ctx;
    const tool =
      facts.isRoot && !isDedupeToolRepository(ctx)
        ? dedupeTools[facts.packageManager]
        : undefined;
    for (const other of Object.values(dedupeTools)) {
      if (other) {
        pkg.addOrRemoveDevDependencies(other === tool, [other.dependency]);
      }
    }
    if (tool) {
      pkg.addScripts({ "dedupe:check": tool.check, "dedupe:fix": tool.fix });
    } else {
      pkg.removeScripts(["dedupe:check", "dedupe:fix"]);
    }
  },
});
