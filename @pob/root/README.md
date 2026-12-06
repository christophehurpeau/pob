<h1 align="center">
  @pob/root
</h1>

<p align="center">
  root package
</p>

<p align="center">
  <a href="https://npmjs.org/package/@pob/root"><img src="https://img.shields.io/npm/v/@pob/root.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/@pob/root"><img src="https://img.shields.io/npm/dw/@pob/root.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/@pob/root"><img src="https://img.shields.io/node/v/@pob/root.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/@pob/root"><img src="https://img.shields.io/npm/types/@pob/root.svg?style=flat-square" alt="types"></a>
</p>

## Install

```bash
npm install --save @pob/root
```

## Usage

```bash
npx pob
```

## Claude Code hooks

pob registers these hooks in `.claude/settings.json`:

- `pob-claude-run-lint-staged` (PostToolUse on `Edit|Write|MultiEdit`) runs the lint-staged commands on the edited file.
- `pob-claude-rewrite-bash` (PreToolUse on `Bash`) rewrites commands to use the project's package manager and scripts. In a pnpm project, for example:

| Command                             | Runs as                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `npx eslint`                        | `{ pnpm run lint:oxlint && pnpm run lint:eslint; }`                         |
| `npx eslint src/a.ts tsconfig.json` | `{ pnpm exec oxlint src/a.ts && pnpm exec eslint src/a.ts tsconfig.json; }` |
| `npx eslint package.json`           | `pnpm exec eslint package.json`                                             |
| `npx eslint --print-config a.ts`    | `pnpm exec eslint --print-config a.ts`                                      |
| `npx vitest run src/a.test.ts`      | `pnpm test src/a.test.ts`                                                   |
| `npx tsc --noEmit`                  | `pnpm run tsc`                                                              |
| `npx prettier --write .`            | `pnpm run format` (when it runs oxfmt)                                      |
| `npm test`, `yarn run build`        | `pnpm test`, `pnpm run build`                                               |
| `npx rollup -c`                     | `pnpm exec rollup -c` (when it is installed)                                |

Like the lint-staged config, eslint runs on every file it is given, and oxlint is added for the files it supports (`.js`, `.ts`, `.jsx`, `.tsx` and their `c`/`m` variants, not `.d.ts`). With an option other than `--fix`, `--quiet` or `--max-warnings`, eslint runs alone.

`npx vitest` and `npx jest` run the `test` script only when it runs the same test runner. In a monorepo package whose test script delegates to the root, test paths run from the root package: `npx vitest run src/a.test.ts` in `packages/a` runs as `(cd ../.. && pnpm test packages/a/src/a.test.ts)`, so that the package filter of the script does not add the whole package.

Commands run through `env`, `timeout` or `command` are rewritten too. The package manager comes from `packageManager` or `devEngines.packageManager` in package.json, then from the lockfile. A command is left as is when the rewrite could change its meaning (dynamic arguments, a `cd` to a dynamic path, a command that does not parse).

`npx` of a package that is not installed asks for confirmation. This is a hint, not a guard: it misses commands it does not parse, such as `bash -c "npx …"` or `npx $PKG`.

To disable the rewrite, set `POB_CLAUDE_REWRITE_BASH=0` in the `env` of `.claude/settings.local.json`.

## Latest forced update for pob

[pob@9.7.2](https://github.com/christophehurpeau/pob/commit/4a64b1861d1339afe33e624e5db5f9d9fc009129)
