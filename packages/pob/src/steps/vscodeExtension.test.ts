import { describe, expect, test } from "vitest";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../engine/testing.ts";
import { gitignoreStep } from "./gitignore.ts";
import { lintStep } from "./lint.ts";
import { pnpmStep } from "./package-managers/pnpm.ts";
import { appVscodeExtensionStep } from "./project/app.ts";
import { npmStep } from "./project/npm.ts";
import { packageStep } from "./project/package.ts";
import { typescriptStep } from "./quality/typescript.ts";
import { releaseStep } from "./release/release.ts";

const githubExpression = (expression: string): string =>
  `\${{ ${expression} }}`;

const parse = (content: string | undefined): Record<string, unknown> =>
  JSON.parse(content ?? "{}") as Record<string, unknown>;

interface ExtensionFilesOptions {
  pkg?: Record<string, unknown>;
  build?: Record<string, unknown>;
  packageManager?: string;
  files?: Record<string, string>;
}

const extensionFiles = ({
  pkg = {},
  build = { typescript: true },
  packageManager = "pnpm",
  files = {},
}: ExtensionFilesOptions = {}): Record<string, string> => ({
  "package.json": JSON.stringify({
    name: "my-extension",
    version: "1.0.0",
    license: "MIT",
    author: "Test Author <test@example.com>",
    type: "module",
    publisher: "test",
    main: "./dist/extension.cjs",
    engines: { vscode: "^1.100.0" },
    ...pkg,
  }),
  "pob.json": JSON.stringify({
    project: { type: "app", packageManager, ci: true },
    app: { type: "vscode-extension" },
    build,
  }),
  ...files,
});

