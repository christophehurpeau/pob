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
import type { SetupNpmCommandOptions } from "./setupNpm.ts";
import { setupNpmCommandAction } from "./setupNpm.ts";

class SilentLogger extends LoggerCLI {
  protected override getHandlersAndProcessors() {
    return { handlers: [], processors: [] };
  }
}

let directory: string;

const file = (name: string): string => path.join(directory, name);

/** The commands run by the fake pnpm and npm, but `npm whoami`. */
const calls = (): string[] =>
  existsSync(file("calls"))
    ? readFileSync(file("calls"), "utf8").split("\n").filter(Boolean)
    : [];

const writePackage = (location: string, pkg: Record<string, unknown>): void => {
  mkdirSync(file(location), { recursive: true });
  writeFileSync(file(path.join(location, "package.json")), JSON.stringify(pkg));
};

const writeNewPackage = (): void => {
  writePackage("repo/packages/new", {
    name: "@scope/new",
    version: "0.0.0",
    dependencies: { a: "workspace:*" },
    repository: {
      type: "git",
      url: "https://github.com/owner/repo.git",
      directory: "packages/new",
    },
  });
};

/** npm answers with these versions, and 404 for any other package. */
const publishedOnNpm = (packages: Record<string, string[]>): void => {
  vi.stubGlobal("fetch", (url: string) => {
    const versions =
      packages[decodeURIComponent(new URL(url).pathname.slice(1))];
    return Promise.resolve(
      versions
        ? Response.json({
            versions: Object.fromEntries(versions.map((v) => [v, {}])),
          })
        : new Response("{}", { status: 404 }),
    );
  });
};

/** A command containing this argument fails. */
const failOn = (argument: string): void => {
  vi.stubEnv("FAIL_ON", argument);
};

beforeEach(() => {
  directory = mkdtempSync(path.join(tmpdir(), "pob-publish-"));
  mkdirSync(file("bin"));
  for (const command of ["npm", "pnpm"]) {
    writeFileSync(
      file(`bin/${command}`),
      `#!/bin/sh
[ "$1" = whoami ] || echo "${command} $*" >> "${directory}/calls"
[ "$1" = stage ] && cp package.json "${directory}/staged.json"
case " $* " in
  *" \${FAIL_ON:-nothing} "*) exit 1;;
esac
exit 0
`,
    );
    chmodSync(file(`bin/${command}`), 0o755);
  }
  vi.stubEnv("PATH", `${file("bin")}:${process.env.PATH ?? ""}`);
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
  vi.unstubAllEnvs();
  rmSync(directory, { recursive: true, force: true });
});

describe("publish", () => {
  const publish = (): Promise<void> =>
    publishCommandAction({ cwd: file("repo"), provenance: true });

  it("publishes everything at once when no package is new", async () => {
    publishedOnNpm({ a: ["1.0.0"] });
    await publish();
    expect(calls()).toEqual([
      "pnpm --recursive publish --no-git-checks --provenance",
    ]);
  });

  it("publishes last the first version of a package set up on npm", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"], "@scope/new": ["0.0.0-stage"] });
    await publish();
    expect(calls()).toEqual([
      "pnpm --recursive --filter=!@scope/new publish --no-git-checks --provenance",
      "pnpm --recursive --filter=@scope/new publish --no-git-checks --provenance",
    ]);
  });

  it("publishes the others, then fails, when a package is unknown to npm", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    await expect(publish()).rejects.toThrow(
      'New on npm: @scope/new. Run "pnpm exec pob-version setup-npm"',
    );
    expect(calls()).toEqual([
      "pnpm --recursive --filter=!@scope/new publish --no-git-checks --provenance",
    ]);
  });

  it("publishes the first version even when the others fail, then fails", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"], "@scope/new": ["0.0.0-stage"] });
    failOn("--filter=!@scope/new");
    await expect(publish()).rejects.toThrow(/^Failed to publish\.$/);
    expect(calls()).toHaveLength(2);
  });

  it("points at the trust when the first version is refused", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"], "@scope/new": ["0.0.0-stage"] });
    failOn("--filter=@scope/new");
    await expect(publish()).rejects.toThrow('"npm trust list @scope/new"');
  });

  it("publishes nothing when npm does not answer", async () => {
    vi.stubGlobal("fetch", () =>
      Promise.resolve(new Response("", { status: 503 })),
    );
    await expect(publish()).rejects.toThrow('Failed to read "a" on npm: 503');
    expect(calls()).toEqual([]);
  });

  it("publishes the only package of a repository", async () => {
    writePackage("repo", { name: "lib", version: "1.0.0" });
    publishedOnNpm({ lib: ["0.0.0-stage"] });
    await publish();
    expect(calls()).toEqual(["pnpm publish --no-git-checks --provenance"]);
  });
});

describe("setup-npm", () => {
  const setupNpm = (
    options: Partial<SetupNpmCommandOptions> = {},
  ): Promise<void> =>
    setupNpmCommandAction(
      {
        cwd: file("repo"),
        dryRun: false,
        workflow: "release.yml",
        ...options,
      },
      { logger: new SilentLogger("test", {}) },
    );

  const trustCall =
    "npm trust github @scope/new --repo=owner/repo --file=release.yml --allow-publish --allow-stage-publish --yes";

  it("reserves the name with an empty package, then trusts the workflow", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    await setupNpm();
    expect(calls()).toEqual(["npm stage publish --access=public", trustCall]);
    expect(JSON.parse(readFileSync(file("staged.json"), "utf8"))).toEqual({
      name: "@scope/new",
      version: "0.0.0",
      repository: {
        type: "git",
        url: "https://github.com/owner/repo.git",
        directory: "packages/new",
      },
    });
  });

  it("only trusts the workflow when the name is reserved", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"], "@scope/new": ["0.0.0-stage"] });
    await setupNpm();
    expect(calls()).toEqual([trustCall]);
  });

  it("does nothing without a new package, or with --dry-run", async () => {
    publishedOnNpm({ a: ["1.0.0"] });
    await setupNpm();
    writeNewPackage();
    await setupNpm({ dryRun: true });
    expect(calls()).toEqual([]);
  });

  it("does not trust the workflow when the name is refused", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    failOn("stage");
    await expect(setupNpm()).rejects.toThrow(
      "@scope/new: its name could not be reserved.",
    );
    expect(calls()).toHaveLength(1);
  });

  it("stops before anything without an npm session or a GitHub url", async () => {
    writeNewPackage();
    publishedOnNpm({ a: ["1.0.0"] });
    failOn("whoami");
    await expect(setupNpm()).rejects.toThrow("npm login");
    vi.stubEnv("FAIL_ON", undefined);
    writePackage("repo/packages/new", { name: "@scope/new", version: "0.0.0" });
    await expect(setupNpm()).rejects.toThrow("No repository URL");
    expect(calls()).toEqual([]);
  });
});
