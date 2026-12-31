import { describe, expect, test } from "vitest";
import type { PobConfig } from "../../engine/config.ts";
import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../../engine/testing.ts";
import { latestLTS, maintenanceLTS } from "../../utils/misc.ts";
import { ciStep } from "./ci.ts";
import {
  getCiNodeMajorVersions,
  getPushWorkflowRequiredChecks,
} from "./requiredChecks.ts";
import type { RequiredCheck } from "./requiredChecks.ts";

const yoRc = (pob: unknown): string => JSON.stringify({ pob });

let publishedChecks: RequiredCheck[] | undefined;
let publishedContexts: unknown;
const readContextsStep = defineStep<PackageContext>({
  name: "read-contexts",
  reads: ["ci.requiredChecks"],
  run: (ctx) => {
    publishedChecks = ctx.model("ci").get<RequiredCheck[]>("requiredChecks");
    publishedContexts = publishedChecks?.map(({ context }) => context);
  },
});

const runCi = async (
  files: Record<string, string>,
  options: {
    rootConfig?: PobConfig;
    inMonorepo?: boolean;
    isMonorepoRoot?: boolean;
  } = {},
) => {
  publishedContexts = undefined;
  const ctx = createTestContext({
    files,
    rootConfig: options.rootConfig,
    location: options.inMonorepo ? "packages/a" : ".",
    facts: options.inMonorepo
      ? {
          isRoot: false,
          inMonorepo: {
            rootDir: "/test",
            relative: "packages/a",
            rootPkg: {},
            rootConfig: options.rootConfig ?? { project: { type: "lib" } },
          },
        }
      : { isMonorepoRoot: !!options.isMonorepoRoot },
  });
  const plan = await runTestSteps(ctx, [ciStep, readContextsStep]);
  return {
    plan,
    contexts: publishedContexts,
    workflows: plan.files
      .filter(({ path }) => path.includes(".github/"))
      .map(({ path, op }) => `${op} ${path}`),
  };
};

const libFiles = (lib: unknown, pkg: unknown = { name: "lib" }) => ({
  "package.json": JSON.stringify(pkg),
  ".yo-rc.json": yoRc({
    project: { type: "lib", packageManager: "pnpm", ci: true },
    lib,
  }),
});

