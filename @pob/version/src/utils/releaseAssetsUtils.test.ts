import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  formatReleaseAssetsPattern,
  resolveReleaseAssets,
} from "./releaseAssetsUtils.ts";

describe("formatReleaseAssetsPattern", () => {
  it("replaces every %v and %s", () => {
    expect(
      formatReleaseAssetsPattern(".release/%v/%s-%v.zip", {
        version: "1.2.0",
        tag: "v1.2.0",
      }),
    ).toBe(".release/1.2.0/v1.2.0-1.2.0.zip");
  });
});

describe("resolveReleaseAssets", () => {
  let cwd: string;

  beforeAll(async () => {
    cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pob-version-assets-"));
    await fs.mkdir(path.join(cwd, ".release/1.2.0/subdir"), {
      recursive: true,
    });
    await fs.writeFile(path.join(cwd, ".release/1.2.0/b.zip"), "");
    await fs.writeFile(path.join(cwd, ".release/1.2.0/a.vsix"), "");
  });

  afterAll(async () => {
    await fs.rm(cwd, { recursive: true, force: true });
  });

  it("returns the matched files as sorted absolute paths, without directories", async () => {
    expect(await resolveReleaseAssets(cwd, ".release/1.2.0/*")).toEqual([
      path.join(cwd, ".release/1.2.0/a.vsix"),
      path.join(cwd, ".release/1.2.0/b.zip"),
    ]);
  });

  it("returns an empty list when nothing matches", async () => {
    expect(await resolveReleaseAssets(cwd, ".release/9.9.9/*")).toEqual([]);
  });
});
