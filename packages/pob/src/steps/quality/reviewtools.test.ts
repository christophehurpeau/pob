import { describe, expect, test } from "vitest";
import {
  createTestContext,
  plannedContent,
  runTestSteps,
} from "../../engine/testing.ts";
import { extractMonorepoReadmeParts } from "../../utils/misc.ts";
import { readmeStep } from "../project/readme.ts";
import { reviewtoolsStep } from "./reviewtools.ts";

const workflowPath = ".github/workflows/reviewtools.yml";
const url = "https://reviewtools.example";

const run = async (
  config: { project?: object; lib?: object; build?: object },
  files: Record<string, string> = {},
) => {
  const ctx = createTestContext({
    files: {
      "package.json": JSON.stringify({
        name: "@scope/lib-monorepo",
        devDependencies: { "@reviewtools/cli": "0.1.0" },
      }),
      "pob.json": JSON.stringify({
        project: {
          type: "lib",
          packageManager: "pnpm",
          ci: true,
          ...config.project,
        },
        lib: config.lib ?? { testing: false },
        ...(config.build ? { build: config.build } : {}),
      }),
      ...files,
    },
  });
  const plan = await runTestSteps(ctx, [reviewtoolsStep]);
  return {
    plan,
    workflow: plan.files.find(({ path }) => path === workflowPath),
    devDependencies: ctx.pkg.get<Record<string, string>>("devDependencies"),
  };
};

const build = {
  bundler: "rollup-esbuild",
  typescript: true,
  entries: ["index", { name: "cli", envs: [{ target: "node" }] }],
  envs: [{ target: "node", version: "24" }],
};

describe("reviewtools", () => {
  test("measures what a library builds and publishes, and its coverage", async () => {
    const { plan, devDependencies } = await run({
      project: { reviewtools: url },
      lib: { testing: { runner: "vitest" } },
      build,
    });
    const workflow = plannedContent(plan, workflowPath);
    expect(workflow).toContain(`REVIEWTOOLS_URL: "${url}"`);
    expect(workflow).toContain(
      "run: pnpm exec reviewtools dependencies --project lib --audit\n",
    );
    expect(workflow).toContain('"dist/*.mjs"');
    expect(workflow).toContain('"dist/definitions/index.d.ts"');
    expect(workflow).toContain('"dist/definitions/cli.d.ts"');
    expect(workflow).toContain(
      "reviewtools coverage --project lib coverage/lcov.info",
    );
    // where the report is read, whatever the vitest config says
    expect(workflow).toContain("--coverage.reportsDirectory=coverage ");
    // the files that no test loads count too
    expect(workflow).toContain("'--coverage.include=src/**/*.{js,jsx,ts,tsx}'");
    expect(devDependencies?.["@reviewtools/cli"]).not.toBe("0.1.0");
  });

  test("an entry that exports nothing has no public api", async () => {
    const config = { project: { reviewtools: url }, build };
    const { plan } = await run(config, {
      "src/index.ts": "const a = 1;\nexport { a };\n",
      "src/cli.ts": 'import { a } from "./index.ts";\nconsole.log(a);\n',
    });
    const workflow = plannedContent(plan, workflowPath);
    expect(workflow).toContain('"dist/definitions/index.d.ts"');
    expect(workflow).not.toContain("dist/definitions/cli.d.ts");

    const { plan: planOfCli } = await run(config, {
      "src/index.ts": "console.log(1);\n",
      "src/cli.ts": "console.log(2);\n",
    });
    expect(plannedContent(planOfCli, workflowPath)).not.toContain(
      "Report the public api",
    );
  });

  test("tsc makes no bundle to measure", async () => {
    const { plan } = await run({
      project: { reviewtools: url },
      build: { bundler: "tsc", entries: ["index"] },
    });
    const workflow = plannedContent(plan, workflowPath);
    expect(workflow).not.toContain("Report the size");
    expect(workflow).toContain('"dist/definitions/index.d.ts"');
  });

  test("measures the files of the browsers when there are", async () => {
    const { plan } = await run({
      project: { reviewtools: url },
      build: { ...build, envs: [...build.envs, { target: "browser" }] },
    });
    const workflow = plannedContent(plan, workflowPath);
    expect(workflow).toContain('"dist/*-browser*.js"');
    expect(workflow).not.toContain("dist/*.mjs");
    expect(workflow).not.toContain("coverage");
  });

  test("node writes its coverage in another file", async () => {
    const { plan } = await run({
      project: { reviewtools: url },
      lib: { testing: { runner: "node" } },
    });
    const workflow = plannedContent(plan, workflowPath);
    expect(workflow).toContain(
      "reviewtools coverage --project lib generated-docs/coverage.lcov",
    );
    expect(workflow).toContain("NODE_OPTIONS: --test-coverage-include-all");
    expect(workflow).not.toContain("Report the size");
  });

  test("without the option, keeps a workflow written by hand", async () => {
    const { workflow } = await run({}, { [workflowPath]: "name: Mine\n" });
    expect(workflow).toBeUndefined();
  });

  test("once the option is removed, removes what pob generated", async () => {
    const { workflow, devDependencies } = await run(
      {},
      {
        [workflowPath]:
          "# Generated by pob: do not edit, it is overwritten on each pob run.\nname: Reviewtools\n",
      },
    );
    expect(workflow?.op).toBe("delete");
    expect(devDependencies?.["@reviewtools/cli"]).toBeUndefined();
  });

  test("nothing without ci", async () => {
    const { workflow } = await run({
      project: { ci: false, reviewtools: url },
    });
    expect(workflow).toBeUndefined();
  });
});