describe("ci", () => {
  test("lib with documentation: push and gh-pages workflows", async () => {
    const { plan, contexts } = await runCi(
      libFiles(
        { documentation: true, testing: { runner: "vitest" } },
        {
          name: "lib",
          scripts: {
            checks: "check-package-dependencies",
            "docs:build": "rspress build",
            "docs:check": "pob-docs check",
          },
        },
      ),
    );
    const push = plannedContent(plan, ".github/workflows/push.yml");
    expect(push).toContain("pnpm run checks");
    expect(push).toContain("pnpm run test");
    expect(push).toContain("pnpm run docs:check");
    expect(push).toContain("pnpm run docs:build");
    const ghPages = plannedContent(plan, ".github/workflows/gh-pages.yml");
    expect(ghPages).toContain("run: pnpm run docs:build");
    expect(ghPages).toContain("publish_dir: ./generated-docs");
    expect(contexts).toEqual([
      "reviewflow",
      `build (${maintenanceLTS}.x)`,
      `build (${latestLTS}.x)`,
      "dependency-review",
    ]);
  });

  test("dedupe check: run when the script exists, not a required check of its own", async () => {
    const withScript = await runCi(
      libFiles(
        { testing: false },
        { name: "lib", scripts: { "dedupe:check": "pnpm-dedupe --check" } },
      ),
    );
    expect(
      plannedContent(withScript.plan, ".github/workflows/push.yml"),
    ).toContain(
      `      - name: Dedupe\n        run: pnpm run dedupe:check\n        if: startsWith(matrix.node-version, '${latestLTS}.')\n`,
    );
    const withoutScript = await runCi(libFiles({ testing: false }));
    expect(
      plannedContent(withoutScript.plan, ".github/workflows/push.yml"),
    ).not.toContain("dedupe:check");
    expect(withScript.contexts).toEqual(withoutScript.contexts);
  });

  test("dependency review: every scope, skipped on private repositories", async () => {
    const { plan } = await runCi(libFiles({ testing: false }));
    const workflow = plannedContent(
      plan,
      ".github/workflows/dependency-review.yml",
    );
    expect(workflow).toContain("on: [pull_request]");
    expect(workflow).toContain(
      // oxlint-disable-next-line eslint/no-template-curly-in-string -- github actions expression
      "if: ${{ !github.event.repository.private }}",
    );
    expect(workflow).toContain("uses: actions/dependency-review-action@v5");
    expect(workflow).toContain("fail-on-scopes: runtime, development, unknown");
  });

  test("dependency review: required once its workflow is on the branch", async () => {
    await runCi(libFiles({ testing: false }));
    expect(publishedChecks).toContainEqual({
      context: "dependency-review",
      workflow: ".github/workflows/dependency-review.yml",
    });
    expect(
      publishedChecks?.filter(({ workflow }) => workflow !== undefined),
    ).toHaveLength(1);
  });

  test("bun: no dependency review, the dependency graph does not read bun.lock", async () => {
    const { workflows, contexts } = await runCi({
      "package.json": JSON.stringify({ name: "lib" }),
      ".yo-rc.json": yoRc({
        project: { type: "lib", packageManager: "bun", ci: true },
        lib: { testing: false },
      }),
      ".github/workflows/dependency-review.yml": "old",
    });
    expect(workflows).toContain(
      "delete .github/workflows/dependency-review.yml",
    );
    expect(contexts).not.toContain("dependency-review");
  });

  test("ci disabled: removes the workflows, publishes no context", async () => {
    const files = {
      ...libFiles({ testing: false }),
      ".yo-rc.json": yoRc({
        project: { type: "lib", packageManager: "pnpm", ci: false },
        lib: { testing: false },
      }),
      ".github/workflows/push.yml": "old",
      ".github/workflows/gh-pages.yml": "old",
      ".github/workflows/dependency-review.yml": "old",
    };
    const { workflows, contexts } = await runCi(files);
    expect(workflows).toEqual([
      "delete .github/workflows/push.yml",
      "delete .github/workflows/dependency-review.yml",
      "delete .github/workflows/gh-pages.yml",
    ]);
    expect(contexts).toEqual([]);
  });

  test("monorepo package: never has workflows", async () => {
    const { workflows, contexts } = await runCi(
      {
        ...libFiles({ testing: {} }),
        ".github/workflows/push.yml": "old",
      },
      { inMonorepo: true },
    );
    expect(workflows).toEqual(["delete packages/a/.github/workflows/push.yml"]);
    expect(contexts).toEqual([]);
  });

  test("monorepo root with more than 8 packages: split jobs", async () => {
    const packages = Array.from({ length: 9 }, (_, index) =>
      createTestContext({
        location: `packages/p${index}`,
        facts: { isRoot: false },
        files: {
          "package.json": JSON.stringify({ name: `p${index}` }),
          ".yo-rc.json": yoRc({ project: { type: "lib" }, lib: {} }),
        },
      }),
    );
    publishedContexts = undefined;
    const ctx = createTestContext({
      files: {
        "package.json": JSON.stringify({
          name: "root",
          workspaces: ["packages/*"],
          scripts: { "dedupe:check": "yarn-berry-deduplicate --check" },
        }),
        ".yo-rc.json": yoRc({
          project: { type: "lib", packageManager: "yarn", ci: true },
          monorepo: {
            ci: true,
            testing: true,
            testRunner: "vitest",
            typescript: true,
            mongodbBinaryCacheKeyFile: "packages/p0/mongodb.json",
            e2eTesting: "packages/p0",
          },
        }),
      },
      facts: { isMonorepoRoot: true },
      workspacePackages: packages,
    });
    const plan = await runTestSteps(ctx, [ciStep, readContextsStep]);
    const push = plannedContent(plan, ".github/workflows/push.yml");
    expect(push).toContain("  lint:");
    expect(push).toContain(
      "      - name: Dedupe\n        run: yarn run dedupe:check\n",
    );
    expect(push?.slice(push.indexOf("  test-e2e:"))).toContain(
      "      - name: E2E testing prepare\n        run: yarn packages/p0 run test:e2e:prepare\n\n      - name: E2E testing\n",
    );
    expect(push).toContain("hashFiles('packages/p0/mongodb.json')");
    expect(push).toContain("yarn install --immutable\n");
    expect(publishedContexts).toEqual([
      ...getPushWorkflowRequiredChecks({
        splitJobs: true,
        checks: false,
        build: true,
        testing: true,
        nodeMajorVersions: getCiNodeMajorVersions(false),
      }),
      "dependency-review",
    ]);
  });

  test("app monorepo: only the build job exports the expo apps", async () => {
    const runWithBuild = async (build: string) => {
      const ctx = createTestContext({
        files: {
          "package.json": JSON.stringify({
            name: "root",
            workspaces: ["packages/*"],
            scripts: { build },
          }),
          "pob.json": JSON.stringify({
            project: { type: "app", packageManager: "pnpm", ci: true },
            monorepo: { ci: true, testing: true, typescript: true },
          }),
        },
        facts: { isMonorepoRoot: true },
        workspacePackages: Array.from({ length: 9 }, (_, index) =>
          createTestContext({
            location: `packages/p${index}`,
            facts: { isRoot: false },
            files: {
              "package.json": JSON.stringify({ name: `@scope/p${index}` }),
              "pob.json": JSON.stringify({
                project: { type: "app" },
                app: { type: index < 2 ? "expo" : "node" },
              }),
            },
          }),
        ),
      });
      const plan = await runTestSteps(ctx, [ciStep]);
      const push = plannedContent(plan, ".github/workflows/push.yml") ?? "";
      const [, , buildJob, lintJob, testJob] = push.split(
        /^ {2}(?=\w+:$)|^jobs:$/m,
      );
      return [buildJob, lintJob, testJob].map(
        (job) => /name: Build\n\s+run: (.*)/.exec(job ?? "")?.[1],
      );
    };
    const withoutExpo =
      "pnpm -r --filter '!@scope/p0' --filter '!@scope/p1' run build";

    expect(await runWithBuild("pnpm -r run build")).toEqual([
      "pnpm run build",
      withoutExpo,
      withoutExpo,
    ]);
    // a build script of the repository's own may do more: kept whole
    expect(await runWithBuild("node build.js")).toEqual([
      "pnpm run build",
      "pnpm run build",
      "pnpm run build",
    ]);
  });

  test("app monorepo root: runs on every LTS unless onlyLatestLTS", async () => {
    const runAppMonorepo = async (project: Record<string, unknown>) => {
      const { contexts } = await runCi(
        {
          "package.json": JSON.stringify({
            name: "root",
            workspaces: ["packages/*"],
          }),
          ".yo-rc.json": yoRc({
            project: {
              type: "app",
              packageManager: "pnpm",
              ci: true,
              ...project,
            },
            monorepo: { ci: true, testing: true },
          }),
        },
        { isMonorepoRoot: true },
      );
      return contexts;
    };
    const build = (major: string) => `build (${major}.x)`;

    const contexts = await runAppMonorepo({});
    expect(contexts).toContain(build(maintenanceLTS));
    expect(contexts).toContain(build(latestLTS));

    const latestContexts = await runAppMonorepo({ onlyLatestLTS: true });
    expect(latestContexts).not.toContain(build(maintenanceLTS));
    expect(latestContexts).toContain(build(latestLTS));
  });

  test("vitest browser tests: installs only the playwright headless shell", async () => {
    const ctx = createTestContext({
      files: {
        "package.json": JSON.stringify({
          name: "root",
          workspaces: ["packages/*"],
        }),
        ".yo-rc.json": yoRc({
          project: { type: "lib", packageManager: "pnpm", ci: true },
          monorepo: { ci: true, testing: true, testRunner: "vitest" },
        }),
      },
      facts: { isMonorepoRoot: true },
      workspacePackages: [
        createTestContext({
          location: "packages/browser-tests",
          facts: { isRoot: false },
          files: {
            "package.json": JSON.stringify({
              name: "browser-tests",
              devDependencies: { "@vitest/browser-playwright": "1.0.0" },
            }),
            ".yo-rc.json": yoRc({ project: { type: "lib" }, lib: {} }),
          },
        }),
      ],
    });
    const plan = await runTestSteps(ctx, [ciStep, readContextsStep]);
    expect(plannedContent(plan, ".github/workflows/push.yml")).toContain(
      "      - name: Install Playwright chromium\n        run: pnpm --dir 'packages/browser-tests' exec playwright install --with-deps --only-shell chromium\n",
    );
  });

  test("disablePushWorkflow at the monorepo root", async () => {
    const { workflows, contexts } = await runCi(
      {
        "package.json": JSON.stringify({ name: "root", workspaces: ["a/*"] }),
        ".yo-rc.json": yoRc({
          project: { type: "app", packageManager: "npm", ci: true },
          monorepo: { ci: true, disablePushWorkflow: true },
        }),
        ".github/workflows/push.yml": "old",
      },
      { isMonorepoRoot: true },
    );
    expect(workflows).toContain("delete .github/workflows/push.yml");
    expect(contexts).toEqual(["dependency-review"]);
  });
});

describe("getPushWorkflowRequiredChecks", () => {
  test("only the latest LTS", () => {
    expect(
      getPushWorkflowRequiredChecks({
        splitJobs: false,
        checks: true,
        build: true,
        testing: true,
        nodeMajorVersions: getCiNodeMajorVersions(true),
      }),
    ).toEqual(["reviewflow", `build (${latestLTS}.x)`]);
  });

  test("split jobs", () => {
    expect(
      getPushWorkflowRequiredChecks({
        splitJobs: true,
        checks: true,
        build: false,
        testing: true,
        nodeMajorVersions: [maintenanceLTS, latestLTS],
      }),
    ).toEqual([
      "reviewflow",
      "checks",
      "lint",
      `test (${maintenanceLTS})`,
      `test (${latestLTS})`,
    ]);
  });
});
