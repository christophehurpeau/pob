import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PnpmPackageManager } from "./PnpmPackageManager.ts";

const touch = (name: string): string =>
  `node -e "require('node:fs').writeFileSync('${name}', '')"`;

describe("PnpmPackageManager.runScript", () => {
  let cwd: string;

  beforeAll(async () => {
    cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pob-version-pnpm-"));
    await fs.writeFile(
      path.join(cwd, "package.json"),
      JSON.stringify({
        name: "fixture",
        version: "1.0.0",
        scripts: {
          preversion: touch("preversion-ran"),
          version: touch("version-ran"),
        },
      }),
    );
  });

  afterAll(async () => {
    await fs.rm(cwd, { recursive: true, force: true });
  });

  it("runs the script without its pre script", async () => {
    await PnpmPackageManager.runScript({ cwd, pkg: {} }, "version");

    const files = await fs.readdir(cwd);
    expect(files).toContain("version-ran");
    expect(files).not.toContain("preversion-ran");
  });
});
