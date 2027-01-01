import { describe, expect, it } from "vitest";
import jscodeshift from "jscodeshift";
import transform from "./oxlint-eslint-config.cjs";

/**
 * @param {string} source
 */
const run = (source) => {
  /** @type {string[]} */
  const reports = [];
  const output = transform(
    { path: "eslint.config.js", source },
    /** @type {any} */ ({
      jscodeshift,
      report: (message) => reports.push(message),
    }),
    {},
  );
  return { output: output ?? source, reports };
};

describe("oxlint-eslint-config", () => {
  it("removes configs left empty and renames deprecated ones", () => {
    const { output, reports } =
      run(`import pobConfig, { apply } from "@pob/eslint-config";

const { configs } = pobConfig;

export default [
  ...pobConfig.configs.nodeModule,
  ...pobConfig.configs.app,
  ...pobConfig.configs.toolsProject,
  ...pobTypescriptConfigReact.configs["react-native-web"],
  ...apply({
    files: ["packages/a/"],
    mode: "directory",
    configs: [...configs.allowUnsafe, ...configs.app],
  }),
  ...apply({
    files: ["packages/b/"],
    mode: "directory",
    configs: [...configs.allowUnsafe, { rules: { "custom/a": "off" } }],
  }),
  ...applyTs({ configs: configs.allowImplicitReturnType }),
];
`);
    expect(output).toBe(`import pobConfig, { apply } from "@pob/eslint-config";

const { configs } = pobConfig;

export default [...pobConfig.configs.node, ...apply({
  files: ["packages/b/"],
  mode: "directory",
  configs: [{ rules: { "custom/a": "off" } }],
})];
`);
    expect(reports).toEqual([]);
  });

  it("removes rule entries of rules moved to oxlint", () => {
    const { output, reports } = run(`export default [
  {
    rules: {
      complexity: "off",
      "@typescript-eslint/no-explicit-any": "off",
      "react/display-name": "off",
      "custom/a": "off",
    },
  },
];
`);
    expect(output).toBe(`export default [
  {
    rules: {
      "custom/a": "off",
    },
  },
];
`);
    expect(reports).toEqual([
      'eslint.config.js:4: "complexity" is checked by oxlint: configure "complexity" in .oxlintrc.json instead.',
      'eslint.config.js:5: "@typescript-eslint/no-explicit-any" is checked by oxlint: configure "typescript/no-explicit-any" in .oxlintrc.json instead.',
      'eslint.config.js:6: "react/display-name" was removed.',
    ]);
  });

  it("removes import-x settings and rules", () => {
    const { output, reports } = run(`export default [
  ...pobConfig.configs.node,
  { settings: { "import-x/core-modules": ["electron"] } },
  {
    files: ["a.js"],
    settings: { "import-x/extensions": [".js"], custom: true },
    rules: { "import-x/order": "off" },
  },
];
`);
    expect(output.replaceAll(/\s+/g, "")).toBe(
      'export default [...pobConfig.configs.node, { files: ["a.js"], settings: { custom: true, }, }];'.replaceAll(
        /\s+/g,
        "",
      ),
    );
    expect(reports.toSorted()).toEqual([
      'eslint.config.js:3: "import-x/core-modules" was removed: use settings["import-js"].coreModules in .oxlintrc.json instead (vitest is already one in tests and scripts).',
      'eslint.config.js:6: "import-x/extensions" was removed: @pob/eslint-config sets it for oxlint.',
      'eslint.config.js:7: "import-x/order" is checked by oxlint: configure "import-js/order" in .oxlintrc.json instead.',
    ]);
  });

  it("reports usages it cannot update", () => {
    const { reports } = run("const app = pobConfig.configs.app;\n");
    expect(reports).toEqual([
      'eslint.config.js:1: "configs.app" was removed, update this usage by hand.',
    ]);
  });
});

describe("oxlint-eslint-config cleanup", () => {
  it("removes configs left without rules", () => {
    const { output } = run(`export default [
  ...apply({
    files: ["packages/pob/"],
    mode: "directory",
    configs: [{ rules: { complexity: "off" } }],
  }),
  { files: ["a.js"], rules: { "no-console": "off" } },
  { files: ["b.js"], rules: { "custom/a": "off", "no-console": "off" } },
];
`);
    // recast keeps the original formatting of the remaining nodes
    expect(output.replaceAll(/\s+/g, "")).toBe(
      'export default [{ files: ["b.js"], rules: { "custom/a": "off", } }];'.replaceAll(
        /\s+/g,
        "",
      ),
    );
  });
});
