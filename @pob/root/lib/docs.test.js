import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  checkSamples,
  extractSamples,
  findUndocumentedExports,
  parseFrontmatter,
  readDocuments,
  readPackages,
} from "./docs.js";

const binPath = fileURLToPath(new URL("../bin/pob-docs.js", import.meta.url));
const tsrsPath = fileURLToPath(
  new URL("../../../node_modules/.bin/tsrs", import.meta.url),
);

/** @type {string} */
let root;

/** @param {Record<string, string>} files */
const writeFiles = (files) => {
  for (const [file, content] of Object.entries(files)) {
    const filePath = path.join(root, file);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content);
  }
};

/** @param {string[]} args */
const runBin = (...args) =>
  spawnSync(process.execPath, [binPath, ...args], {
    cwd: root,
    encoding: "utf8",
  });

/** @param {string[]} args */
const git = (...args) =>
  execFileSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "commit.gpgSign=false",
      "-c",
      "tag.gpgSign=false",
      ...args,
    ],
    { cwd: root, encoding: "utf8" },
  );

/**
 * @param {string} body
 * @param {string} [sources]
 */
const page = (body, sources = "\n  - src/index.ts") =>
  `---\ntitle: Page\ndescription: A page.\nsources:${sources}\n---\n\n${body}\n`;

const libFiles = {
  "package.json": JSON.stringify({
    name: "lib",
    exports: {
      "./package.json": "./package.json",
      ".": {
        types: "./dist/definitions/index.d.ts",
        node: { import: "./dist/index-node.mjs" },
      },
    },
  }),
  "src/index.ts": `export const add = (a: number, b: number): number => a + b;
/** @deprecated use add */
export function sum() {}
export { sub, hidden } from "./sub.ts";
export type { Options as SubOptions } from "./sub.ts";
export * from "./star.ts";
`,
  "src/sub.ts": `export const sub = 1;
/**
 * Not for users.
 *
 * @internal
 */
export const hidden = 1;
export interface Options {}
`,
  "src/star.ts": "export class Star {}\n",
  "node_modules/.bin/tsrs": `#!/bin/sh\nexec "${tsrsPath}" "$@"\n`,
};

beforeEach(() => {
  root = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "pob-docs-test-")),
  );
  writeFiles(libFiles);
  fs.chmodSync(path.join(root, "node_modules/.bin/tsrs"), 0o755);
});

afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true });
});

describe("parseFrontmatter", () => {
  it("reads scalars, block scalars and lists", () => {
    const frontmatter = parseFrontmatter(
      '---\ntitle: "A: title"\ndescription: >\n  On two\n  lines\nsources: # files\n  - a.ts # why\n  - "b.ts"\nempty: []\n---\n# Page',
    );
    expect(Object.fromEntries(frontmatter?.scalars ?? [])).toEqual({
      title: "A: title",
      description: "On two lines",
    });
    expect(Object.fromEntries(frontmatter?.lists ?? [])).toEqual({
      sources: ["a.ts", "b.ts"],
      empty: [],
    });
  });

  it("returns undefined without frontmatter", () => {
    expect(parseFrontmatter("# Page\n\n---\n")).toBeUndefined();
  });
});

describe("readDocuments", () => {
  const readProblems = () =>
    Object.fromEntries(
      readDocuments(root, readPackages(root)).map(({ file, problems }) => [
        file,
        problems,
      ]),
    );

  it("reports invalid pages", () => {
    writeFiles({
      "website/index.md": page("# Home", " []"),
      "website/guide/none.md": "# No frontmatter\n",
      "website/guide/moved.md": page("# Moved", "\n  - src/moved.ts"),
    });
    expect(readProblems()).toEqual({
      "website/guide/moved.md": ["source does not exist: src/moved.ts"],
      "website/guide/none.md": [
        'no "sources" in the frontmatter: list the files it documents',
        'no "title" in the frontmatter',
        'no "description" in the frontmatter',
      ],
      "website/index.md": [],
    });
  });

  it("reports invalid skills, in the workspaces too", () => {
    writeFiles({
      "package.json": JSON.stringify({
        name: "monorepo",
        private: true,
        workspaces: ["packages/*"],
      }),
      "packages/a/package.json": JSON.stringify({ name: "a" }),
      "packages/a/skills/a/SKILL.md": `---\nname: b\ndescription: ${"x".repeat(1025)}\nsources:\n  - src/index.ts\n---\n${"line\n".repeat(500)}`,
      "skills/root/SKILL.md":
        "---\nname: root\ndescription: Root.\nsources:\n  - src/index.ts\n---\n",
      "skills/root/references/more.md": "# More\n",
    });
    expect(readProblems()).toEqual({
      "packages/a/skills/a/SKILL.md": [
        'name must be "a", the directory name',
        "description is 1025 characters (max 1024)",
        "506 lines (max 500): split into references/",
      ],
      "skills/root/SKILL.md": [],
    });
  });
});