describe("vscode-extension app", () => {
  test("package and vscode:prepublish scripts, vsce and ovsx", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [appVscodeExtensionStep],
    );
    const pkg = parse(plannedContent(plan, "package.json"));
    expect(pkg.scripts).toEqual({
      package: "vsce package --no-dependencies",
      "vscode:prepublish": "pnpm run build",
    });
    expect(pkg.devDependencies).toEqual({
      "@vscode/vsce": "12.0.0",
      ovsx: "4.0.0",
    });
  });

  test("star activation is allowed, no build without typescript", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: extensionFiles({
          pkg: {
            activationEvents: ["*"],
            scripts: { "vscode:prepublish": "pnpm run build" },
          },
          build: {},
        }),
      }),
      [appVscodeExtensionStep],
    );
    expect(parse(plannedContent(plan, "package.json")).scripts).toEqual({
      package: "vsce package --no-dependencies --allow-star-activation",
    });
  });

  test("main does not need exports", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [packageStep],
    );
    expect(parse(plannedContent(plan, "package.json")).exports).toBeUndefined();
  });

  test("files: an allowlist kept as written, no ignore files", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: extensionFiles({
          pkg: { files: ["dist", "images/icon.png"] },
          files: { ".vscodeignore": "src/**\n", ".npmignore": "" },
        }),
      }),
      [npmStep],
    );
    expect(plan.files.map(({ path, op }) => `${op} ${path}`)).toEqual(
      expect.arrayContaining(["delete .npmignore", "delete .vscodeignore"]),
    );
    expect(parse(plannedContent(plan, "package.json")).files).toEqual([
      "dist",
      "images/icon.png",
    ]);
  });

  test("files: the build output by default", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [npmStep],
    );
    expect(parse(plannedContent(plan, "package.json")).files).toEqual(["dist"]);
  });

  test("files: the changelog and the license once they exist", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: extensionFiles({
          pkg: { files: ["themes", "LICENSE"] },
          files: { "CHANGELOG.md": "", LICENSE: "" },
        }),
      }),
      [npmStep],
    );
    expect(parse(plannedContent(plan, "package.json")).files).toEqual([
      "themes",
      "LICENSE",
      "CHANGELOG.md",
    ]);
  });

  test("ignores the build outputs, the test host and the packages", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [gitignoreStep, lintStep],
    );
    expect(plannedContent(plan, ".gitignore")).toContain(
      "yarn-error.log*\n\n/dist\n/out\n/.vscode-test/\n*.vsix\n\n# IDE",
    );
    expect(
      parse(plannedContent(plan, ".oxlintrc.json")).ignorePatterns,
    ).toEqual(
      expect.arrayContaining(["/dist", "/out", "/.vscode-test/", "*.vsix"]),
    );
  });

  test("oxlint extends its config and resolves the vscode module", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [lintStep],
    );
    const oxlintrc = parse(plannedContent(plan, ".oxlintrc.json"));
    expect(oxlintrc.settings).toEqual({
      "import-js": { coreModules: ["vscode"] },
    });
    expect(oxlintrc.extends).toEqual([
      "./node_modules/@pob/eslint-config/oxlint/base.json",
      "./node_modules/@pob/eslint-config/oxlint/module.json",
      "./node_modules/@pob/eslint-config/oxlint/node.json",
      "./node_modules/@pob/eslint-config/oxlint/vscode-extension.json",
      "./node_modules/@pob/eslint-config/oxlint/typescript.json",
    ]);
    expect(plannedContent(plan, "eslint.config.js")).toBe(
      `import pobConfig from "@pob/eslint-config";

export default [
  ...pobConfig.configs.node,
  ...pobConfig.configs.vscodeExtension,
];
`,
    );
  });

  test("tsconfig targets the node of VS Code", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [typescriptStep],
    );
    const tsconfig = plannedContent(plan, "tsconfig.json") ?? "";
    expect(tsconfig).toContain(
      '"@pob/root/tsconfigs/targets/esbuild-node-24.json"',
    );
    expect(tsconfig).toContain('"noEmit": true');
  });

  test("pnpm allows the build of vsce-sign", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: extensionFiles() }),
      [pnpmStep],
    );
    expect(plannedContent(plan, "pnpm-workspace.yaml")).toContain(
      'allowBuilds:\n  esbuild: true\n  "@vscode/vsce-sign": true\n',
    );
  });

  test("release workflow: version, then publish the tag to both registries", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: extensionFiles({ pkg: { activationEvents: ["*"] } }),
      }),
      [releaseStep],
    );
    const workflow = plannedContent(plan, ".github/workflows/release.yml");
    expect(workflow).toContain(
      "      - name: Install Dependencies\n        run: pnpm install --frozen-lockfile\n\n      - name: Build\n        run: pnpm run build\n\n      - name: New version (dry run)\n",
    );
    expect(workflow).toContain(
      `          pnpm exec pob-version --create-release=github ${githubExpression("inputs.force != 'none' && format('--force={0}', inputs.force) || ''")} -m 'chore: release %v [skip ci]'\n`,
    );
    expect(workflow).toContain(
      "  publish:\n    needs: version\n    if: needs.version.outputs.tag != ''\n    runs-on: ubuntu-latest\n    environment: marketplace\n",
    );
    expect(workflow).toContain(
      "      - name: Package\n        run: pnpm exec vsce package --no-dependencies --allow-star-activation --out extension.vsix\n",
    );
    expect(workflow).toContain(
      "        run: pnpm exec vsce publish --no-dependencies --skip-duplicate --packagePath extension.vsix --azure-credential\n",
    );
    expect(workflow).toContain(
      `        run: pnpm exec ovsx publish extension.vsix --skip-duplicate\n        env:\n          OVSX_PAT: ${githubExpression("secrets.OVSX_PAT")}\n`,
    );
    expect(workflow).not.toContain("Publish to npm");
  });

  test("release workflow without testing nor build, with yarn", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: extensionFiles({ build: {}, packageManager: "yarn" }),
      }),
      [releaseStep],
    );
    const workflow = plannedContent(plan, ".github/workflows/release.yml");
    expect(workflow).toContain(
      "      - name: Enable Corepack\n        run: corepack enable\n\n      - uses: actions/setup-node@v7\n",
    );
    expect(workflow).toContain(
      "        run: yarn vsce package --no-dependencies --out extension.vsix\n",
    );
    expect(workflow).not.toContain("- name: Build");
  });
});
