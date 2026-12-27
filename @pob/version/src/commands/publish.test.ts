import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LoggerCLI } from "nightingale";
import { publishCommandAction } from "./publish.ts";

class SilentLogger extends LoggerCLI {
  protected override getHandlersAndProcessors() {
    return { handlers: [], processors: [] };
  }
}

describe("publish", () => {
  let directory: string;
  let env: Record<string, string>;

  const file = (name: string): string => path.join(directory, name);
  const readIfExists = (name: string): string =>
    existsSync(file(name)) ? readFileSync(file(name), "utf8") : "";

  /** The pnpm commands run: `<directory> <token> <arguments>` */
  const pnpmCalls = (): string[] =>
    readIfExists("calls").split("\n").filter(Boolean);

  const writePackage = (
    location: string,
    pkg: Record<string, unknown>,
  ): void => {
    mkdirSync(file(location), { recursive: true });
    writeFileSync(
      file(path.join(location, "package.json")),
      JSON.stringify(pkg),
    );
  };

  /** npm answers with these versions, and 404 for any other package. */
  const publishedOnNpm = (packages: Record<string, string[]>): void => {
    vi.stubGlobal("fetch", (url: string) => {
      const name = decodeURIComponent(new URL(url).pathname.slice(1));
      const versions = packages[name];
      return Promise.resolve(
        versions
          ? Response.json({
              versions: Object.fromEntries(versions.map((v) => [v, {}])),
            })
          : new Response("{}", { status: 404 }),
      );
    });
  };

  const publish = (): Promise<void> =>
    publishCommandAction(
      { cwd: file("repo"), provenance: true },
      { logger: new SilentLogger("test", {}), env },
    );

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), "pob-publish-"));
    mkdirSync(file("bin"));
    // FAIL_ON: fails on the commands containing it, with FAIL_MESSAGE
    writeFileSync(
      file("bin/pnpm"),
      `#!/bin/sh
echo "$(basename "$PWD") \${NODE_AUTH_TOKEN:-none}\${NPM_STAGE_TOKEN:+ leaked} $*" >> "${directory}/calls"
case " $* " in
  *" \${FAIL_ON:-nothing} "*) echo "$FAIL_MESSAGE" >&2; exit 1;;
esac
`,
    );
    chmodSync(file("bin/pnpm"), 0o755);
    env = {
      PATH: `${file("bin")}:${process.env.PATH ?? ""}`,
      NPM_STAGE_TOKEN: "stage-token",
      GITHUB_STEP_SUMMARY: file("summary"),
      GITHUB_REPOSITORY: "owner/repo",
      GITHUB_WORKFLOW_REF:
        "owner/repo/.github/workflows/release.yml@refs/heads/main",
    };
    writePackage("repo", {
      name: "root",
      private: true,
      workspaces: ["packages/*"],
    });
    writeFileSync(file("repo/pnpm-lock.yaml"), "");
    writePackage("repo/packages/a", { name: "a", version: "1.1.0" });
    writePackage("repo/packages/internal", {
      name: "internal",
      version: "1.0.0",
      private: true,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    rmSync(directory, { recursive: true, force: true });
  });

  const addNewPackage = (): void => {
    writePackage("repo/packages/new", { name: "@scope/new", version: "0.1.0" });
  };

  it("publishes everything at once when no package is new", async () => {
    publishedOnNpm({ a: ["1.0.0"] });
    await publish();
    expect(pnpmCalls()).toEqual([
      "repo none --recursive publish --no-git-checks --provenance",
    ]);
    expect(readIfExists("summary")).toBe("");
  });

  it("stages a new package with the token, and publishes the others without it", async () => {
    addNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    await publish();
    expect(pnpmCalls()).toEqual([
      "repo none --recursive --filter=!@scope/new publish --no-git-checks --provenance",
      "new stage-token stage publish --access=public --no-git-checks --provenance",
    ]);
    const summary = readIfExists("summary");
    expect(summary).toContain("### @scope/new@0.1.0");
    expect(summary).toContain("npm stage list @scope/new\n");
    expect(summary).toContain(
      "npm trust github @scope/new --repo owner/repo --file release.yml --allow-publish --allow-stage-publish\n",
    );
    expect(summary).not.toContain("cannot be installed");
  });

  it("takes a package with only the placeholder of npm for a new one", async () => {
    addNewPackage();
    publishedOnNpm({ a: ["1.0.0"], "@scope/new": ["0.0.0-stage"] });
    await publish();
    expect(pnpmCalls()).toHaveLength(2);
  });

  it("names the packages waiting for the new one, dev dependencies aside", async () => {
    addNewPackage();
    writePackage("repo/packages/a", {
      name: "a",
      version: "1.1.0",
      dependencies: { "@scope/new": "workspace:*" },
    });
    writePackage("repo/packages/b", {
      name: "b",
      version: "1.1.0",
      devDependencies: { "@scope/new": "workspace:*" },
    });
    publishedOnNpm({ a: ["1.0.0"], b: ["1.0.0"] });
    await publish();
    expect(readIfExists("summary")).toContain(
      "Until then, these cannot be installed: a.\n",
    );
  });

  it("passes when the version is already staged", async () => {
    addNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    env.FAIL_ON = "stage";
    env.FAIL_MESSAGE =
      '409 Conflict: Cannot publish over previously staged version "0.1.0".';
    await publish();
    expect(readIfExists("summary")).toContain("### @scope/new@0.1.0");
  });

  it("without a token, publishes the others then fails", async () => {
    addNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    delete env.NPM_STAGE_TOKEN;
    await expect(publish()).rejects.toThrow(
      /@scope\/new@0\.1\.0 is new on npm: set the NPM_STAGE_TOKEN secret/,
    );
    expect(pnpmCalls()).toEqual([
      "repo none --recursive --filter=!@scope/new publish --no-git-checks --provenance",
    ]);
  });

  it("stages the new package even when the others fail, then fails", async () => {
    addNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    env.FAIL_ON = "--recursive";
    env.FAIL_MESSAGE = "no";
    await expect(publish()).rejects.toThrow("exited with code 1");
    expect(pnpmCalls()).toHaveLength(2);
    expect(readIfExists("summary")).toContain("### @scope/new@0.1.0");
  });

  it("publishes nothing when npm does not answer", async () => {
    vi.stubGlobal("fetch", () =>
      Promise.resolve(new Response("", { status: 503 })),
    );
    await expect(publish()).rejects.toThrow('Failed to read "a" on npm: 503');
    expect(pnpmCalls()).toEqual([]);
  });

  it("stages the only package of a repository", async () => {
    writePackage("repo", { name: "lib", version: "1.0.0" });
    publishedOnNpm({});
    await publish();
    expect(pnpmCalls()).toEqual([
      "repo stage-token stage publish --access=public --no-git-checks --provenance",
    ]);
  });
});
