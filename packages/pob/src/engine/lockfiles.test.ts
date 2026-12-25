import { describe, expect, test } from "vitest";
import { createMemoryFiles } from "./files.ts";
import { assertSingleLockfile, findLockfiles } from "./lockfiles.ts";

describe("assertSingleLockfile", () => {
  test("throws with the names of the lockfiles found", () => {
    const initial = createMemoryFiles({
      "package.json": "{}",
      "bun.lock": "",
      "pnpm-lock.yaml": "",
    });
    expect(() => {
      assertSingleLockfile(initial, "/repo");
    }).toThrow(
      "Several package manager lockfiles in /repo: bun.lock, pnpm-lock.yaml. Delete the ones of the package managers this repository does not use, then run pob again.",
    );
  });

  test("accepts a single lockfile", () => {
    const initial = createMemoryFiles({ "package.json": "{}", "bun.lock": "" });
    expect(() => {
      assertSingleLockfile(initial, "/repo");
    }).not.toThrow();
  });

  test("accepts no lockfile: a new project", () => {
    const initial = createMemoryFiles({ "package.json": "{}" });
    expect(() => {
      assertSingleLockfile(initial, "/repo");
    }).not.toThrow();
  });

  test("ignores the lockfiles of subdirectories", () => {
    const initial = createMemoryFiles({
      "yarn.lock": "",
      "packages/a/package-lock.json": "",
    });
    expect(findLockfiles(initial)).toEqual(["yarn.lock"]);
  });
});
