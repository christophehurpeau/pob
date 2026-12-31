import baseConfigs from "./_base.js";
import { apply } from "./utils/apply.js";

// eslint only checks JSON files. Every rule of JS and TS files is in
// oxlint/*.json, extended by the project's .oxlintrc.json.

export { apply } from "./utils/apply.js";

export const tsExtensions = "{ts,cts,mts,tsx}";

export const applyTs = (options) =>
  apply({
    extensions: tsExtensions,
    ...options,
  });

/** @type {import("eslint").Linter.Config[]} */
const vscodeExtensionConfigs = [
  {
    // bundled integration tests, and the VS Code vscode-test downloads
    name: "@pob/eslint-config/vscode-extension/ignores",
    ignores: ["out/", ".vscode-test/"],
  },
];

export default {
  configs: {
    // same config: the rules of node projects are in oxlint/node.json
    baseModule: baseConfigs,
    node: baseConfigs,

    vscodeExtension: vscodeExtensionConfigs,
  },
};
