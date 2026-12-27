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
  const rulePath = ".claude/rules/pob-docs.md";
  const skillPath = ".claude/skills/pob-docs/SKILL.md";
  const runDoc = async (
    config: Record<string, unknown>,
    pkg: Record<string, unknown> = {},
    options: Partial<Parameters<typeof createTestContext>[0]> = {},
  ): ReturnType<typeof runTestSteps> =>
    runTestSteps(
      createTestContext({
        ...options,
        files: {
          "package.json": json({ name: "lib", ...pkg }),
          ".yo-rc.json": yoRc({
            project: { type: "lib", packageManager: "pnpm", ci: true },
            ...config,
          }),
          ...options.files,
        },
      }),
      [docStep],
    );

  test("documentation: site config, home page, scripts, rule and skill", async () => {
    const plan = await runDoc(
      { lib: { documentation: true } },
      {
        description: "A lib",
        repository: "https://github.com/octo-org/lib-repo.git",
      },
    );
    const config = plannedContent(plan, "rspress.config.mjs") ?? "";
    expect(config).toContain('base: "/lib-repo/"');
    expect(config).toContain(
      'docRepoBaseUrl: "https://github.com/octo-org/lib-repo/edit/main/website"',
    );
    expect(plannedContent(plan, "website/index.md")).toContain(
      'title: "lib"\ndescription: "A lib"\nsources: []',
    );
    expect(plannedPkg(plan).scripts).toEqual({
      "docs:dev": "rspress dev",
      "docs:build": "rspress build",
      "docs:check": "pob-docs check",
    });
    expect(plannedPkg(plan).devDependencies).toHaveProperty("@rspress/core");
    expect(plannedContent(plan, rulePath)).toContain(
      'paths:\n  - "src/**"\n  - "website/**"\n---',
    );
    const skill = plannedContent(plan, skillPath);
    expect(skill).toContain("## Pages of the site");
    expect(skill).not.toContain("## Skills");
  });

  test("the home page is only created when absent", async () => {
    const plan = await runDoc(
      { lib: { documentation: true } },
      {},
      {
        files: { "website/index.md": "# Mine\n" },
      },
    );
    expect(plannedContent(plan, "website/index.md")).toBeUndefined();
  });

  test("skills of a monorepo, without a site", async () => {
    const plan = await runDoc(
      { monorepo: { skills: true } },
      { workspaces: ["packages/*", "@lib/*"] },
      { facts: { isMonorepoRoot: true } },
    );
    expect(plannedContent(plan, "rspress.config.mjs")).toBeUndefined();
    expect(plannedPkg(plan).scripts).toEqual({
      "docs:check": "pob-docs check",
    });
    expect(plannedPkg(plan).devDependencies).toBeUndefined();
    expect(plannedContent(plan, rulePath)).toContain(
      'paths:\n  - "packages/*/src/**"\n  - "packages/*/skills/**"\n  - "@lib/*/src/**"\n  - "@lib/*/skills/**"\n---',
    );
    const skill = plannedContent(plan, skillPath);
    expect(skill).toContain("## Skills");
    expect(skill).not.toContain("## Pages of the site");
    expect(skill).not.toContain("docs:build");
  });

  test("disabled: everything removed, except the pages", async () => {
    const plan = await runDoc(
      { lib: { documentation: false } },
      {
        scripts: { "docs:build": "rspress build", "docs:check": "x" },
        devDependencies: { "@rspress/core": "1.0.0" },
      },
      {
        files: {
          "rspress.config.mjs": "",
          "website/index.md": "# Mine\n",
          [rulePath]: "",
          [skillPath]: "",
        },
      },
    );
    const pkg = plannedPkg(plan);
    expect(pkg.scripts).toBeUndefined();
    expect(pkg.devDependencies).toBeUndefined();
    for (const file of ["rspress.config.mjs", rulePath, skillPath]) {
      expect(plannedOp(plan, file)).toBe("delete");
    }
    expect(plannedOp(plan, "website/index.md")).toBeUndefined();
  });
});
