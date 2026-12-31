import path from "node:path";
import { describe, expect, it } from "vitest";
import { getImportXSettings } from "./import.js";

const cwd = path.resolve("/tests/project");

/**
 * @param {string} fileName
 * @param {unknown} [importJsSettings]
 */
const getSettings = (fileName, importJsSettings) =>
  getImportXSettings(path.join(cwd, fileName), cwd, importJsSettings);

describe("getImportXSettings", () => {
  it.each([
    ["src/file.ts", []],
    ["src/contest.ts", []],
    ["src/file.test.ts", ["vitest"]],
    ["src/file.spec.js", ["vitest"]],
    ["src/tests/helpers.ts", ["vitest"]],
    ["src/git/test/fixture.ts", ["vitest"]],
    ["scripts/build.ts", ["vitest"]],
    ["packages/a/e2e/run.ts", ["vitest"]],
    ["scripts/build.js", []],
    ["vitest.config.ts", ["vitest"]],
    ["packages/a/vitest.config.ts", []],
  ])("resolves vitest as a core module in %s: %j", (fileName, expected) => {
    expect(getSettings(fileName)["import-x/core-modules"]).toEqual(expected);
  });

  it("adds coreModules", () => {
    const importJsSettings = { coreModules: ["vscode"] };
    expect(
      getSettings("src/a.ts", importJsSettings)["import-x/core-modules"],
    ).toEqual(["vscode"]);
    expect(
      getSettings("src/a.test.ts", importJsSettings)["import-x/core-modules"],
    ).toEqual(["vitest", "vscode"]);
  });

  // import-x hashes the settings object once, and creates native resolvers
  it("returns the same object for files with the same settings", () => {
    expect(getSettings("src/a.ts")).toBe(getSettings("src/b.tsx"));
    expect(getSettings("src/a.ts")).not.toBe(getSettings("src/a.js"));
    expect(getSettings("src/a.js")).not.toBe(getSettings("src/a.cjs"));
  });

  it("rejects invalid settings", () => {
    expect(() => getSettings("a.ts", { platform: "web" })).toThrow(
      'settings["import-js"].platform must be one of react-native, react-native-web, got "web"',
    );
    expect(() => getSettings("a.ts", { coreModules: "vscode" })).toThrow(
      'settings["import-js"].coreModules must be an array of module names',
    );
  });
});
