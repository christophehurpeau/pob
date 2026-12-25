import checkPackageDependenciesConfigs from "./languages/check-package-dependencies.js";
import jsonConfigs from "./languages/json.js";

// every other rule of JS and TS files is checked by oxlint, see oxlint/*.json
/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    name: "@pob/eslint-config/base/linterOptions",
    linterOptions: {
      // todo noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  {
    name: "@pob/eslint-config/base/ignores",
    ignores: [
      ".yarn",
      "**/dist/",
      "**/build/",
      "**/coverage/",
      "**/.next/",
      "**/.tamagui/",
      "**/.expo/",
      // copies of the repository made by Claude Code
      "**/.claude/worktrees/",
      "**/*.d.ts",
    ],
  },
  ...jsonConfigs,
  ...checkPackageDependenciesConfigs,
];
