import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { createMemoryFiles } from "../engine/files.ts";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../engine/testing.ts";
import {
  getWorkspaceOxlintOverrides,
  lintStep,
  rebaseOxlintOverrideOnWorkspace,
} from "./lint.ts";

const yoRc = (pob: unknown): string => JSON.stringify({ pob });

const tsLibFiles = {
  "package.json": JSON.stringify({
    name: "lib",
    type: "module",
    pob: { bundler: "rollup-esbuild", typescript: true },
  }),
  ".yo-rc.json": yoRc({
    project: { type: "lib", packageManager: "pnpm", ci: true },
    lib: { testing: false },
  }),
};

const parse = (content: string | undefined): Record<string, unknown> =>
  JSON.parse(content ?? "{}") as Record<string, unknown>;

describe("lint", () => {
  test("standalone typescript lib", async () => {
    const plan = await runTestSteps(createTestContext({ files: tsLibFiles }), [
      lintStep,
    ]);
    const pkg = parse(plannedContent(plan, "package.json"));
    expect(pkg.scripts).toEqual({
      format: "oxfmt",
      "format:check": "oxfmt --check .",
      lint: "pnpm run format && pnpm run lint:oxlint && tsrs && pnpm run lint:eslint",
      "lint:eslint": "eslint --quiet .",
      "lint:oxlint": "oxlint --quiet",
    });
    expect(pkg.devDependencies).toEqual({
      "@pob/eslint-config": "18.0.0",
      eslint: "6.0.0",
    });
    expect(plannedContent(plan, "eslint.config.js")).toBe(
      `import pobConfig from "@pob/eslint-config";

export default [...pobConfig.configs.node];
`,
    );
    expect(parse(plannedContent(plan, ".oxlintrc.json"))).toEqual({
      extends: [
        "./node_modules/@pob/eslint-config/oxlint/base.json",
        "./node_modules/@pob/eslint-config/oxlint/module.json",
        "./node_modules/@pob/eslint-config/oxlint/node.json",
        "./node_modules/@pob/eslint-config/oxlint/typescript.json",
      ],
      ignorePatterns: [
        ".yarn",
        "**/dist/",
        "**/build/",
        "**/coverage/",
        "**/.next/",
        "**/.tamagui/",
        "**/.expo/",
        "**/.claude/worktrees/",
        "**/*.d.ts",
        "/dist",
      ],
    });
  });

  test("ignores the lintIgnore paths of pob.json in oxfmt and oxlint", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          "package.json": JSON.stringify({ name: "lib", type: "module" }),
          "pob.json": JSON.stringify({
            project: { type: "lib", packageManager: "pnpm", ci: true },
            lib: { testing: false },
            build: { bundler: "rollup-esbuild", typescript: true },
            lintIgnore: ["**/__fixtures__/**"],
          }),
        },
      }),
      [lintStep],
    );
    expect(plannedContent(plan, ".oxfmtrc.jsonc")).toContain(
      '"**/__fixtures__/**",',
    );
    expect(plannedContent(plan, ".oxfmtrc.jsonc")).toContain(
      '"**/.claude/worktrees/",',
    );
    expect(
      parse(plannedContent(plan, ".oxlintrc.json")).ignorePatterns,
    ).toContain("**/__fixtures__/**");
  });

  test("refuses lintIgnore when it is not an array of paths", async () => {
    await expect(
      runTestSteps(
        createTestContext({
          files: {
            "package.json": JSON.stringify({ name: "lib", type: "module" }),
            "pob.json": JSON.stringify({
              project: { type: "lib", packageManager: "pnpm", ci: true },
              lib: { testing: false },
              build: { bundler: "rollup-esbuild", typescript: true },
              lintIgnore: "**/__fixtures__/**",
            }),
          },
        }),
        [lintStep],
      ),
    ).rejects.toThrow("pob.json: lintIgnore must be an array of paths");
  });

  test("keeps an eslint.config.js edited by hand", async () => {
    const files = {
      ...tsLibFiles,
      "package.json": JSON.stringify({
        name: "lib",
        type: "module",
        dependencies: { react: "19.0.0" },
        pob: { bundler: "rollup-esbuild", typescript: true },
      }),
      "eslint.config.js": "export default [];\n",
    };
    const plan = await runTestSteps(createTestContext({ files }), [lintStep]);
    expect(plannedContent(plan, "eslint.config.js")).toBeUndefined();
    expect(plan.warnings).toEqual([]);
  });

  test.each([
    [
      "with toolsProject",
      `import pobConfig from "@pob/eslint-config";

export default [...pobConfig.configs.node, ...pobConfig.configs.toolsProject];
`,
    ],
    [
      "for react",
      `import pobConfig from "@pob/eslint-config";
import pobTypescriptConfigReact from "@pob/eslint-config-typescript-react";

export default [
  ...pobTypescriptConfigReact.configs.node,
  ...pobConfig.configs.toolsProject,
];
`,
    ],
  ])(
    "updates an eslint.config.js generated before @pob/eslint-config 70 %s",
    async (_, eslintConfig) => {
      const plan = await runTestSteps(
        createTestContext({
          files: { ...tsLibFiles, "eslint.config.js": eslintConfig },
        }),
        [lintStep],
      );
      expect(plannedContent(plan, "eslint.config.js"))
        .toBe(`import pobConfig from "@pob/eslint-config";

export default [...pobConfig.configs.node];
`);
    },
  );

  test.each([
    ["^60.0.0", ["codemods:oxlint-only"]],
    ["69.3.0", ["codemods:oxlint-only"]],
    ["70.0.0", []],
  ])(
    "plans the codemods for @pob/eslint-config %s",
    async (range, expected) => {
      const files = {
        ...tsLibFiles,
        "package.json": JSON.stringify({
          name: "lib",
          devDependencies: { "@pob/eslint-config": range },
          pob: { bundler: "rollup-esbuild", typescript: true },
        }),
      };
      const plan = await runTestSteps(createTestContext({ files }), [lintStep]);
      expect(plan.effects.map(({ id }) => id)).toEqual(expected);
    },
  );

  test("monorepo package: lints from the root", async () => {
    const plan = await runTestSteps(
      createTestContext({
        location: "packages/a",
        files: {
          "package.json": JSON.stringify({
            name: "a",
            pob: { bundler: "rollup-esbuild", typescript: true },
            devDependencies: { eslint: "1.0.0" },
          }),
          ".yo-rc.json": yoRc({ project: { type: "lib" }, lib: {} }),
          ".oxlintrc.json": "{}",
        },
        facts: {
          isRoot: false,
          inMonorepo: {
            rootDir: "/test",
            relative: "packages/a",
            rootPkg: {},
            rootConfig: {
              project: { type: "lib", packageManager: "yarn" },
              monorepo: { eslint: true, typescript: true },
            },
          },
        },
      }),
      [lintStep],
    );
    const pkg = parse(plannedContent(plan, "packages/a/package.json"));
    expect(pkg.scripts).toEqual({
      lint: "yarn run lint:oxlint && yarn run lint:eslint",
      "lint:eslint": "yarn '../..' run eslint --quiet 'packages/a'",
      "lint:oxlint": "yarn '../..' run oxlint --quiet 'packages/a'",
    });
    expect(pkg.devDependencies).toBeUndefined();
    expect(plan.files.map(({ path, op }) => `${op} ${path}`)).toEqual([
      "modify packages/a/package.json",
      "delete packages/a/.oxlintrc.json",
    ]);
  });

  test("monorepo root: react rules left to the react workspaces when only some use it", async () => {
    const workspace = (name: string, dependencies: Record<string, string>) => ({
      location: `packages/${name}`,
      pkg: { name, dependencies },
    });
    const run = (workspaces: ReturnType<typeof workspace>[]) =>
      runTestSteps(
        createTestContext({
          files: {
            "package.json": JSON.stringify({
              name: "root",
              private: true,
              type: "module",
              workspaces: ["packages/*"],
            }),
            ".yo-rc.json": yoRc({
              project: { type: "app", packageManager: "pnpm", ci: false },
              monorepo: { eslint: true, typescript: true },
            }),
          },
          facts: { isMonorepoRoot: true },
          otherWorkspaces: workspaces,
        }),
        [lintStep],
      );
    const reactExtends = async (workspaces: ReturnType<typeof workspace>[]) =>
      (
        parse(plannedContent(await run(workspaces), ".oxlintrc.json"))
          .extends as string[]
      ).filter((value) => value.includes("typescript-react"));

    expect(
      await reactExtends([
        workspace("webapp", { react: "19.0.0" }),
        workspace("daemon", {}),
      ]),
    ).toEqual([]);
    expect(
      await reactExtends([
        workspace("webapp", { react: "19.0.0" }),
        workspace("ui", { react: "19.0.0" }),
      ]),
    ).toEqual([
      "./node_modules/@pob/eslint-config-typescript-react/oxlint/react.json",
    ]);
  });

  test("monorepo react package among others: its own .oxlintrc.json extends the root one", async () => {
    const plan = await runTestSteps(
      createTestContext({
        location: "packages/webapp",
        files: {
          "package.json": JSON.stringify({
            name: "webapp",
            type: "module",
            dependencies: { react: "19.0.0", "react-native-web": "0.21.0" },
          }),
          ".yo-rc.json": yoRc({
            project: { type: "app" },
            app: { type: "expo" },
          }),
          ".oxlintrc.json": JSON.stringify({
            overrides: [{ files: ["**/*.tsx"], rules: { "no-alert": "off" } }],
          }),
        },
        facts: {
          isRoot: false,
          inMonorepo: {
            rootDir: "/test",
            relative: "packages/webapp",
            rootPkg: {},
            rootConfig: {
              project: { type: "app", packageManager: "pnpm" },
              monorepo: { eslint: true, typescript: true },
              lintIgnore: [
                "/packages/webapp/src/generated.ts",
                "/packages/daemon/plugin/",
                "/.demo/",
                "**/fixtures/",
              ],
            },
          },
        },
        siblingPackages: [
          {
            location: "packages/daemon",
            pkg: { name: "daemon" },
            initial: createMemoryFiles({}),
            context: undefined,
          },
        ],
      }),
      [lintStep],
    );
    expect(
      parse(plannedContent(plan, "packages/webapp/.oxlintrc.json")),
    ).toEqual({
      extends: [
        "../../.oxlintrc.json",
        "../../node_modules/@pob/eslint-config-typescript-react/oxlint/react.json",
        "../../node_modules/@pob/eslint-config-typescript-react/oxlint/react-native-web.json",
      ],
      overrides: [{ files: ["**/*.tsx"], rules: { "no-alert": "off" } }],
      settings: { "import-js": { platform: "react-native-web" } },
      ignorePatterns: [
        ".yarn",
        "**/dist/",
        "**/build/",
        "**/coverage/",
        "**/.next/",
        "**/.tamagui/",
        "**/.expo/",
        "**/.claude/worktrees/",
        "**/*.d.ts",
        "/src/generated.ts",
        "**/fixtures/",
      ],
    });
  });
  test("monorepo react package among others: its .oxlintrc.json ignores what the root one ignores", async () => {
    const plan = await runTestSteps(
      createTestContext({
        location: "packages/storybook",
        files: {
          "package.json": JSON.stringify({
            name: "storybook",
            type: "module",
            dependencies: { react: "19.0.0" },
            devDependencies: { "@storybook/react-native": "10.0.0" },
          }),
          ".yo-rc.json": yoRc({
            project: { type: "app" },
            app: { type: "expo", e2e: true },
          }),
        },
        facts: {
          isRoot: false,
          inMonorepo: {
            rootDir: "/test",
            relative: "packages/storybook",
            rootPkg: {
              devDependencies: { "@storybook/react-vite": "10.0.0" },
            },
            rootConfig: {
              project: { type: "app", packageManager: "pnpm" },
              monorepo: { eslint: true, typescript: true, e2eTesting: true },
            },
          },
        },
        siblingPackages: [
          {
            location: "packages/daemon",
            pkg: { name: "daemon" },
            initial: createMemoryFiles({}),
            context: undefined,
          },
        ],
      }),
      [lintStep],
    );
    expect(
      parse(plannedContent(plan, "packages/storybook/.oxlintrc.json"))
        .ignorePatterns,
    ).toEqual([
      ".yarn",
      "**/dist/",
      "**/build/",
      "**/coverage/",
      "**/.next/",
      "**/.tamagui/",
      "**/.expo/",
      "**/.claude/worktrees/",
      "**/*.d.ts",
      "**/storybook-static/",
      "**/.rnstorybook/",
      "**/storybook.requires.ts",
      "/playwright-report/",
      "/test-results/",
    ]);
  });
  test("monorepo react package among others: the root overrides keep precedence over the react configs", async () => {
    const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), "pob-lint-"));
    const testsOverride = {
      files: ["**/*.test.{ts,tsx}"],
      rules: { "import/extensions": ["error", "always"] },
    };
    fs.writeFileSync(
      path.join(rootDir, ".oxlintrc.json"),
      JSON.stringify({
        overrides: [testsOverride],
        settings: { "import-js": { coreModules: ["electron"] } },
      }),
    );
    const workspaceOverride = {
      files: ["**/*.tsx"],
      rules: { "no-alert": "off" },
    };
    const plan = await runTestSteps(
      createTestContext({
        location: "packages/webapp",
        files: {
          "package.json": JSON.stringify({
            name: "webapp",
            type: "module",
            dependencies: { react: "19.0.0" },
          }),
          ".yo-rc.json": yoRc({
            project: { type: "app" },
            app: { type: "expo" },
          }),
          ".oxlintrc.json": JSON.stringify({
            overrides: [
              {
                files: ["**/*.test.{ts,tsx}"],
                rules: { "import/extensions": "off" },
              },
              workspaceOverride,
            ],
          }),
        },
        facts: {
          isRoot: false,
          inMonorepo: {
            rootDir,
            relative: "packages/webapp",
            rootPkg: {},
            rootConfig: {
              project: { type: "app", packageManager: "pnpm" },
              monorepo: { eslint: true, typescript: true },
            },
          },
        },
        siblingPackages: [
          {
            location: "packages/daemon",
            pkg: { name: "daemon" },
            initial: createMemoryFiles({}),
            context: undefined,
          },
        ],
      }),
      [lintStep],
    );
    fs.rmSync(rootDir, { recursive: true });
    expect(
      parse(plannedContent(plan, "packages/webapp/.oxlintrc.json")),
    ).toMatchObject({
      overrides: [testsOverride, workspaceOverride],
      // not inherited through extends
      settings: { "import-js": { coreModules: ["electron"] } },
    });
  });
});

