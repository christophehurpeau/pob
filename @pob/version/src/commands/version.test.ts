import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { URL, fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import { Level, LoggerCLI, StringHandler } from "nightingale";
import type * as gitUtils from "../utils/gitUtils.ts";
import type { VersionCommandOptions } from "./version.ts";
import { Defaults, versionCommandAction } from "./version.ts";

// The fixtures are in this repository, whose HEAD is detached when a workflow
// checks out a pull request.
vi.mock("../utils/gitUtils.ts", async (importOriginal) => ({
  ...(await importOriginal<typeof gitUtils>()),
  getGitCurrentBranch: () => Promise.resolve("main"),
}));

interface ExecuteCommandResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}
const presetOption = {
  // preset: fileURLToPath(
  //   new URL(
  //     "../../node_modules/conventional-changelog-conventionalcommits",
  //     import.meta.url,
  //   ),
  // ),
};

class TesteableLoggerCLI extends LoggerCLI {
  stringHandler = new StringHandler(Level.ALL);

  protected override getHandlersAndProcessors(recordLevel: number) {
    return {
      handlers: [this.stringHandler],
      processors: [],
    };
  }
}

const executeAction = async (
  options: Partial<VersionCommandOptions>,
): Promise<ExecuteCommandResult> => {
  const logger = new TesteableLoggerCLI("yarn-version", {});
  const nightingaleHandler = logger.stringHandler;
  try {
    await versionCommandAction(
      { ...Defaults, ...options, cwdIsRoot: true },
      { logger },
    );
  } catch (error) {
    return {
      exitCode: 1,
      stdout: "",
      stderr: (error as any).toString(),
    };
  }
  return {
    exitCode: 0,
    stdout: nightingaleHandler.string,
    stderr: "",
  };
};

const git = (cwd: string, ...args: string[]): string =>
  execFileSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "tag.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      ...args,
    ],
    { cwd, encoding: "utf8" },
  );

const createReleasedMonorepo = (
  rootPkg: Record<string, unknown>,
  releaseTag: string,
): string => {
  const cwd = mkdtempSync(path.join(tmpdir(), "pob-version-"));
  const packageDirectory = path.join(cwd, "packages/package-1");
  mkdirSync(packageDirectory, { recursive: true });
  writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({
      name: "released-monorepo",
      private: true,
      workspaces: ["packages/*"],
      ...rootPkg,
    }),
  );
  writeFileSync(
    path.join(packageDirectory, "package.json"),
    JSON.stringify({ name: "package-1", version: "1.0.0" }),
  );
  git(cwd, "init", "--quiet");
  git(cwd, "add", "-A");
  git(cwd, "commit", "--quiet", "-m", "feat: initial");
  git(cwd, "tag", releaseTag, "-m", releaseTag);
  return cwd;
};

