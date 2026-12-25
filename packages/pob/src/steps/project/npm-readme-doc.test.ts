import { describe, expect, test } from "vitest";
import type { MonorepoConfig } from "../../engine/config.ts";
import type { PackageContext } from "../../engine/context.ts";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../../engine/testing.ts";
import { docStep } from "./doc.ts";
import { npmStep } from "./npm.ts";
import { readmeStep } from "./readme.ts";
import { json, plannedOp, plannedPkg, yoRc } from "./testUtils.ts";

const libYoRc = (lib: Record<string, unknown> = {}): string =>
  yoRc({ project: { type: "lib", packageManager: "yarn", ci: true }, lib });

describe("npm", () => {
  test("files from the directories, bin, skills, exports and extra entries", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({
            name: "lib",
            bin: { lib: "./bin/lib.js" },
            exports: {
              ".": "./dist/index.js",
              "./package.json": "./package.json",
              "./tsconfig": "./tsconfigs/base.json",
              "./config.js": "./config.js",
            },
            files: ["old", "!src/**/*.test.ts"],
            pob: {
              typescript: true,
              extraEntries: [{ directory: "extra" }],
            },
          }),
          ".yo-rc.json": libYoRc(),
          "skills/a.md": "",
        },
      }),
      [npmStep],
    );
    expect(plannedPkg(plan).files).toEqual([
      "src",
      "dist",
      "bin",
      "skills",
      "tsconfigs",
      "config.js",
      "extra",
      "!src/**/*.test.ts",
    ]);
    expect(plannedOp(plan, ".npmignore")).toBe("create");
  });

  test("exclusions: pob's own only when they apply, the package's kept", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({
            name: "lib",
            files: ["lib", "!**/*.test.*", "!lib/fixtures.js", "!**/stories"],
          }),
          ".yo-rc.json": libYoRc(),
        },
      }),
      [npmStep],
    );
    expect(plannedPkg(plan).files).toEqual(["lib", "!lib/fixtures.js"]);
  });

  const appFiles = (
    app: Record<string, unknown>,
    pkg: Record<string, unknown> = {},
  ): Record<string, string> => ({
    "package.json": json({ name: "app", ...pkg }),
    ".yo-rc.json": yoRc({
      project: { type: "app", packageManager: "pnpm", ci: true },
      app,
    }),
  });

  test("stories excluded when the app has storybook", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: appFiles({ type: "untranspiled-library", storybook: true }),
      }),
      [npmStep],
    );
    expect(plannedPkg(plan).files).toEqual([
      "src",
      "!**/*.stories.*",
      "!**/stories",
    ]);
  });

  test("stories excluded in a workspace of a monorepo with storybook", async () => {
    const workspace = (monorepo: MonorepoConfig): PackageContext =>
      createTestContext({
        files: appFiles({ type: "untranspiled-library" }),
        facts: {
          isRoot: false,
          inMonorepo: {
            rootDir: "/test",
            relative: "packages/ui",
            rootPkg: {},
            rootConfig: { project: { type: "app" }, monorepo },
          },
        },
      });
    for (const monorepo of [
      { storybook: true },
      { storybookReactNative: true },
    ]) {
      const plan = await runTestSteps(workspace(monorepo), [npmStep]);
      expect(plannedPkg(plan).files).toEqual([
        "src",
        "!**/*.stories.*",
        "!**/stories",
      ]);
    }
  });

  test("app: the build directory only when the app has a build", async () => {
    const withoutBuild = await runTestSteps(
      createTestContext({ files: appFiles({ type: "untranspiled-library" }) }),
      [npmStep],
    );
    expect(plannedPkg(withoutBuild).files).toEqual(["src"]);
    const built = await runTestSteps(
      createTestContext({
        files: appFiles(
          { type: "node-library" },
          { scripts: { build: "rollup --config rollup.config.mjs" } },
        ),
      }),
      [npmStep],
    );
    expect(plannedPkg(built).files).toEqual(["src", "build"]);
  });

  test("private package: no files, no .npmignore", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({ name: "lib", private: true, files: ["lib"] }),
          ".yo-rc.json": libYoRc(),
          ".npmignore": "",
        },
      }),
      [npmStep],
    );
    expect(plannedPkg(plan).files).toBeUndefined();
    expect(plannedOp(plan, ".npmignore")).toBe("delete");
  });
});

describe("readme", () => {
  test("keeps the hand-written body, badges from the repository", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({
            name: "lib",
            description: "old",
            repository: "https://github.com/acc/lib.git",
          }),
          ".yo-rc.json": libYoRc({ testing: { codecov: true } }),
          "README.md": `<h1 align="center">
  lib
</h1>

<p align="center">
  old description
</p>

## Usage

Hand written.
`,
        },
      }),
      [readmeStep],
    );
    const readme = plannedContent(plan, "README.md") ?? "";
    expect(readme).toContain("  old\n");
    expect(readme).toContain("https://codecov.io/gh/acc/lib");
    expect(readme).toMatch(/<\/p>\n\n## Usage\n\nHand written.\n$/);
  });
});

describe("doc", () => {
  test("monorepo root: references and entry points of the packages", async () => {
    const workspacePackage = (
      location: string,
      pob: Record<string, unknown> = {},
    ): ReturnType<typeof createTestContext> =>
      createTestContext({
        location,
        facts: { isRoot: false },
        files: {
          "package.json": json({ name: location, pob }),
          ".yo-rc.json": yoRc({ project: { type: "lib" }, lib: {} }),
          "tsconfig.json": "{}",
        },
      });
    const withEntries = workspacePackage("packages/b", {
      bundler: "tsc",
      entries: ["index", "x"],
    });
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({ name: "root", workspaces: ["packages/*"] }),
          ".yo-rc.json": yoRc({
            project: { type: "lib", packageManager: "yarn", ci: true },
            monorepo: { documentation: true, typescript: true },
          }),
          "tsconfig.doc.json": '{ typedocOptions: { readme: "DOC.md" } }',
        },
        facts: { isMonorepoRoot: true },
        workspacePackages: [
          workspacePackage("packages/a"),
          withEntries,
          workspacePackage("packages/a-example"),
        ],
      }),
      [docStep],
    );
    const content = plannedContent(plan, "tsconfig.doc.json") ?? "";
    expect(content).toContain(
      '"references": [\n    { "path": "packages/a/tsconfig.json" },\n    { "path": "packages/b/tsconfig.json" }\n  ],',
    );
    expect(content).toContain(
      '"entryPoints": ["packages/b/src/index.ts", "packages/b/src/x.ts"]',
    );
    expect(content).toContain('"readme": "DOC.md"');
    expect(plannedPkg(plan).scripts).toEqual({
      "generate:api": "typedoc --tsconfig tsconfig.doc.json",
    });
  });

  test("disabled: tsconfig.doc.json, typedoc and script removed", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": json({
            name: "lib",
            scripts: { "generate:api": "typedoc" },
            devDependencies: { typedoc: "1.0.0" },
          }),
          ".yo-rc.json": libYoRc({ documentation: false }),
          "tsconfig.doc.json": "{}",
        },
      }),
      [docStep],
    );
    const pkg = plannedPkg(plan);
    expect(pkg.scripts).toBeUndefined();
    expect(pkg.devDependencies).toBeUndefined();
    expect(plannedOp(plan, "tsconfig.doc.json")).toBe("delete");
  });
});
