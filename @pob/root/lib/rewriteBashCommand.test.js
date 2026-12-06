import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { rewriteBashCommand } from "./rewriteBashCommand.js";

const binPath = fileURLToPath(
  new URL("../bin/pob-claude-rewrite-bash.js", import.meta.url),
);

let root;

/** @param {string} dir @param {Record<string, string>} files */
const writeFiles = (dir, files) => {
  for (const [file, content] of Object.entries(files)) {
    const filePath = path.join(root, dir, file);
    mkdirSync(path.dirname(filePath), { recursive: true });
    writeFileSync(filePath, content);
  }
};

const pobScripts = {
  "lint:oxlint": "oxlint --quiet",
  "lint:eslint": "eslint --quiet .",
  format: "oxfmt",
  "format:check": "oxfmt --check .",
  test: "TZ=UTC vitest",
  tsc: "tsrs",
};

const bins = (...names) =>
  Object.fromEntries(names.map((name) => [`node_modules/.bin/${name}`, ""]));

/** @param {string} dir @param {string} lockfile @param {Record<string, string>} [scripts] */
const project = (dir, lockfile, scripts = pobScripts) =>
  writeFiles(dir, {
    "package.json": JSON.stringify({ name: dir, scripts }),
    [lockfile]: "",
    ...bins("eslint", "oxlint", "vitest", "tsc", "oxfmt", "rollup"),
  });

beforeAll(() => {
  root = mkdtempSync(path.join(os.tmpdir(), "pob-rewrite-bash-"));
  project("pnpm", "pnpm-lock.yaml");
  writeFiles("pnpm", { "src/.keep": "" });
  project("yarn", "yarn.lock");
  project("npm", "package-lock.json");
  project("bun", "bun.lock");
  project("no-scripts", "pnpm-lock.yaml", {});
  writeFiles("no-oxlint", {
    "package.json": JSON.stringify({ scripts: { test: "jest" } }),
    "pnpm-lock.yaml": "",
    ...bins("eslint", "jest"),
  });
  writeFiles("corepack", {
    "package.json": JSON.stringify({
      packageManager: "yarn@4.9.0",
      scripts: pobScripts,
    }),
    "pnpm-lock.yaml": "",
  });
  writeFiles("prettier", {
    "package.json": JSON.stringify({
      scripts: { format: "prettier --write ." },
    }),
    "pnpm-lock.yaml": "",
    ...bins("prettier"),
  });
  writeFiles("monorepo", {
    "package.json": JSON.stringify({ scripts: pobScripts }),
    "pnpm-lock.yaml": "",
    ...bins("eslint", "oxlint", "vitest"),
    "packages/a/package.json": JSON.stringify({
      scripts: { test: "pnpm run --dir '../..' test -- 'packages/a'" },
    }),
    "packages/a/src/a.test.ts": "",
    "packages/a/src/a b.test.ts": "",
    "packages/b/package.json": JSON.stringify({ scripts: {} }),
    "packages/c/package.json": JSON.stringify({
      scripts: { test: "echo no tests" },
    }),
    "packages/d/package.json": JSON.stringify({
      scripts: {
        test: "pnpm run lint && pnpm run test:unit",
        "test:unit": "vitest -c vitest.unit.ts",
      },
    }),
    "packages/d/src/a.test.ts": "",
  });
  writeFiles("oxlint-only", {
    "package.json": JSON.stringify({ scripts: pobScripts }),
    "pnpm-lock.yaml": "",
    ...bins("oxlint"),
  });
  writeFiles("test-chain", {
    "package.json": JSON.stringify({
      scripts: { test: "vitest run && tsc --noEmit" },
    }),
    "pnpm-lock.yaml": "",
    ...bins("vitest"),
  });
  writeFiles("test-pipe", {
    "package.json": JSON.stringify({
      scripts: { test: "vitest run | tee out.log" },
    }),
    "pnpm-lock.yaml": "",
    ...bins("vitest"),
  });
  writeFiles("npm-init", {
    "package.json": JSON.stringify({
      scripts: { test: 'echo "Error: no test specified" && exit 1' },
    }),
    "pnpm-lock.yaml": "",
    ...bins("vitest"),
  });
});

