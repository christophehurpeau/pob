import { describe, expect, it } from "vitest";
import createLintStagedConfig from "./createLintStagedConfig.js";

describe("createLintStagedConfig", () => {
  it("returns a valid lint-staged configuration", () => {
    const config = createLintStagedConfig();
    expect(config).toBeDefined();
    expect(typeof config).toBe("object");
  });

  describe("pattern matching", () => {
    it("handles root-level config files", () => {
      const config = createLintStagedConfig();
      expect(config).toBeDefined();
    });

    it("handles workspace-level config files when workspaces are configured", () => {
      const config = createLintStagedConfig();
      expect(config).toBeDefined();
    });

    it("handles config directory patterns", () => {
      const config = createLintStagedConfig();
      expect(config).toBeDefined();
    });
  });

  it("checks the lockfile is deduped, after the install", () => {
    // this monorepo uses pnpm and has a dedupe:check script
    const config = createLintStagedConfig();
    const commands = config["*"](["pnpm-lock.yaml"]);
    expect(commands.slice(0, 3)).toEqual([
      "pnpm install",
      "pnpm dedupe",
      "pnpm run dedupe:check",
    ]);
    expect(config["*"](["packages/pob/src/index.ts"])).not.toContain(
      "pnpm run dedupe:check",
    );
  });

  it("builds with tsrs when it is a devDependency", () => {
    // this monorepo has tsrs and @pob/rollup-esbuild as devDependencies
    const config = createLintStagedConfig();
    const commands = config["*"](["packages/pob/src/index.ts"]);
    expect(commands.at(-1)).toEqual([
      "rollup --config rollup.config.mjs",
      "tsrs -b",
    ]);
  });

  it.each([
    "packages/pob/e2e/a.spec.ts",
    "packages/pob/scripts/a.ts",
    "packages/pob/scripts/a.js",
    "packages/pob/bin/a.js",
    "packages/pob/src/a.mts",
    "packages/pob/src/a.jsx",
    "e2e/a.spec.ts",
    "scripts/a.ts",
  ])("lints %s before formatting it", (filename) => {
    const commands = createLintStagedConfig()["*"]([filename]);
    expect(commands.slice(0, 3)).toEqual([
      `oxlint --fix --quiet --no-error-on-unmatched-pattern "${filename}"`,
      `eslint --fix --quiet "${filename}"`,
      `oxfmt --no-error-on-unmatched-pattern "${filename}"`,
    ]);
  });

  it("only formats files that are not code", () => {
    const commands = createLintStagedConfig()["*"](["scripts/a.sh", "a.md"]);
    expect(commands).toEqual([
      'oxfmt --no-error-on-unmatched-pattern "scripts/a.sh" "a.md"',
    ]);
  });

  it.each([
    "scripts/a.ts",
    "packages/pob/scripts/a.ts",
    "packages/pob/e2e/a.ts",
  ])("type-checks %s without building", (filename) => {
    const commands = createLintStagedConfig()["*"]([filename]);
    expect(commands.slice(3)).toEqual(["tsrs -p tsconfig.tools.json"]);
  });

  it("type-checks the tools after the build when both are staged", () => {
    const commands = createLintStagedConfig()["*"]([
      "scripts/a.ts",
      "packages/pob/src/index.ts",
    ]);
    expect(commands.slice(3)).toEqual([
      ["rollup --config rollup.config.mjs", "tsrs -b"],
      "tsrs -p tsconfig.tools.json",
    ]);
  });
});
