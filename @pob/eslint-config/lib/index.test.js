import path from "node:path";
import { describe, expect, it } from "vitest";
import { ESLint } from "eslint";
import pobConfig from "./index.js";

const rootDir = path.resolve(import.meta.dirname, "../../..");

/**
 * @param {import("eslint").Linter.Config[]} configs
 * @param {string} filePath
 */
const calculateConfig = async (configs, filePath) => {
  const config = await new ESLint({
    cwd: rootDir,
    overrideConfigFile: true,
    overrideConfig: configs,
  }).calculateConfigForFile(path.join(rootDir, filePath));
  if (!config) throw new Error(`No config applies to ${filePath}`);
  return config;
};

/**
 * Rules eslint enables for `filePath`: every other rule runs in oxlint, a rule
 * listed here must not be in oxlint/*.json.
 *
 * @param {import("eslint").Linter.Config[]} configs
 * @param {string} filePath
 */
const getEnabledRules = async (configs, filePath) => {
  const config = await calculateConfig(configs, filePath);
  return Object.entries(config.rules ?? {})
    .filter(([, [severity]]) => severity !== 0)
    .map(([ruleName]) => ruleName)
    .toSorted();
};

const importRules = [
  "import-x/export",
  "import-x/no-extraneous-dependencies",
  "import-x/no-import-module-exports",
  "import-x/no-relative-packages",
  "import-x/no-unresolved",
  "import-x/no-useless-path-segments",
  "import-x/order",
];

// tests run from the root of this repo, an ES module package
describe("configs.node", () => {
  const { configs } = pobConfig;

  it("runs from the root of the repo", () => {
    expect(process.cwd()).toBe(rootDir);
  });

  it.each([
    ["src/file.js", [...importRules, "n/hashbang", "no-undef", "unicode-bom"]],
    [
      "src/file.cjs",
      [...importRules, "n/hashbang", "no-undef", "strict", "unicode-bom"],
    ],
    ["src/file.ts", [...importRules, "n/hashbang", "unicode-bom"]],
    ["src/file.tsx", [...importRules, "n/hashbang", "unicode-bom"]],
    ["scripts/file.js", [...importRules, "no-undef", "unicode-bom"]],
  ])(
    "enables only the rules oxlint cannot check in %s",
    async (filePath, expected) => {
      expect(await getEnabledRules(configs.node, filePath)).toEqual(
        expected.toSorted(),
      );
    },
  );

  it("parses TypeScript files without the TypeScript program", async () => {
    const config = await calculateConfig(configs.node, "src/file.ts");
    expect(config.languageOptions.parser).toMatchObject({
      meta: { name: "typescript-eslint/parser" },
    });
    const parserOptions = /** @type {{ project?: unknown }} */ (
      config.languageOptions.parserOptions
    );
    expect(parserOptions.project).toBeUndefined();
  });

  it.each([
    ["src/file.test.ts", ["vitest"]],
    ["src/tests/helpers.ts", ["vitest"]],
    ["src/git/test/fixture.ts", ["vitest"]],
    ["src/file.ts", undefined],
  ])("resolves vitest as a core module in %s", async (filePath, expected) => {
    const config = await calculateConfig(configs.node, filePath);
    expect(config.settings?.["import-x/core-modules"]).toEqual(expected);
  });
});

describe("configs.vscodeExtension", () => {
  const { configs } = pobConfig;
  const vscodeExtensionConfigs = [
    ...configs.node,
    ...configs.vscodeExtension,
    ...configs.toolsProject,
  ];

  it.each([
    ["src/extension.ts", ["vscode"]],
    ["src/extension.test.ts", ["vitest", "vscode"]],
    ["scripts/build.ts", ["vitest"]],
  ])("resolves the core modules of %s", async (filePath, expected) => {
    const config = await calculateConfig(vscodeExtensionConfigs, filePath);
    expect(config.settings?.["import-x/core-modules"]).toEqual(expected);
  });

  it.each(["out/integration/extension.cjs", ".vscode-test/extension.js"])(
    "ignores %s",
    async (filePath) => {
      await expect(
        calculateConfig(vscodeExtensionConfigs, filePath),
      ).rejects.toThrow("No config applies");
    },
  );
});

describe("configs.baseModule", () => {
  const { configs } = pobConfig;

  it.each([
    ["src/file.js", [...importRules, "no-undef", "unicode-bom"]],
    ["src/file.cjs", [...importRules, "no-undef", "strict", "unicode-bom"]],
    ["src/file.ts", [...importRules, "unicode-bom"]],
    ["scripts/file.js", [...importRules, "no-undef", "unicode-bom"]],
  ])(
    "enables only the rules oxlint cannot check in %s",
    async (filePath, expected) => {
      expect(await getEnabledRules(configs.baseModule, filePath)).toEqual(
        expected.toSorted(),
      );
    },
  );
});