afterAll(() => {
  rmSync(root, { recursive: true, force: true });
});

/** @param {string} command @param {string} [dir] */
const rewrite = (command, dir = "pnpm") =>
  rewriteBashCommand(command, {
    cwd: path.join(root, dir),
    home: path.join(root, "home"),
  });

/** @param {string} command @param {string} [dir] */
const rewritten = (command, dir) => rewrite(command, dir).command;

describe("eslint", () => {
  const wholePackage = "{ pnpm run lint:oxlint && pnpm run lint:eslint; }";

  it.each([
    ["npx eslint", wholePackage],
    ["npx eslint .", wholePackage],
    ["pnpm exec eslint", wholePackage],
    ["pnpm dlx eslint", wholePackage],
    ["pnpx eslint", wholePackage],
    ["pnpm eslint", wholePackage],
    ["eslint", wholePackage],
    ["./node_modules/.bin/eslint", wholePackage],
    ["node_modules/.bin/eslint", wholePackage],
    ["npx --yes eslint", wholePackage],
    [
      "npx eslint src/a.ts --fix",
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern --fix src/a.ts && pnpm exec eslint src/a.ts --fix; }",
    ],
    [
      "npx eslint --fix",
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern --fix && pnpm exec eslint --fix; }",
    ],
    [
      "npx eslint src",
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern src && pnpm exec eslint src; }",
    ],
    [
      "npx eslint --max-warnings 0 src/a.mts",
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern --max-warnings 0 src/a.mts && pnpm exec eslint --max-warnings 0 src/a.mts; }",
    ],
    ["npx eslint package.json", "pnpm exec eslint package.json"],
    [
      "npx eslint --fix packages/a/package.json tsconfig.json",
      "pnpm exec eslint --fix packages/a/package.json tsconfig.json",
    ],
    ["npx eslint src/a.d.ts", "pnpm exec eslint src/a.d.ts"],
    [
      "npx eslint --fix package.json src/a.ts",
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern --fix src/a.ts && pnpm exec eslint --fix package.json src/a.ts; }",
    ],
  ])("pnpm: %s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });

  it.each([
    [
      "npx eslint -c eslint.config.js src",
      "pnpm exec eslint -c eslint.config.js src",
    ],
    [
      "npx eslint --print-config src/a.ts",
      "pnpm exec eslint --print-config src/a.ts",
    ],
    [
      'npx eslint --rule "import-x/no-cycle: error" src/a.ts',
      'pnpm exec eslint --rule "import-x/no-cycle: error" src/a.ts',
    ],
    [
      "npx eslint --max-warnings x src",
      "pnpm exec eslint --max-warnings x src",
    ],
    ['npx eslint "$FILE"', 'pnpm exec eslint "$FILE"'],
    ['npx eslint "src/**/*.ts"', 'pnpm exec eslint "src/**/*.ts"'],
    ["pnpm exec eslint --ext .ts src", "pnpm exec eslint --ext .ts src"],
    ["eslint --version", "eslint --version"],
  ])("runs eslint alone with its own options: %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });

  it("lints the current directory below the package root", () => {
    expect(rewritten("cd src && npx eslint .")).toBe(
      "cd src && { pnpm exec oxlint --no-error-on-unmatched-pattern . && pnpm exec eslint .; }",
    );
    expect(rewritten("cd src && npx eslint")).toBe(
      "cd src && { pnpm exec oxlint --no-error-on-unmatched-pattern && pnpm exec eslint; }",
    );
  });

  it("asks when eslint is not installed", () => {
    const result = rewrite("npx eslint src/a.ts", "oxlint-only");
    expect(result.command).toBe("npx eslint src/a.ts");
    expect(result.askReasons).toHaveLength(1);
    expect(rewrite("npx eslint", "oxlint-only").askReasons).toHaveLength(1);
  });

  it("only changes the runner after assignments and wrappers", () => {
    expect(rewritten("CI=1 npx eslint src/a.ts")).toBe(
      "CI=1 pnpm exec eslint src/a.ts",
    );
    expect(rewritten("CI=1 npx eslint")).toBe("CI=1 pnpm exec eslint");
    expect(rewritten("timeout 60 npx eslint src/a.ts")).toBe(
      "timeout 60 pnpm exec eslint src/a.ts",
    );
    expect(rewritten("command npx eslint src/a.ts")).toBe(
      "command pnpm exec eslint src/a.ts",
    );
  });

  it.each([
    [
      "yarn",
      "{ yarn run lint:oxlint && yarn run lint:eslint; }",
      "{ yarn oxlint --no-error-on-unmatched-pattern src/a.ts && yarn eslint src/a.ts; }",
    ],
    [
      "npm",
      "{ npm run lint:oxlint && npm run lint:eslint; }",
      "{ npx --no-install oxlint --no-error-on-unmatched-pattern src/a.ts && npx --no-install eslint src/a.ts; }",
    ],
    [
      "bun",
      "{ bun run lint:oxlint && bun run lint:eslint; }",
      "{ bun run oxlint --no-error-on-unmatched-pattern src/a.ts && bun run eslint src/a.ts; }",
    ],
  ])("%s", (dir, wholeProject, withPaths) => {
    expect(rewritten("npx eslint", dir)).toBe(wholeProject);
    expect(rewritten("npx eslint src/a.ts", dir)).toBe(withPaths);
  });

  it("runs the binaries without the scripts", () => {
    expect(rewritten("npx eslint", "no-scripts")).toBe(
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern && pnpm exec eslint; }",
    );
  });

  it("keeps eslint alone when oxlint is not installed", () => {
    expect(rewritten("npx eslint src", "no-oxlint")).toBe(
      "pnpm exec eslint src",
    );
    expect(rewritten("pnpm exec eslint src", "no-oxlint")).toBe(
      "pnpm exec eslint src",
    );
  });
});

