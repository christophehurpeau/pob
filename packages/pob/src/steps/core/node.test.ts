import { describe, expect, test } from "vitest";
import type { PackageContext } from "../../engine/context.ts";
import { createTestContext, runTestSteps } from "../../engine/testing.ts";
import { nodeMinVersions } from "../../utils/nodeMinVersions.ts";
import { getOnlyLatestLTS, nodeStep, nodeTypesDependencyStep } from "./node.ts";
import { json, rootProject, yoRc } from "./testUtils.ts";

const NODE_24 = `^${nodeMinVersions["24"]} || >=${nodeMinVersions["26"]}`;
const NODE_26 = `>=${nodeMinVersions["26"]}`;

const createContext = (
  pob: Record<string, unknown>,
  pkg: Record<string, unknown>,
): PackageContext =>
  createTestContext({
    files: {
      ".yo-rc.json": yoRc({ project: rootProject, ...pob }),
      "package.json": json({ name: "test", ...pkg }),
    },
  });

const runNode = async (ctx: PackageContext): Promise<unknown> => {
  await runTestSteps(ctx, [nodeTypesDependencyStep, nodeStep]);
  return ctx.pkg.snapshot();
};

describe("getOnlyLatestLTS", () => {
  test("lib: every node env targets the latest LTS", () => {
    expect(
      getOnlyLatestLTS(
        createContext(
          { lib: {} },
          { pob: { envs: [{ target: "node", version: "26" }] } },
        ),
      ),
    ).toBe(true);
    expect(
      getOnlyLatestLTS(
        createContext(
          { lib: {} },
          { pob: { envs: [{ target: "node", version: "24" }] } },
        ),
      ),
    ).toBe(false);
    expect(getOnlyLatestLTS(createContext({ lib: {} }, { pob: {} }))).toBe(
      false,
    );
  });

  describe("app", () => {
    const appContext = ({
      type = "node",
      project = {},
      pob,
      rootOnlyLatestLTS,
    }: {
      type?: string;
      project?: Record<string, unknown>;
      pob?: Record<string, unknown>;
      rootOnlyLatestLTS?: boolean;
    }): PackageContext =>
      createTestContext({
        ...(rootOnlyLatestLTS === undefined
          ? {}
          : {
              location: "packages/app",
              facts: {
                isRoot: false,
                inMonorepo: {
                  rootConfig: {
                    project: { type: "lib", onlyLatestLTS: rootOnlyLatestLTS },
                  },
                  rootPkg: { name: "root" },
                  rootDir: "/repo",
                  relative: "../..",
                },
              },
            }),
        files: {
          ".yo-rc.json": yoRc({
            project: { ...rootProject, type: "app", ...project },
            app: { type },
          }),
          "package.json": json({ name: "test", ...(pob ? { pob } : {}) }),
        },
      });
    const envs = (version: string) => ({
      envs: [{ target: "node", version }],
    });

    test.each(["node", "node-library", "alp-node", "untranspiled-node"])(
      "%s: supports the maintenance LTS unless onlyLatestLTS",
      (type) => {
        expect(getOnlyLatestLTS(appContext({ type }))).toBe(false);
        expect(
          getOnlyLatestLTS(
            appContext({ type, project: { onlyLatestLTS: true } }),
          ),
        ).toBe(true);
      },
    );

    test("envs all targeting the latest LTS", () => {
      expect(getOnlyLatestLTS(appContext({ pob: envs("26") }))).toBe(true);
      expect(getOnlyLatestLTS(appContext({ pob: envs("24") }))).toBe(false);
    });

    test("uses the option of the monorepo root, its own first", () => {
      expect(getOnlyLatestLTS(appContext({ rootOnlyLatestLTS: true }))).toBe(
        true,
      );
      expect(
        getOnlyLatestLTS(
          appContext({
            rootOnlyLatestLTS: true,
            project: { onlyLatestLTS: false },
          }),
        ),
      ).toBe(false);
    });

    test("other app types do not use the option", () => {
      expect(getOnlyLatestLTS(appContext({ type: "vite" }))).toBe(false);
    });
  });

  test("monorepo root: supports the maintenance LTS unless onlyLatestLTS", () => {
    const monorepoContext = (project: Record<string, unknown>) =>
      createTestContext({
        facts: { isMonorepoRoot: true },
        files: {
          ".yo-rc.json": yoRc({
            project: { ...rootProject, ...project },
            monorepo: {},
          }),
          "package.json": json({ name: "root", workspaces: ["packages/*"] }),
        },
      });
    expect(getOnlyLatestLTS(monorepoContext({}))).toBe(false);
    expect(getOnlyLatestLTS(monorepoContext({ onlyLatestLTS: true }))).toBe(
      true,
    );
    expect(getOnlyLatestLTS(monorepoContext({ supportsNode14: false }))).toBe(
      true,
    );
    expect(getOnlyLatestLTS(monorepoContext({ type: "app" }))).toBe(false);
    expect(
      getOnlyLatestLTS(monorepoContext({ type: "app", onlyLatestLTS: true })),
    ).toBe(true);
  });
});

describe("node", () => {
  test("sets engines.node and @types/node from envs", async () => {
    const pkg = await runNode(
      createContext(
        { lib: {} },
        {
          pob: { envs: [{ target: "node", version: "24" }] },
          dependencies: { "@types/node": "*" },
          devDependencies: { "@types/node": "22.5.0" },
        },
      ),
    );
    expect(pkg).toMatchObject({
      engines: { node: NODE_24 },
      dependencies: { "@types/node": ">=24.0.0" },
      // a range: the test pob-dependencies version, 11.0.0, is too low
      devDependencies: { "@types/node": ">=24.0.0" },
    });
  });

  test("uses the maintenance LTS without envs and keeps other engines", async () => {
    const pkg = await runNode(
      createContext({ lib: {} }, { engines: { pnpm: ">=10" } }),
    );
    expect(pkg).toMatchObject({ engines: { node: NODE_24, pnpm: ">=10" } });
  });

  test("removes @types/node without a node target", async () => {
    const pkg = (await runNode(
      createContext(
        { lib: {} },
        {
          pob: { envs: [{ target: "browser" }] },
          dependencies: { "@types/node": ">=22.0.0" },
          devDependencies: { "@types/node": "24.13.3", typescript: "6.0.0" },
        },
      ),
    )) as Record<string, unknown>;
    expect(pkg.dependencies).toBeUndefined();
    expect(pkg.devDependencies).toEqual({ typescript: "6.0.0" });
    // a lib without node env only supports the latest LTS
    expect(pkg.engines).toEqual({ node: NODE_26 });
  });
});