describe("import-js settings", () => {
  const getSettings = async (
    dependencies: Record<string, string>,
    oxlintrc: Record<string, unknown>,
  ): Promise<unknown> => {
    const plan = await runTestSteps(
      createTestContext({
        files: {
          ...tsLibFiles,
          "package.json": JSON.stringify({
            name: "lib",
            type: "module",
            dependencies,
            pob: { bundler: "rollup-esbuild", typescript: true },
          }),
          ".oxlintrc.json": JSON.stringify(oxlintrc),
        },
      }),
      [lintStep],
    );
    return (
      parse(plannedContent(plan, ".oxlintrc.json")) as { settings?: unknown }
    ).settings;
  };
  const reactNativeConfig =
    "./node_modules/@pob/eslint-config-typescript-react/oxlint/react-native.json";

  test("sets the platform of the extended react-native config", async () => {
    expect(
      await getSettings({ react: "19.0.0" }, { extends: [reactNativeConfig] }),
    ).toEqual({ "import-js": { platform: "react-native" } });
    // react-native-web.json is extended last
    expect(
      await getSettings(
        { react: "19.0.0", "react-native-web": "0.21.0" },
        { extends: [reactNativeConfig] },
      ),
    ).toEqual({ "import-js": { platform: "react-native-web" } });
  });

  test("removes a stale platform, keeps the other settings", async () => {
    expect(
      await getSettings(
        { react: "19.0.0" },
        {
          settings: {
            react: { version: "19.0" },
            "import-js": {
              platform: "react-native-web",
              coreModules: ["electron"],
            },
          },
        },
      ),
    ).toEqual({
      react: { version: "19.0" },
      "import-js": { coreModules: ["electron"] },
    });
    expect(
      await getSettings(
        {},
        { settings: { "import-js": { platform: "react-native-web" } } },
      ),
    ).toBeUndefined();
  });
});