describe("oxlint", () => {
  it.each([
    ["npx oxlint", "pnpm run lint:oxlint"],
    ["npx oxlint src", "pnpm exec oxlint src"],
    ["pnpm exec oxlint src", "pnpm exec oxlint src"],
    ["oxlint src", "oxlint src"],
  ])("%s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });
});

describe("test runners", () => {
  it.each([
    ["npx vitest", "pnpm test"],
    ["npx vitest run", "pnpm test"],
    ["npx vitest run src/a.test.ts", "pnpm test src/a.test.ts"],
    ["npx vitest src/a.test.ts -t name", "pnpm test src/a.test.ts -t name"],
    ['npx vitest run "src/a b.test.ts"', 'pnpm test "src/a b.test.ts"'],

    ["pnpm exec vitest run", "pnpm test"],
    ["vitest run", "pnpm test"],
    ["npx vitest bench", "pnpm exec vitest bench"],
    ["npx vitest watch", "pnpm exec vitest watch"],
  ])("pnpm: %s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });

  it.each([
    ["npm", "npm test -- src/a.test.ts"],
    ["yarn", "yarn test src/a.test.ts"],
    ["bun", "bun run test src/a.test.ts"],
  ])("%s", (dir, expected) => {
    expect(rewritten("npx vitest run src/a.test.ts", dir)).toBe(expected);
  });

  it("only uses a test script that runs the same runner", () => {
    expect(rewritten("npx jest src/a.test.ts", "no-oxlint")).toBe(
      "pnpm test src/a.test.ts",
    );
    expect(rewritten("pnpm exec jest --runInBand", "no-oxlint")).toBe(
      "pnpm test --runInBand",
    );
    expect(rewritten("npx jest --runInBand")).toBe("npx jest --runInBand");
    expect(rewritten("npx vitest run src/a.test.ts", "npm-init")).toBe(
      "pnpm exec vitest run src/a.test.ts",
    );
    expect(rewritten("cd packages/c && npx vitest run", "monorepo")).toBe(
      "cd packages/c && pnpm exec vitest run",
    );
    expect(rewritten("npx vitest run src/a.test.ts", "test-pipe")).toBe(
      "pnpm exec vitest run src/a.test.ts",
    );
    expect(rewritten("npx vitest run src/a.test.ts", "test-chain")).toBe(
      "pnpm exec vitest run src/a.test.ts",
    );
    expect(
      rewritten("npx vitest run src/a.test.ts", "monorepo/packages/d"),
    ).toBe("pnpm exec vitest run src/a.test.ts");
  });

  it("uses the package test script in a monorepo", () => {
    expect(rewritten("cd packages/a && npx vitest run", "monorepo")).toBe(
      "cd packages/a && pnpm test",
    );
    expect(rewritten("cd packages/a && npx vitest -t name", "monorepo")).toBe(
      "cd packages/a && pnpm test -t name",
    );
  });

  it("runs paths from the root when the package script delegates to it", () => {
    expect(
      rewritten("cd packages/a && npx vitest run src/a.test.ts", "monorepo"),
    ).toBe("cd packages/a && (cd ../.. && pnpm test packages/a/src/a.test.ts)");
    expect(
      rewritten(
        'npx vitest run "src/a b.test.ts" -t name',
        "monorepo/packages/a",
      ),
    ).toBe("(cd ../.. && pnpm test 'packages/a/src/a b.test.ts' -t name)");
    expect(rewritten("npx vitest run src", "monorepo/packages/a")).toBe(
      "(cd ../.. && pnpm test packages/a/src)",
    );
  });

  it("leaves filters that are not paths in a delegating package", () => {
    expect(rewritten("npx vitest run claude", "monorepo/packages/a")).toBe(
      "npx vitest run claude",
    );
    expect(
      rewritten("FOO=1 npx vitest run src/a.test.ts", "monorepo/packages/a"),
    ).toBe("FOO=1 pnpm exec vitest run src/a.test.ts");
    expect(
      rewritten(
        "timeout 120 npx vitest run src/a.test.ts",
        "monorepo/packages/a",
      ),
    ).toBe("timeout 120 pnpm exec vitest run src/a.test.ts");
  });

  it("runs the binary without a test script", () => {
    expect(rewritten("cd packages/b && npx vitest run", "monorepo")).toBe(
      "cd packages/b && pnpm exec vitest run",
    );
  });
});

describe("tsc", () => {
  it.each([
    ["npx tsc", "pnpm run tsc"],
    ["npx tsc --noEmit", "pnpm run tsc"],
    ["npx tsc -b", "pnpm run tsc"],
    ["npx tsc --init", "pnpm exec tsc --init"],
    ["tsc --showConfig", "tsc --showConfig"],
  ])("%s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });
});

describe("prettier", () => {
  it.each([
    ["npx prettier --write .", "pnpm run format"],
    ["npx prettier --check .", "pnpm run format:check"],
    ["npx prettier --write src/a.ts", "pnpm exec oxfmt src/a.ts"],
    ["npx prettier --check src/a.ts", "pnpm exec oxfmt --check src/a.ts"],
    ["npx prettier --list-different .", "npx prettier --list-different ."],
  ])("%s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });

  it("keeps prettier when the project formats with it", () => {
    expect(rewritten("npx prettier --write .", "prettier")).toBe(
      "pnpm exec prettier --write .",
    );
  });
});

describe("package manager", () => {
  it.each([
    ["npm test", "pnpm test"],
    ["npm t", "pnpm test"],
    ["npm run lint:oxlint", "pnpm run lint:oxlint"],
    ["npm run test -- src/a.test.ts", "pnpm test src/a.test.ts"],
    ["yarn test", "pnpm test"],
    ["yarn tsc", "pnpm run tsc"],
    ["yarn run format", "pnpm run format"],
    ["bun run format", "pnpm run format"],
    ["pnpm run format", "pnpm run format"],
    ["npm install", "npm install"],
    ["yarn add foo", "yarn add foo"],
    ["npm run unknown", "npm run unknown"],
  ])("pnpm: %s → %s", (command, expected) => {
    expect(rewritten(command)).toBe(expected);
  });

  it("adds `--` for npm", () => {
    expect(rewritten("pnpm run format src", "npm")).toBe(
      "npm run format -- src",
    );
  });

  it("reads packageManager before lockfiles", () => {
    expect(rewritten("npm test", "corepack")).toBe("yarn test");
  });
});

describe("other binaries", () => {
  it("execs installed binaries", () => {
    expect(rewritten("npx rollup -c")).toBe("pnpm exec rollup -c");
    expect(rewritten("pnpm dlx rollup -c")).toBe("pnpm exec rollup -c");
    expect(rewritten("pnpm exec rollup -c")).toBe("pnpm exec rollup -c");
    expect(rewritten("npx rollup -c", "npm")).toBe("npx rollup -c");
  });

  it("asks before downloading a binary", () => {
    const result = rewrite("npx cowsay hello");
    expect(result.command).toBe("npx cowsay hello");
    expect(result.askReasons).toEqual([
      "`cowsay` is not installed in the project: the command downloads and runs it.",
    ]);
  });

  it("asks before downloading a pinned version", () => {
    const result = rewrite("npx eslint@8 .");
    expect(result.command).toBe("npx eslint@8 .");
    expect(result.askReasons).toHaveLength(1);
  });

  it("leaves npx --package alone", () => {
    expect(rewrite("npx -p foo bar")).toEqual({
      command: "npx -p foo bar",
      rewrites: [],
      askReasons: [],
    });
  });
});

describe("shell structure", () => {
  it("keeps assignments, redirections and pipes", () => {
    expect(
      rewritten(
        'cd packages/a && FOO=1 npx vitest run "src/a b.test.ts" 2>&1 | head -20',
        "pnpm",
      ),
    ).toBe(
      'cd packages/a && FOO=1 pnpm test "src/a b.test.ts" 2>&1 | head -20',
    );
  });

  it("rewrites each command of a list", () => {
    const result = rewrite("npx oxlint src; npm test && npx tsc");
    expect(result.command).toBe(
      "pnpm exec oxlint src; pnpm test && pnpm run tsc",
    );
    expect(result.rewrites).toEqual([
      { from: "npx oxlint src", to: "pnpm exec oxlint src" },
      { from: "npm test", to: "pnpm test" },
      { from: "npx tsc", to: "pnpm run tsc" },
    ]);
  });

  it("rewrites command substitutions", () => {
    expect(rewritten("echo $(npx tsc)")).toBe("echo $(pnpm run tsc)");
    expect(rewritten("echo `npx tsc`")).toBe("echo `pnpm run tsc`");
  });

  it("leaves strings and heredocs", () => {
    expect(rewritten('echo "npx vitest"')).toBe('echo "npx vitest"');
    const heredoc = "cat <<'EOF'\nnpx vitest\nEOF";
    expect(rewritten(heredoc)).toBe(heredoc);
  });

  it("groups a split command", () => {
    expect(rewritten("npx eslint package.json a.ts | head")).toBe(
      "{ pnpm exec oxlint --no-error-on-unmatched-pattern a.ts && pnpm exec eslint package.json a.ts; } | head",
    );
    expect(rewritten("FOO=1 npx eslint package.json a.ts")).toBe(
      "FOO=1 pnpm exec eslint package.json a.ts",
    );
  });

  it("rewrites commands run by env, timeout and command", () => {
    expect(rewritten("env CI=1 npx vitest run")).toBe("env CI=1 pnpm test");
    expect(rewritten("timeout 120 npx vitest run src/a.test.ts")).toBe(
      "timeout 120 pnpm test src/a.test.ts",
    );
    expect(rewritten("timeout -s KILL 5m npx tsc")).toBe(
      "timeout -s KILL 5m pnpm run tsc",
    );
    expect(rewritten("command npx tsc")).toBe("command pnpm run tsc");
    expect(rewritten("env CI=1 timeout 5 npm test")).toBe(
      "env CI=1 timeout 5 pnpm test",
    );
  });

  it("leaves wrappers it cannot read", () => {
    expect(rewritten("env -i npx tsc")).toBe("env -i npx tsc");
    expect(rewritten("timeout --unknown 5 npx tsc")).toBe(
      "timeout --unknown 5 npx tsc",
    );
  });

  it("leaves redirections between arguments", () => {
    expect(rewritten("npx vitest 2>&1 src")).toBe("npx vitest 2>&1 src");
  });

  it("follows cd", () => {
    expect(rewritten("cd ../yarn && npm test")).toBe("cd ../yarn && yarn test");
    expect(rewritten("(cd ../yarn && npm test) && npm test")).toBe(
      "(cd ../yarn && yarn test) && pnpm test",
    );
    expect(rewritten("cd ../yarn | true; npm test")).toBe(
      "cd ../yarn | true; pnpm test",
    );
  });

  it("stops after a dynamic cd", () => {
    expect(rewritten('cd "$DIR" && npm test')).toBe('cd "$DIR" && npm test');
    expect(rewritten("cd - && npm test")).toBe("cd - && npm test");
    expect(rewritten("if true; then cd ../yarn; fi; npm test")).toBe(
      "if true; then cd ../yarn; fi; npm test",
    );
  });

  it("does nothing outside a project", () => {
    expect(rewritten("npm test", "home")).toBe("npm test");
  });

  it("leaves commands that do not parse", () => {
    expect(rewritten("npm test && (")).toBe("npm test && (");
  });

  it("skips commands without a keyword", () => {
    expect(rewrite("ls -la")).toEqual({
      command: "ls -la",
      rewrites: [],
      askReasons: [],
    });
  });
});

describe("bin", () => {
  /** @param {object} input @param {Record<string, string>} [env] */
  const runBin = (input, env = {}) => {
    const baseEnv = { ...process.env };
    delete baseEnv.POB_CLAUDE_REWRITE_BASH;
    const result = spawnSync(process.execPath, [binPath], {
      input: JSON.stringify(input),
      encoding: "utf8",
      env: { ...baseEnv, ...env },
    });
    expect(result.status).toBe(0);
    return result.stdout ? JSON.parse(result.stdout) : undefined;
  };

  // Claude Code hook input uses snake_case keys.
  /* oxlint-disable eslint-js/camelcase */
  const bashInput = (command) => ({
    tool_name: "Bash",
    tool_input: { command, description: "Run tests" },
    cwd: path.join(root, "pnpm"),
  });

  it("returns the rewritten input", () => {
    expect(runBin(bashInput("npx vitest run src/a.test.ts"))).toEqual({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        updatedInput: {
          command: "pnpm test src/a.test.ts",
          description: "Run tests",
        },
        additionalContext:
          "pob rewrote this command to use the project's package manager and scripts:\n- `npx vitest run src/a.test.ts` → `pnpm test src/a.test.ts`",
      },
    });
  });

  it("asks before downloading", () => {
    expect(runBin(bashInput("npx cowsay hello"))).toEqual({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason:
          "`cowsay` is not installed in the project: the command downloads and runs it.",
      },
    });
  });

  it("outputs nothing when there is nothing to rewrite", () => {
    expect(runBin(bashInput("ls"))).toBeUndefined();
    expect(
      runBin({ tool_name: "Read", tool_input: {}, cwd: root }),
      /* oxlint-enable eslint-js/camelcase */
    ).toBeUndefined();
  });

  it("can be disabled", () => {
    expect(
      runBin(bashInput("npm test"), { POB_CLAUDE_REWRITE_BASH: "0" }),
    ).toBeUndefined();
  });

  it("never fails", () => {
    const result = spawnSync(process.execPath, [binPath], {
      input: "not json",
      encoding: "utf8",
    });
    expect(result.status).toBe(0);
    expect(result.stdout).toBe("");
  });
});
