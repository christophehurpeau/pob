import { describe, expect, test } from "vitest";
import type { Plan } from "../../engine/plan.ts";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../../engine/testing.ts";
import { configStep } from "../config.ts";
import { json, plannedOp, plannedPkg } from "./testUtils.ts";
import { appVarlockDevStep, appVarlockStep } from "./varlock.ts";

const devScript = "varlock run -- pnpm run start";

interface AppOptions {
  app: Record<string, unknown>;
  pkg?: Record<string, unknown>;
  files?: Record<string, string>;
}

const runVarlockSteps = ({ app, pkg, files }: AppOptions): Promise<Plan> =>
  runTestSteps(
    createTestContext({
      files: {
        "package.json": json({
          name: "server",
          private: true,
          scripts: { start: "node src/index.ts" },
          ...pkg,
        }),
        "pob.json": json({
          project: { type: "app", packageManager: "pnpm", ci: true },
          app,
        }),
        ...files,
      },
    }),
    [configStep, appVarlockStep, appVarlockDevStep],
  );

const plannedEnvLoader = (plan: Plan): unknown =>
  (
    JSON.parse(plannedContent(plan, "pob.json") ?? "{}") as {
      app?: { envLoader?: unknown };
    }
  ).app?.envLoader;

describe("app:varlock", () => {
  test("enabled: dependency, dev script and seeded schema", async () => {
    const plan = await runVarlockSteps({
      app: { type: "untranspiled-node", envLoader: "varlock" },
      pkg: { devDependencies: { varlock: "1.0.0" } },
    });
    const pkg = plannedPkg(plan);
    expect(pkg.dependencies).toHaveProperty("varlock");
    expect(pkg.devDependencies ?? {}).not.toHaveProperty("varlock");
    expect(pkg.scripts).toHaveProperty("dev", devScript);
    expect(plannedContent(plan, ".env.schema")).toMatch(
      /^# Configuration of server, .*\n# ---\n.*\nNODE_ENV=\n$/s,
    );
  });

  test("an existing schema and a dev script written by hand are kept", async () => {
    const dev = "varlock run -- node --watch src/index.ts";
    const plan = await runVarlockSteps({
      app: { type: "node", envLoader: "varlock" },
      pkg: { scripts: { start: "node src/index.ts", dev } },
      files: { ".env.schema": "PORT=\n" },
    });
    expect(plannedPkg(plan).scripts).toHaveProperty("dev", dev);
    expect(plannedOp(plan, ".env.schema")).not.toBe("create");
    expect(plannedOp(plan, ".env.schema")).not.toBe("update");
  });

  test("without a start script: no dev script", async () => {
    const plan = await runVarlockSteps({
      app: { type: "untranspiled-node", envLoader: "varlock" },
      pkg: { scripts: {} },
    });
    expect(plannedPkg(plan).scripts ?? {}).not.toHaveProperty("dev");
  });

  test("disabled: dependency and generated dev script removed", async () => {
    const plan = await runVarlockSteps({
      app: { type: "node", envLoader: false },
      pkg: {
        dependencies: { varlock: "1.0.0" },
        scripts: { start: "node src/index.ts", dev: devScript },
      },
      files: { ".env.schema": "PORT=\n" },
    });
    const pkg = plannedPkg(plan);
    expect(pkg.dependencies ?? {}).not.toHaveProperty("varlock");
    expect(pkg.scripts).not.toHaveProperty("dev");
    expect(plannedOp(plan, ".env.schema")).not.toBe("delete");
  });

  test("a varlock dependency enables it in pob.json", async () => {
    const plan = await runVarlockSteps({
      app: { type: "node" },
      pkg: { dependencies: { varlock: "1.0.0" } },
    });
    expect(plannedEnvLoader(plan)).toBe("varlock");
    expect(plannedContent(plan, ".env.schema")).toContain("NODE_ENV=");
  });

  test.each([
    { type: "node", pkg: { devDependencies: { varlock: "1.0.0" } } },
    { type: "vite", pkg: { dependencies: { varlock: "1.0.0" } } },
  ])("$type app not enabled by its dependencies", async ({ type, pkg }) => {
    const plan = await runVarlockSteps({ app: { type }, pkg });
    expect(plannedEnvLoader(plan)).toBeUndefined();
    expect(plannedContent(plan, ".env.schema")).toBeUndefined();
  });
});
