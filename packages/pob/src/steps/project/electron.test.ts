import { describe, expect, test } from "vitest";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../../engine/testing.ts";
import { gitignoreStep } from "../gitignore.ts";
import { typescriptStep } from "../quality/typescript.ts";
import {
  appElectronStep,
  getElectronAppId,
  getElectronProductName,
} from "./electron.ts";

const electronFiles = ({
  pkg = {},
  project = {},
  files = {},
}: {
  pkg?: Record<string, unknown>;
  project?: Record<string, unknown>;
  files?: Record<string, string>;
} = {}): Record<string, string> => ({
  "package.json": JSON.stringify({
    name: "@test/player-desktop",
    version: "1.0.0",
    private: true,
    type: "module",
    ...pkg,
  }),
  "pob.json": JSON.stringify({
    project: { type: "app", packageManager: "pnpm", ci: false, ...project },
    app: { type: "electron" },
  }),
  ...files,
});

const parse = (content: string | undefined): Record<string, unknown> =>
  JSON.parse(content ?? "{}") as Record<string, unknown>;

test.each([
  ["@voliere/desktop", "voliere"],
  ["@octo-org/player-desktop", "player"],
  ["@octo-org/player", "player"],
  ["player-desktop", "player"],
  ["desktop", "desktop"],
])("the product of %s is %s", (packageName, expected) => {
  expect(getElectronProductName(packageName)).toBe(expected);
});

test.each([
  ["https://github.com/octo-org/apps.git", "com.octo-org.my-player"],
  ["git@github.com:octo-org/apps.git", "com.octo-org.my-player"],
  [undefined, "com.example.my-player"],
])("the app id in %s is %s", (repositoryUrl, expected) => {
  expect(getElectronAppId("My player", repositoryUrl)).toBe(expected);
});

describe("electron app", () => {
  test("a new app starts from the template", async () => {
    const plan = await runTestSteps(
      createTestContext({ files: electronFiles() }),
      [appElectronStep],
    );
    const pkg = parse(plannedContent(plan, "package.json"));
    expect(pkg).toMatchObject({
      main: "./src/main.ts",
      productName: "player",
      devDependencies: { electron: "8.0.0" },
      scripts: { start: "electron ." },
    });
    expect(Object.keys(pkg.scripts as object)).toEqual([
      "build:linux",
      "build:mac",
      "build:windows",
      "start",
    ]);
    expect(plannedContent(plan, "electron-builder.yml")).toContain(
      "appId: com.test.player\n",
    );
    expect(plan.files.map(({ path }) => path)).toEqual(
      expect.arrayContaining([
        "src/main.ts",
        "src/preload.cjs",
        "web/index.html",
      ]),
    );
  });

  test("an app keeps its files, its scripts and its name", async () => {
    const pkg = {
      main: "./src/main.ts",
      productName: "Player",
      scripts: {
        start: "electron . --dev",
        "build:mac": "node scripts/bundle.ts && npx electron-builder --mac",
      },
    };
    const plan = await runTestSteps(
      createTestContext({
        files: electronFiles({ pkg, files: { "src/main.ts": "" } }),
      }),
      [appElectronStep],
    );
    expect(plan.files.map(({ path }) => path)).toEqual(["package.json"]);
    const planned = parse(plannedContent(plan, "package.json"));
    expect(planned).toMatchObject(pkg);
    expect(planned.scripts).toEqual(pkg.scripts);
  });

  test("tsconfig: erasable syntax, for the node of Electron", async () => {
    const plan = await runTestSteps(
      createTestContext({
        files: electronFiles({ project: { onlyLatestLTS: true } }),
      }),
      [typescriptStep, gitignoreStep],
    );
    const tsconfig = plannedContent(plan, "tsconfig.json");
    expect(tsconfig).toContain('"@pob/root/tsconfigs/targets/node-24.json"');
    expect(tsconfig).toContain('"erasableSyntaxOnly": true');
    expect(plannedContent(plan, ".gitignore")).toContain("\n/dist\n");
  });
});
