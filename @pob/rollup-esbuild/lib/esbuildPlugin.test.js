import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { rollup } from "rollup";
import {
  createEsbuildPlugin,
  getFileCandidates,
  getIndexCandidates,
  getLoader,
} from "./esbuildPlugin.js";

const extensions = [".web.ts", ".ts", ".web.json", ".json"];

describe("getLoader", () => {
  it("uses the last extension of the file as loader", () => {
    expect(getLoader("/src/a.ts", extensions)).toBe("ts");
    expect(getLoader("/src/a.web.ts", extensions)).toBe("ts");
    expect(getLoader("/src/data.json", extensions)).toBe("json");
  });

  it("returns undefined for an extension the env does not build", () => {
    expect(getLoader("/src/a.tsx", extensions)).toBeUndefined();
    expect(getLoader("/src/a.js", extensions)).toBeUndefined();
  });
});

describe("getFileCandidates", () => {
  it("replaces a js or ts extension by each extension, in order", () => {
    const expected = [
      "/src/a.web.ts",
      "/src/a.ts",
      "/src/a.web.json",
      "/src/a.json",
    ];
    expect(getFileCandidates("/src/a.js", extensions)).toEqual(expected);
    expect(getFileCandidates("/src/a.tsx", extensions)).toEqual(expected);
    expect(getFileCandidates("/src/a", extensions)).toEqual(expected);
  });

  it("keeps other extensions", () => {
    expect(getFileCandidates("/src/a.mjs", [".ts"])).toEqual(["/src/a.mjs.ts"]);
  });
});

describe("getIndexCandidates", () => {
  it("lists the index file of each extension, in order", () => {
    expect(getIndexCandidates("/src/dir", [".web.ts", ".ts"])).toEqual([
      "/src/dir/index.web.ts",
      "/src/dir/index.ts",
    ]);
  });
});

describe("createEsbuildPlugin", () => {
  let cwd;

  beforeEach(() => {
    cwd = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "pob-esbuild-plugin-")),
    );
    fs.mkdirSync(path.join(cwd, "src/dir"), { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(cwd, { recursive: true, force: true });
  });

  const write = (file, content) => {
    fs.writeFileSync(path.join(cwd, file), content);
  };

  const bundle = async (target) => {
    const build = await rollup({
      input: path.join(cwd, "src/index.ts"),
      plugins: [
        createEsbuildPlugin({
          extensions,
          target,
          tsconfigPath: path.join(cwd, "tsconfig.json"),
        }),
      ],
    });
    const { output } = await build.generate({ format: "es" });
    return output[0].code;
  };

  it("resolves and compiles the sources of the env", async () => {
    write("tsconfig.json", "{}");
    write(
      "src/index.ts",
      [
        'import { platform } from "./platform.js";',
        'import { fromDir } from "./dir";',
        'import data from "./data.json";',
        'export const value: string = [platform, fromDir, data.key].join(" ");',
      ].join("\n"),
    );
    write("src/platform.ts", 'export const platform = "default";');
    write("src/platform.web.ts", 'export const platform = "web";');
    write("src/dir/index.ts", 'export const fromDir = "dir";');
    write("src/data.json", '{ "key": "json" }');

    const code = await bundle("esnext");

    expect(code).toContain('const platform = "web";');
    expect(code).toContain('const fromDir = "dir";');
    expect(code).toContain('var key = "json";');
    expect(code).not.toContain(": string");
  });

  it("compiles with the tsconfig of the env, extends resolved", async () => {
    write(
      "tsconfig.base.json",
      '{ "compilerOptions": { "useDefineForClassFields": false } }',
    );
    write("tsconfig.json", '{ "extends": "./tsconfig.base.json" }');
    write("src/index.ts", "export class A { field = 1; }");

    expect(await bundle("esnext")).toContain("this.field = 1;");
  });

  it("compiles for the given target", async () => {
    write("tsconfig.json", "{}");
    write("src/index.ts", "export const a = (b?: { c: 1 }) => b?.c;");

    expect(await bundle("esnext")).toContain("b?.c");
    expect(await bundle("es2019")).not.toContain("b?.c");
  });
});
