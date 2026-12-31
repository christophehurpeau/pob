# VS Code extensions

`app.type: "vscode-extension"` generates a VS Code extension (a theme is one too), published to the VS Code Marketplace and to Open VSX.

```json
{
  "project": { "type": "app", "packageManager": "pnpm", "ci": true },
  "app": { "type": "vscode-extension" },
  "build": { "typescript": true },
  "renovate": { "enable": true }
}
```

## What the repository provides

- `scripts.build`, when `build.typescript` is set: the production build, to `dist`. pob does not write it: an extension bundles its host code and, when it has one, its webview differently. A single entry is one command:

  ```
  esbuild src/extension.ts --bundle --platform=node --format=cjs --external:vscode --outfile=dist/extension.cjs
  ```

  `package.json` has `"type": "module"` like every app: a CommonJS bundle needs the `.cjs` extension, and `main` points to it.

- `files` in `package.json`: what the extension ships besides `package.json` and the readme (`dist`, the icon, themes...). vsce refuses a pattern matching no file. pob sets `["dist"]` when it is missing, adds `CHANGELOG.md` and `LICENSE` once they exist, and removes `.vscodeignore`: a denylist would have to exclude every file pob generates, and vsce refuses both together. Check with `vsce ls --no-dependencies`.
- `@types/vscode`, at the version of `engines.vscode`.
- With a webview, the DOM types: the generated `tsconfig.json` only loads the types of the extension host. A declaration file next to the webview code adds them to the program:

  ```ts
  /// <reference lib="dom" />
  /// <reference lib="dom.iterable" />
  ```

- Integration tests run by `vscode-test`, when there are some: bundled to `out`, outside of the `*.test.ts` files the unit test runner picks up. The push workflow does not run them.

## What pob generates

- `scripts.package`: `vsce package --no-dependencies`, with `--allow-star-activation` when `activationEvents` has `*`. The extension ships its bundle without `node_modules`.
- `scripts.vscode:prepublish`: runs `build`, vsce calls it before packaging.
- `tsconfig.json` type-checks `src` for the node version of VS Code's Electron (the maintenance LTS), without emitting.
- `.oxlintrc.json` resolves the `vscode` module, which only has types (`settings["import-js"].coreModules`), and extends `oxlint/vscode-extension.json`, which turns off `unicorn/require-post-message-target-origin`: the messaging api of a webview takes no target origin.
- `dist`, `out`, `.vscode-test` and `*.vsix` ignored by git, oxfmt, oxlint and eslint.
- The push workflow, as for every app, and the release workflow below.

## Release workflow

`.github/workflows/release.yml`, run by hand (`workflow_dispatch`) on `main`:

1. `version`: builds, then `pob-version` computes the version from the conventional commits, writes the changelog, tags and creates the GitHub release.
2. `publish`: packages the tag, publishes the `.vsix` to both registries and attaches it to the GitHub release. A separate job, so that "Re-run failed jobs" publishes without versioning again; both registries skip a version they already have.
3. `check-auth`, with the `dry-run` input only: signs in to the Marketplace and verifies the Open VSX token.

Repository setup:

| Name                                 | Kind             | Purpose                                                                                                                                                                                                                                                                                                          |
| ------------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUSH_DEPLOY_KEY`                    | secret           | deploy key with write access, pushes the release commit and the tag                                                                                                                                                                                                                                              |
| `marketplace`                        | environment      | of the `publish` and `check-auth` jobs: the Entra ID federated credential trusts `repo:<owner>/<repo>:environment:marketplace`                                                                                                                                                                                   |
| `AZURE_CLIENT_ID`, `AZURE_TENANT_ID` | variables        | Entra ID app whose identity is a member of the Marketplace publisher. The Marketplace no longer accepts personal access tokens: the job signs in with its OIDC token ([secure automated publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#secure-automated-publishing)) |
| `OVSX_PAT`                           | secret, optional | Open VSX token. Without it, `ovsx` uses trusted publishing: register the repository, `release.yml` and the `marketplace` environment as a [trusted publisher](https://open-vsx.org/user-settings/trusted-publishers) of the namespace                                                                            |
