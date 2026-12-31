import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  lintWithOxlint,
  oxlintConfigsDir,
  reactOxlintConfigsDir,
} from "./test-utils/oxlint.js";

const baseConfigPath = path.join(oxlintConfigsDir, "base.json");
const moduleConfigPath = path.join(oxlintConfigsDir, "module.json");
const nodeConfigPath = path.join(oxlintConfigsDir, "node.json");
const typescriptConfigPath = path.join(oxlintConfigsDir, "typescript.json");
const commonjsConfigPath = path.join(oxlintConfigsDir, "commonjs.json");
/**
 * Lints `source` in a project whose .oxlintrc.json extends base.json, like the
 * one written by pob.
 */
const lint = async (cwd, source, fileName = "file.js") => {
  await writeFile(path.join(cwd, fileName), source);
  return lintWithOxlint(cwd);
};

const summarize = (diagnostics) =>
  diagnostics.map(({ code, message, labels }) => ({
    line: labels[0].span.line,
    rule: code ?? message,
  }));

/**
 * @param {Record<string, unknown>} config
 * @param {string[]} extendsPaths
 */
const useProject = (config, extendsPaths = [baseConfigPath]) => {
  const project = { cwd: "" };

  beforeAll(async () => {
    project.cwd = await mkdtemp(path.join(tmpdir(), "pob-oxlint-"));
    await writeFile(
      path.join(project.cwd, ".oxlintrc.json"),
      JSON.stringify({ ...config, extends: extendsPaths }),
    );
    await writeFile(
      path.join(project.cwd, "tsconfig.json"),
      JSON.stringify({ compilerOptions: { strict: true } }),
    );
  });

  afterAll(async () => {
    if (project.cwd) await rm(project.cwd, { recursive: true, force: true });
  });

  return project;
};

describe("oxlint/base.json", () => {
  const project = useProject({});

  it("reports the rule", async () => {
    expect(summarize(await lint(project.cwd, "debugger;\n"))).toEqual([
      { line: 1, rule: "eslint(no-debugger)" },
    ]);
  });

  // unicorn/number-literal-case wants uppercase digits, oxfmt writes lowercase
  it("accepts number literals as oxfmt writes them", async () => {
    expect(
      await lint(project.cwd, "export const a = [0xd8_00, 1e3, 0b11];\n"),
    ).toEqual([]);
  });

  it("respects oxlint-disable directives", async () => {
    expect(
      await lint(
        project.cwd,
        "// oxlint-disable-next-line no-debugger\ndebugger;\n",
      ),
    ).toEqual([]);
  });

  // directive options are documented as root-only, but are inherited through
  // extends: test-lint fixtures prove each oxlint rule fires, and projects
  // get their unused oxlint-disable directives reported
  it("ignores eslint-disable directives", async () => {
    expect(
      summarize(
        await lint(
          project.cwd,
          "// eslint-disable-next-line no-debugger\ndebugger;\n",
        ),
      ),
    ).toEqual([{ line: 2, rule: "eslint(no-debugger)" }]);
  });

  it("reports unused oxlint-disable directives", async () => {
    const diagnostics = await lint(
      project.cwd,
      "// oxlint-disable-next-line no-debugger\nexport const a = 1;\n",
    );
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0]).toMatchObject({
      severity: "error",
      message: expect.stringContaining("Unused oxlint-disable directive"),
      labels: [{ span: { line: 1 } }],
    });
  });

  // reported at offset 0, before any comment: no test-lint fixture can have a
  // directive for it
  it("reports a BOM", async () => {
    expect(
      summarize(await lint(project.cwd, "\uFEFFexport const a = 1;\n")),
    ).toEqual([{ line: 1, rule: "eslint(unicode-bom)" }]);
  });
});

describe("oxlint/module.json", () => {
  const project = useProject({}, [baseConfigPath, moduleConfigPath]);
  const commonjs = "exports.a = 1;\n";

  it("reports CommonJS in ES modules", async () => {
    expect(summarize(await lint(project.cwd, commonjs, "file.js"))).toEqual([
      { line: 1, rule: "import(no-commonjs)" },
    ]);
  });

  // like the eslint configs, which apply commonjs rules to .cjs files
  it("allows CommonJS in .cjs files", async () => {
    await rm(path.join(project.cwd, "file.js"));
    expect(
      await lint(project.cwd, `"use strict";\n\n${commonjs}`, "file.cjs"),
    ).toEqual([]);
  });
});