describe("rebaseOxlintOverrideOnWorkspace", () => {
  const rules = { "import/extensions": "off" };
  test("keeps the unanchored patterns", () => {
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["**/*.test.ts", "*.config.js"], rules },
        "packages/react-liwi",
      ),
    ).toEqual({ files: ["**/*.test.ts", "*.config.js"], rules });
  });
  test("strips the path of the workspace", () => {
    expect(
      rebaseOxlintOverrideOnWorkspace(
        {
          files: [
            "packages/react-liwi/src/**",
            "@todo-example/*/src/**",
            "packages/liwi-{mongo,store}/src/**",
          ],
          rules,
        },
        "packages/liwi-store",
      ),
    ).toEqual({ files: ["src/**"], rules });
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["@todo-example/*/src/**", "packages/react-liwi/src/**"] },
        "@todo-example/vite",
      ),
    ).toEqual({ files: ["src/**"] });
  });
  test("keeps the globstar matching the path of the workspace", () => {
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["packages/**/src/*.ts"] },
        "packages/react-liwi",
      ),
    ).toEqual({ files: ["**/src/*.ts"] });
  });
  test("drops the override with no files in the workspace", () => {
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["packages/react-liwi/src/**", "scripts/**"], rules },
        "@todo-example/vite",
      ),
    ).toBeUndefined();
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["packages/react-liwi"] },
        "packages/react-liwi",
      ),
    ).toBeUndefined();
  });
  test("rebases excludeFiles, dropped when none is in the workspace", () => {
    expect(
      rebaseOxlintOverrideOnWorkspace(
        {
          files: ["**/*.ts"],
          excludeFiles: [
            "**/*.d.ts",
            "packages/react-liwi/src/generated/**",
            "packages/liwi-store/**",
          ],
        },
        "packages/react-liwi",
      ),
    ).toEqual({
      files: ["**/*.ts"],
      excludeFiles: ["**/*.d.ts", "src/generated/**"],
    });
    expect(
      rebaseOxlintOverrideOnWorkspace(
        { files: ["**/*.ts"], excludeFiles: ["packages/liwi-store/**"] },
        "packages/react-liwi",
      ),
    ).toEqual({ files: ["**/*.ts"] });
  });
});

describe("getWorkspaceOxlintOverrides", () => {
  test("copies the root overrides rebased on the workspace, then its own", () => {
    const own = { files: ["**/*.tsx"], rules: { "no-alert": "off" } };
    expect(
      getWorkspaceOxlintOverrides(
        [
          { files: ["**/*.ts"], rules: { a: "error" } },
          { files: ["packages/react-liwi/src/**"], rules: { b: "off" } },
          { files: ["@todo-example/vite/src/**"], rules: { c: "off" } },
        ],
        [
          { files: ["**/*.ts"], rules: { a: "warn" } },
          { files: ["packages/react-liwi/src/**"], rules: { b: "warn" } },
          { files: ["src/**"], rules: { b: "error" } },
          own,
        ],
        "packages/react-liwi",
      ),
    ).toEqual([
      { files: ["**/*.ts"], rules: { a: "error" } },
      { files: ["src/**"], rules: { b: "off" } },
      own,
    ]);
  });
});
