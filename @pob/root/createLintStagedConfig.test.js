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
});