describe("oxlint/node.json", () => {
  const project = useProject({}, [baseConfigPath, nodeConfigPath]);
  const commonjs = '"use strict";\n';

  it("reports CommonJS in ES modules", async () => {
    expect(summarize(await lint(project.cwd, commonjs, "file.js"))).toEqual([
      { line: 1, rule: "unicorn(prefer-module)" },
    ]);
  });

  // like the eslint node configs, which apply CommonJS rules to .cjs files
  it("allows CommonJS in .cjs files", async () => {
    await rm(path.join(project.cwd, "file.js"));
    expect(await lint(project.cwd, commonjs, "file.cjs")).toEqual([]);
  });

  // plugins are merged through extends: node.json does not replace the import
  // plugin of base.json
  it("keeps the plugins of base.json", async () => {
    expect(
      summarize(
        await lint(
          project.cwd,
          '"use strict";\n\nexports = require(process.env.NAME);\n',
          "file.cjs",
        ),
      ),
    ).toEqual([
      { line: 3, rule: "node(no-exports-assign)" },
      { line: 3, rule: "import(no-dynamic-require)" },
    ]);
  });
});

// packages with "type": "commonjs": .js files are CommonJS
describe("oxlint/commonjs.json", () => {
  const project = useProject({}, [
    baseConfigPath,
    nodeConfigPath,
    commonjsConfigPath,
  ]);

  it("allows CommonJS in .js files", async () => {
    expect(
      await lint(
        project.cwd,
        '"use strict";\n\nmodule.exports = require("node:path");\n',
        "file.js",
      ),
    ).toEqual([]);
  });

  it("applies CommonJS rules to .js files", async () => {
    expect(
      summarize(
        await lint(
          project.cwd,
          // oxlint-disable-next-line no-template-curly-in-string -- code sample
          '"use strict";\n\nmodule.exports = `${__dirname}/a`;\n',
          "file.js",
        ),
      ),
    ).toEqual([{ line: 3, rule: "node(no-path-concat)" }]);
  });

  // oxlint parses .js files as ES modules, eslint-js/strict sees them as
  // CommonJS
  it("requires the global use strict directive in .js files", async () => {
    expect(
      summarize(await lint(project.cwd, "module.exports = 1;\n", "file.js")),
    ).toEqual([{ line: 1, rule: "eslint-js(strict)" }]);
  });
});

describe("oxlint/typescript.json", () => {
  const project = useProject({}, [baseConfigPath, typescriptConfigPath]);
  const floatingPromise = "Promise.resolve();\nexport {};\n";

  // documented as root-only, but inherited through extends
  it("enables type-aware linting", async () => {
    expect(
      summarize(await lint(project.cwd, floatingPromise, "file.ts")),
    ).toEqual([{ line: 1, rule: "typescript(no-floating-promises)" }]);
  });

  // the test files override replaces the options
  it.each(["file.ts", "file.test.ts"])(
    "reports promises ignored with void in %s",
    async (fileName) => {
      const diagnostics = await lint(
        project.cwd,
        "void Promise.resolve();\nexport {};\n",
        fileName,
      );
      await rm(path.join(project.cwd, fileName));
      expect(summarize(diagnostics)).toEqual([
        { line: 1, rule: "eslint(no-void)" },
        { line: 1, rule: "typescript(no-floating-promises)" },
      ]);
    },
  );

  // oxlint applies type-aware rules to the .js files of a TypeScript project
  it("scopes rules to TypeScript files", async () => {
    expect(await lint(project.cwd, floatingPromise, "file.js")).toEqual([]);
  });
});

