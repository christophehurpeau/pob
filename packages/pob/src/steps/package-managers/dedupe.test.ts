import { describe, expect, test } from "vitest";
import type { PackageManager } from "../../engine/config.ts";
import { createTestContext, runTestSteps } from "../../engine/testing.ts";
import { dedupeStep } from "./dedupe.ts";

const allTools = {
  "bun-dedup": "1.0.0",
  "pnpm-dedup": "1.0.0",
  "yarn-berry-deduplicate": "1.0.0",
};

const runDedupe = async (
  packageManager: PackageManager,
  {
    inMonorepo = false,
    workspaces = [],
  }: { inMonorepo?: boolean; workspaces?: string[] } = {},
) => {
  const project = { type: "lib" as const, packageManager, ci: true };
  const ctx = createTestContext({
    files: {
      "package.json": JSON.stringify({
        name: "a",
        scripts: { "dedupe:check": "old", "dedupe:fix": "old", test: "vitest" },
        devDependencies: { ...allTools, vitest: "1.0.0" },
      }),
      "pob.json": JSON.stringify({ project, lib: { testing: false } }),
    },
    workspacePackages: workspaces.map((name) =>
      createTestContext({
        files: {
          "package.json": JSON.stringify({ name }),
          "pob.json": JSON.stringify({ project, lib: { testing: false } }),
        },
        location: `packages/${name}`,
      }),
    ),
    ...(inMonorepo && {
      location: "packages/a",
      rootConfig: { project, monorepo: {} },
      facts: {
        isRoot: false,
        inMonorepo: {
          rootDir: "/test",
          relative: "packages/a",
          rootPkg: {},
          rootConfig: { project, monorepo: {} },
        },
      },
    }),
  });
  await runTestSteps(ctx, [dedupeStep]);
  return {
    devDependencies: Object.keys(
      ctx.pkg.get<Record<string, string>>("devDependencies") ?? {},
    ),
    scripts: ctx.pkg.get("scripts"),
  };
};

describe("dedupe", () => {
  test.each([
    {
      packageManager: "yarn",
      dependency: "yarn-berry-deduplicate",
      check: "yarn-berry-deduplicate --check",
      fix: "yarn && yarn dedupe && yarn-berry-deduplicate && yarn && yarn dedupe",
    },
    {
      packageManager: "pnpm",
      dependency: "pnpm-dedup",
      check: "pnpm-dedupe --check",
      fix: "pnpm install && pnpm-dedupe",
    },
    {
      packageManager: "bun",
      dependency: "bun-dedup",
      check: "bun-dedupe --check",
      fix: "bun install && bun-dedupe && bun install",
    },
  ] as const)(
    "$packageManager: only its own tool, and the scripts",
    async ({ packageManager, dependency, check, fix }) => {
      const { devDependencies, scripts } = await runDedupe(packageManager);
      expect(devDependencies.toSorted()).toEqual(
        [dependency, "vitest"].toSorted(),
      );
      expect(scripts).toEqual({
        "dedupe:check": check,
        "dedupe:fix": fix,
        test: "vitest",
      });
    },
  );

  test("npm has no tool: removes the dependencies and the scripts", async () => {
    expect(await runDedupe("npm")).toEqual({
      devDependencies: ["vitest"],
      scripts: { test: "vitest" },
    });
  });

  test("the repository of the tool does not install it from npm", async () => {
    expect(await runDedupe("bun", { workspaces: ["bun-dedup"] })).toEqual({
      devDependencies: ["vitest"],
      scripts: { test: "vitest" },
    });
    const others = await runDedupe("bun", { workspaces: ["pnpm-dedup"] });
    expect(others.devDependencies).toContain("bun-dedup");
  });

  test("monorepo package: the lockfile is at the root", async () => {
    expect(await runDedupe("pnpm", { inMonorepo: true })).toEqual({
      devDependencies: ["vitest"],
      scripts: { test: "vitest" },
    });
  });
});