describe("reviewtools badges", () => {
  const readReadme = async (pkg: object, project: object = {}) => {
    const ctx = createTestContext({
      files: {
        "package.json": JSON.stringify({
          name: "lib",
          repository: "https://github.com/acc/lib.git",
          license: "MIT",
          ...pkg,
        }),
        "pob.json": JSON.stringify({
          project: {
            type: "lib",
            packageManager: "pnpm",
            ci: true,
            reviewtools: `${url}/`,
            ...project,
          },
          lib: { testing: { runner: "vitest" } },
          build,
        }),
      },
    });
    const plan = await runTestSteps(ctx, [readmeStep]);
    return plannedContent(plan, "README.md");
  };

  test("a public library shows those the workflow reports", async () => {
    const readme = await readReadme({});
    const workflow =
      "https://github.com/acc/lib/actions/workflows/reviewtools.yml";
    for (const [tool, label] of [
      ["coverage", "coverage"],
      ["size", "bundle size"],
    ] as const) {
      expect(readme).toContain(
        `<a href="${workflow}"><img src="${url}/api/badges/github/acc/lib/${tool}.svg?project=lib" alt="${label}"></a>`,
      );
    }
  });

  test("none for a private repository, nor without the option", async () => {
    expect(await readReadme({ license: "UNLICENSED" })).not.toContain("badges");
    expect(await readReadme({}, { reviewtools: undefined })).not.toContain(
      "badges",
    );
  });

  test("those of a monorepo are not read as its hand-written intro", () => {
    const badge = `<a href="https://github.com/acc/lib"><img src="${url}/api/badges/github/acc/lib/coverage.svg?project=lib" alt="coverage"></a>`;
    const readme = `<h1 align="center">
  lib
</h1>

<p align="center">
  ${badge}
  ${badge}
</p>

Mine.

<h3>📦 Packages</h3>

| Package |
|---------|
| lib     |
`;
    const readIntro = (hasBadges: boolean): string =>
      extractMonorepoReadmeParts(readme, { hasBadges }).intro;
    expect(readIntro(true)).toBe("Mine.");
    expect(readIntro(false)).toContain(badge);
  });
});