// projects extend them after typescript.json, like the matching eslint configs
describe.each([
  {
    fileName: "",
    expected: [
      "error typescript(explicit-function-return-type)",
      "error typescript(explicit-module-boundary-types)",
      "error typescript(no-unsafe-member-access)",
      "error typescript(no-unsafe-return)",
    ],
  },
  {
    fileName: "app.json",
    expected: [
      "error typescript(no-unsafe-member-access)",
      "error typescript(no-unsafe-return)",
    ],
  },
  {
    fileName: "allow-implicit-return-type.json",
    expected: [
      "error typescript(no-unsafe-member-access)",
      "error typescript(no-unsafe-return)",
    ],
  },
  {
    fileName: "allow-unsafe.json",
    expected: [
      "error typescript(explicit-function-return-type)",
      "error typescript(explicit-module-boundary-types)",
    ],
  },
  {
    fileName: "allow-unsafe-as-warn.json",
    expected: [
      "error typescript(explicit-function-return-type)",
      "error typescript(explicit-module-boundary-types)",
      "warning typescript(no-unsafe-member-access)",
      "warning typescript(no-unsafe-return)",
    ],
  },
])("oxlint/typescript.json with $fileName", ({ fileName, expected }) => {
  const project = useProject({}, [
    baseConfigPath,
    typescriptConfigPath,
    ...(fileName ? [path.join(oxlintConfigsDir, fileName)] : []),
  ]);

  it("overrides the rules", async () => {
    const diagnostics = await lint(
      project.cwd,
      "export function f(value: any) {\n  return value.a;\n}\n",
      "file.ts",
    );
    expect(
      [
        ...new Set(
          diagnostics
            .filter(({ code }) => /\((?:explicit-|no-unsafe-)/.test(code ?? ""))
            .map(({ code, severity }) => `${severity} ${code}`),
        ),
      ].toSorted(),
    ).toEqual(expected);
  });
});

// the messaging api of a webview takes a message only, not a target origin
describe.each([
  { fileNames: [], expected: ["unicorn(require-post-message-target-origin)"] },
  { fileNames: ["vscode-extension.json"], expected: [] },
])("oxlint/$fileNames for a VS Code extension", ({ fileNames, expected }) => {
  const project = useProject({}, [
    baseConfigPath,
    ...fileNames.map((fileName) => path.join(oxlintConfigsDir, fileName)),
  ]);

  it("lints a message posted to a webview", async () => {
    const diagnostics = await lint(
      project.cwd,
      "export const notify = (webview) => webview.postMessage({});\n",
    );
    expect(diagnostics.map(({ code }) => code)).toEqual(expected);
  });
});

// React projects extend them after node.json: their import/extensions options
// win, and their plugins do not replace the import plugin of base.json
describe.each([
  { fileNames: [], expected: [2] },
  { fileNames: ["react.json"], expected: [1] },
  { fileNames: ["react.json", "react-native-web.json"], expected: [1, 3] },
])(
  "@pob/eslint-config-typescript-react/oxlint/$fileNames",
  ({ fileNames, expected }) => {
    const project = useProject({}, [
      baseConfigPath,
      moduleConfigPath,
      nodeConfigPath,
      ...fileNames.map((fileName) =>
        path.join(reactOxlintConfigsDir, fileName),
      ),
    ]);

    it("overrides import/extensions options", async () => {
      await writeFile(path.join(project.cwd, "t.ts"), "export const t = 1;\n");
      await writeFile(path.join(project.cwd, "m.mts"), "export const m = 1;\n");
      const diagnostics = await lint(
        project.cwd,
        'import { t } from "./t.ts";\nimport { t as t2 } from "./t";\nimport { m } from "./m.mts";\n\nexport const a = [t, t2, m];\n',
        "file.ts",
      );
      expect(
        summarize(diagnostics).filter(
          ({ rule }) => rule === "import(extensions)",
        ),
      ).toEqual(expected.map((line) => ({ line, rule: "import(extensions)" })));
    });
  },
);

// import-x rules run by the import-js JS plugin, with resolvers and settings
// computed from the path of the file
describe("import-js rules", () => {
  /**
   * @param {string} cwd
   * @param {Record<string, string>} files
   */
  const lintFiles = async (cwd, files) => {
    await Promise.all(
      Object.entries(files).map(async ([fileName, content]) => {
        const filePath = path.join(cwd, fileName);
        await mkdir(path.dirname(filePath), { recursive: true });
        await writeFile(filePath, content);
      }),
    );
    const diagnostics = await lintWithOxlint(cwd);
    return diagnostics
      .filter(({ code }) => code?.startsWith("import-js("))
      .map(
        ({ code, filename, labels }) =>
          `${filename}:${labels[0].span.line} ${code}`,
      )
      .toSorted();
  };

  /**
   * A package in node_modules, exported under a single condition.
   *
   * @param {string} name
   * @param {string} condition
   */
  const createPackage = (name, condition) => ({
    [`node_modules/${name}/package.json`]: JSON.stringify({
      name,
      version: "1.0.0",
      exports: { ".": { [condition]: "./index.js" } },
    }),
    [`node_modules/${name}/index.js`]: "export const a = 1;\n",
  });

  const packages = {
    ...createPackage("with-node", "node"),
    ...createPackage("with-require", "require"),
    ...createPackage("with-browser", "browser"),
    // not "with-react-native": react-native-web.json ignores "react-native"
    ...createPackage("with-native", "react-native"),
  };

  const importPackages = Object.keys(packages)
    .filter((fileName) => fileName.endsWith("package.json"))
    .map((fileName) => `import "${fileName.split("/")[1]}";\n`)
    .join("");
  const packageJson = JSON.stringify({
    type: "module",
    dependencies: {
      "with-browser": "1.0.0",
      "with-node": "1.0.0",
      "with-native": "1.0.0",
      "with-require": "1.0.0",
    },
  });

  describe("without settings", () => {
    const project = useProject({}, [
      baseConfigPath,
      moduleConfigPath,
      nodeConfigPath,
      typescriptConfigPath,
    ]);

    it("resolves with the conditions of the file type", async () => {
      expect(
        await lintFiles(project.cwd, {
          ...packages,
          "package.json": packageJson,
          "conditions.js": importPackages,
          "conditions.ts": importPackages,
          "conditions.cjs":
            '"use strict";\n\nrequire("with-node");\nrequire("with-require");\nrequire("with-browser");\n',
        }),
      ).toEqual([
        "conditions.cjs:5 import-js(no-unresolved)",
        "conditions.js:2 import-js(no-unresolved)",
        "conditions.js:3 import-js(no-unresolved)",
        "conditions.js:4 import-js(no-unresolved)",
        "conditions.ts:3 import-js(no-unresolved)",
        "conditions.ts:4 import-js(no-unresolved)",
      ]);
    });

    it("resolves vitest in tests and scripts, reports undeclared dependencies", async () => {
      await Promise.all(
        ["js", "ts", "cjs"].map((extension) =>
          rm(path.join(project.cwd, `conditions.${extension}`)),
        ),
      );
      const source = 'import "vitest";\nimport "with-node";\n';
      expect(
        await lintFiles(project.cwd, {
          "package.json": JSON.stringify({
            type: "module",
            dependencies: { other: "1.0.0" },
          }),
          "src/file.ts": source,
          "src/file.test.ts": source,
          "scripts/file.ts": source,
        }),
      ).toEqual([
        "scripts/file.ts:2 import-js(no-extraneous-dependencies)",
        "src/file.test.ts:2 import-js(no-extraneous-dependencies)",
        "src/file.ts:1 import-js(no-unresolved)",
        "src/file.ts:2 import-js(no-extraneous-dependencies)",
      ]);
    });
  });

  describe("with coreModules", () => {
    const project = useProject(
      { settings: { "import-js": { coreModules: ["vscode"] } } },
      [baseConfigPath],
    );

    it("resolves them, with vitest in tests", async () => {
      expect(
        await lintFiles(project.cwd, {
          "package.json": packageJson,
          "file.js": 'import "vscode";\nimport "vitest";\n',
          "file.test.js": 'import "vscode";\nimport "vitest";\n',
        }),
      ).toEqual(["file.js:2 import-js(no-unresolved)"]);
    });
  });

  describe.each([
    {
      platform: "react-native",
      expected: [
        "file.ts:3 import-js(no-unresolved)",
        "file.ts:6 import-js(no-unresolved)",
        "file.ts:7 import-js(no-unresolved)",
      ],
    },
    {
      platform: "react-native-web",
      // react-native is replaced by react-native-web
      expected: [
        "file.ts:4 import-js(no-unresolved)",
        "file.ts:5 import-js(no-unresolved)",
      ],
    },
  ])("with platform $platform", ({ platform, expected }) => {
    const project = useProject({ settings: { "import-js": { platform } } }, [
      baseConfigPath,
      moduleConfigPath,
      nodeConfigPath,
      typescriptConfigPath,
      path.join(reactOxlintConfigsDir, "react.json"),
      path.join(reactOxlintConfigsDir, `${platform}.json`),
    ]);

    it("resolves the files and conditions of the platform", async () => {
      expect(
        await lintFiles(project.cwd, {
          ...packages,
          "package.json": packageJson,
          "native.ios.ts": "export const a = 1;\n",
          "web.web.tsx": "export const a = 1;\n",
          "shared.tsx": "export const a = 1;\n",
          "file.ts":
            'import "./shared";\n// line 2\nimport "with-browser";\nimport "with-native";\nimport "./native";\nimport "./web";\nimport "react-native";\n',
        }).then((reports) =>
          reports.filter((report) => report.includes("no-unresolved")),
        ),
      ).toEqual(expected);
    });
  });
});