describe("version", () => {
  it.each(["yarn", "bun"] as const)(
    "should fail for %s if package has no version",
    async (packageManager) => {
      const { exitCode, stdout, stderr } = await executeAction({
        ...presetOption,
        dryRun: true,
        packageManager,
        cwd: fileURLToPath(
          new URL(
            `../../__fixtures__/${packageManager}-no-version`,
            import.meta.url,
          ),
        ),
      });
      expect(exitCode).toBe(1);
      expect(stderr).toContain(
        'UsageError: package.json has no version in its manifest. For the first release, set to "1.0.0-pre" or "0.1.0-pre".',
      ); // replace with expected output
      expect(stdout).toBeFalsy();
    },
  );

  it.each(["yarn", "bun"] as const)(
    "should fail for %s if --prerelease is passed",
    async (packageManager) => {
      const { exitCode, stdout, stderr } = await executeAction({
        ...presetOption,
        prerelease: "alpha",
        dryRun: true,
        packageManager,
        cwd: fileURLToPath(
          new URL(
            `../../__fixtures__/${packageManager}-basic`,
            import.meta.url,
          ),
        ),
      });
      expect(exitCode).toBe(1);
      expect(stderr).toContain("prerelease is not supported yet."); // replace with expected output
      expect(stdout).toBeFalsy();
    },
  );

  it.each(["yarn", "bun"] as const)(
    "should pass for %s with dry-run and force",
    async (packageManager) => {
      const { exitCode, stdout, stderr } = await executeAction({
        ...presetOption,
        force: "minor",
        dryRun: true,
        packageManager,
        cwd: fileURLToPath(
          new URL(
            `../../__fixtures__/${packageManager}-basic`,
            import.meta.url,
          ),
        ),
      });
      expect(stderr).toBeFalsy();
      expect(exitCode).toBe(0);
      expect(stdout).toContain("basic: 1.0.0 -> 1.1.0"); // replace with expected output
    },
  );

  it("should fail if --release-assets is passed without --create-release", async () => {
    const { exitCode, stderr } = await executeAction({
      ...presetOption,
      releaseAssets: ".release/%v/*",
      dryRun: true,
      packageManager: "yarn",
      cwd: fileURLToPath(
        new URL("../../__fixtures__/yarn-basic", import.meta.url),
      ),
    });
    expect(exitCode).toBe(1);
    expect(stderr).toContain("--release-assets requires --create-release.");
  });

  it("should fail when a workspace version is higher than the fixed monorepo version", async () => {
    const { exitCode, stdout, stderr } = await executeAction({
      ...presetOption,
      force: "patch",
      dryRun: true,
      packageManager: "yarn",
      cwd: fileURLToPath(
        new URL(
          "../../__fixtures__/yarn-monorepo-workspace-version-higher",
          import.meta.url,
        ),
      ),
    });
    expect(exitCode).toBe(1);
    expect(stderr).toContain(
      'UsageError: "package-2" is at 7.0.0-pre, higher than the monorepo version 2.1.1 it would be set to.',
    );
    expect(stdout).toBeFalsy();
  });

  it.each([
    {
      versioning: "independent",
      rootPkg: { scripts: { preversion: "exit 1", version: "exit 1" } },
      releaseTag: "package-1@1.0.0",
    },
    {
      versioning: "fixed",
      rootPkg: { version: "1.0.0" },
      releaseTag: "v1.0.0",
    },
  ])(
    "should not apply anything when nothing changed in a monorepo with $versioning versioning",
    async ({ rootPkg, releaseTag }) => {
      const cwd = createReleasedMonorepo(rootPkg, releaseTag);
      try {
        const { exitCode, stdout, stderr } = await executeAction({
          ...presetOption,
          packageManager: "yarn",
          cwd,
        });
        expect(stderr).toBe("");
        expect(exitCode).toBe(0);
        expect(stdout).toContain("Nothing to bump");
        expect(stdout).not.toContain("Applying changes");
        expect(git(cwd, "status", "--porcelain")).toBe("");
        expect(git(cwd, "rev-list", "--count", "HEAD").trim()).toBe("1");
      } finally {
        rmSync(cwd, { recursive: true, force: true });
      }
    },
  );

  it.each([
    { versioning: "independent", rootPkg: {}, releaseTag: "package-1@1.0.0" },
    {
      versioning: "fixed",
      rootPkg: { version: "1.0.0" },
      releaseTag: "v1.0.0",
    },
  ])(
    "should fail before applying anything when a dependency bumps a workspace at 0.0.0 in a monorepo with $versioning versioning",
    async ({ rootPkg, releaseTag }) => {
      const cwd = createReleasedMonorepo(rootPkg, releaseTag);
      try {
        const servicePackagePath = path.join(
          cwd,
          "packages/service/package.json",
        );
        mkdirSync(path.dirname(servicePackagePath));
        writeFileSync(
          servicePackagePath,
          JSON.stringify({
            name: "service",
            version: "0.0.0",
            private: true,
            dependencies: { "package-1": "workspace:*" },
          }),
        );
        writeFileSync(path.join(cwd, "packages/package-1/index.js"), "");
        git(cwd, "add", "-A");
        git(cwd, "commit", "--quiet", "-m", "feat: add index");

        for (const dryRun of [true, false]) {
          const { exitCode, stderr } = await executeAction({
            ...presetOption,
            dryRun,
            packageManager: "yarn",
            cwd,
          });
          expect(stderr).toBe(
            'UsageError: "service" is at 0.0.0 and would be released (Version bump for dependency: package-1).\nInitialize its version in package.json first, for example to "0.1.0-pre".',
          );
          expect(exitCode).toBe(1);
        }

        expect(git(cwd, "status", "--porcelain")).toBe("");
        expect(git(cwd, "rev-list", "--count", "HEAD").trim()).toBe("2");
        expect(git(cwd, "tag").trim()).toBe(releaseTag);
      } finally {
        rmSync(cwd, { recursive: true, force: true });
      }
    },
  );
});