describe("findUndocumentedExports", () => {
  const findNames = () => {
    const packages = readPackages(root);
    return findUndocumentedExports(
      root,
      packages,
      readDocuments(root, packages),
    ).map(({ specifier, name }) => `${specifier} ${name}`);
  };

  it("lists the public exports the site does not name", () => {
    writeFiles({
      "website/index.md": page("`add` and `SubOptions`, not subs"),
    });
    expect(findNames()).toEqual(["lib sub", "lib Star"]);
  });

  it("requires nothing without a site or from deprecated and private packages", () => {
    expect(findNames()).toEqual([]);
    writeFiles({ "website/index.md": page("") });
    for (const pkg of [
      { private: true },
      { description: "Deprecated: use other" },
    ]) {
      writeFiles({
        "package.json": JSON.stringify({
          ...JSON.parse(libFiles["package.json"]),
          ...pkg,
        }),
      });
      expect(findNames()).toEqual([]);
    }
  });
});

describe("samples", () => {
  it("extracts the TypeScript blocks not marked no-check", () => {
    expect(
      extractSamples(
        "a.md",
        "```ts\na;\n```\n\n- item\n\n  ```tsx title=x\n  b;\n    c;\n  ```\n\n```js\nd;\n```\n\n```ts no-check\ne;\n```\n\n````md\n```ts\nf;\n```\n````\n",
      ),
    ).toEqual([
      { file: "a.md", line: 2, extension: "ts", code: "a;" },
      { file: "a.md", line: 8, extension: "tsx", code: "b;\n  c;" },
    ]);
  });

  it("type-checks against the sources and reports the line in the document", () => {
    writeFiles({
      "website/index.md": page(
        '```ts\nimport { add } from "lib";\n\nadd(1, 2);\nadd("1", 2);\n```',
      ),
      "skills/lib/SKILL.md":
        "---\nname: lib\ndescription: Lib.\nsources: []\n---\n",
      "skills/lib/references/a.md": '```ts\nimport { nope } from "lib";\n```\n',
    });
    const packages = readPackages(root);
    const { count, errors } = checkSamples(
      root,
      packages,
      readDocuments(root, packages),
    );
    expect(count).toBe(2);
    expect(errors).toHaveLength(2);
    expect(errors.toSorted()).toEqual([
      expect.stringMatching(/^skills\/lib\/references\/a\.md:2:10 .*'nope'/),
      expect.stringMatching(/^website\/index\.md:12:5 .*TS2345/),
    ]);
  });
});

describe("pob-docs", () => {
  it("check: exits 1 with every problem, 0 when valid", () => {
    writeFiles({ "website/index.md": page("`add`, `sub`, `Star`") });
    const invalid = runBin("check");
    expect(invalid.stderr).toBe(
      "SubOptions, exported by lib, is not on the site: document it, or tag it @internal or @deprecated\n",
    );
    expect(invalid.status).toBe(1);

    writeFiles({
      "website/index.md": page(
        '`sub`, `Star`, `SubOptions`\n\n```ts\nimport { add } from "lib";\n\nadd(1, 2);\n```',
      ),
    });
    const valid = runBin("check");
    expect(valid.stderr).toBe("");
    expect(valid.stdout).toBe("1 documents and 1 code samples are valid\n");
    expect(valid.status).toBe(0);
  });

  it("status: lists the documents whose sources changed since the base", () => {
    writeFiles({
      ".gitignore": "node_modules\n",
      "website/a.md": page("# A"),
      "website/b.md": page("# B", "\n  - src/index.ts\n  - src/sub.ts"),
      "website/c.md": page("# C", "\n  - src/star.ts"),
    });
    git("init", "-q");
    git("add", ".");
    git("commit", "-qm", "first");
    git("tag", "-m", "v1.0.0", "v1.0.0");
    expect(runBin("status").stdout).toBe(
      "No documented source changed since v1.0.0\n",
    );
    fs.appendFileSync(path.join(root, "src/index.ts"), "// changed\n");
    git("commit", "-qam", "second");
    fs.appendFileSync(path.join(root, "website/a.md"), "changed\n");
    expect(runBin("status").stdout).toBe(
      `Sources changed since v1.0.0:

website/a.md (changed too)
  src/index.ts

website/b.md (NOT changed)
  src/index.ts
`,
    );
    expect(runBin("status", "--base", "HEAD").stdout).toBe(
      "No documented source changed since HEAD\n",
    );
  });

  it("fails without a command", () => {
    expect(runBin().status).toBe(1);
  });
});
