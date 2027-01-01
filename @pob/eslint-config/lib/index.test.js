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
 * Rules eslint enables for `filePath`.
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

describe.each(["node", "baseModule"])("configs.%s", (configName) => {
  const configs = pobConfig.configs[configName];

  // eslint lints these files by default, without config
  it.each(["src/file.js", "src/file.cjs", "scripts/file.mjs"])(
    "enables no rule in %s",
    async (filePath) => {
      expect(await getEnabledRules(configs, filePath)).toEqual([]);
    },
  );

  it.each(["src/file.ts", "src/file.tsx"])(
    "does not lint %s",
    async (filePath) => {
      await expect(calculateConfig(configs, filePath)).rejects.toThrow(
        "No config applies",
      );
    },
  );

  it.each(["package.json", "src/file.json", "tsconfig.json"])(
    "lints %s",
    async (filePath) => {
      expect(await getEnabledRules(configs, filePath)).not.toEqual([]);
    },
  );
});

describe("base ignores", () => {
  it.each([".claude/worktrees/a/package.json", ".claude/worktrees/a/src/a.ts"])(
    "ignores %s",
    async (filePath) => {
      await expect(
        calculateConfig(pobConfig.configs.node, filePath),
      ).rejects.toThrow("No config applies");
    },
  );
});

describe("configs.vscodeExtension", () => {
  const { configs } = pobConfig;
  const vscodeExtensionConfigs = [...configs.node, ...configs.vscodeExtension];

  it.each(["out/integration/data.json", ".vscode-test/package.json"])(
    "ignores %s",
    async (filePath) => {
      await expect(
        calculateConfig(vscodeExtensionConfigs, filePath),
      ).rejects.toThrow("No config applies");
    },
  );
});
