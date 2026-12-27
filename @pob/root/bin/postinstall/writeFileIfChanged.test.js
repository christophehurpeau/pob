import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { writeFileIfChanged } from "./writeFileIfChanged.js";

const oldDate = new Date("2020-01-01T00:00:00Z");

describe("writeFileIfChanged", () => {
  let directory;
  let file;

  beforeEach(() => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), "pob-root-"));
    file = path.join(directory, "file.json");
  });

  afterEach(() => {
    fs.rmSync(directory, { recursive: true });
  });

  it("creates a missing file with its options", () => {
    writeFileIfChanged(file, "é\n", { mode: 0o755 });

    expect(fs.readFileSync(file, "utf8")).toBe("é\n");
    expect(fs.statSync(file).mode % 0o1000).toBe(0o755);
  });

  it("leaves a file with the same content untouched", () => {
    fs.writeFileSync(file, "é\n");
    fs.utimesSync(file, oldDate, oldDate);

    writeFileIfChanged(file, "é\n");

    expect(fs.statSync(file).mtime).toEqual(oldDate);
  });

  it("writes a file whose content changes", () => {
    fs.writeFileSync(file, "before\n");

    writeFileIfChanged(file, "after\n");

    expect(fs.readFileSync(file, "utf8")).toBe("after\n");
  });
});
