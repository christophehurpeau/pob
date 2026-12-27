<h3 align="center">
  @pob/version
</h3>

<p align="center">
  versionning using conventional commits
</p>

## Install

```bash
yarn add --dev @pob/version conventional-changelog-conventionalcommits
```

## Usage

```bash
yarn @pob/version version --help
```

## Options

`--bump-dependents-highest-as` is for updates in dependent packages. In a monorepo, when a package B has a peer dependency on package A, if A is updated with a breaking change (major), but B has no changes, B will be updated with this option. Sometimes, a major in A should update B with patch or minor. Sometimes, it should also be a major as it also breaks things for B. The default is `major`. If A is `minor` and the value is `major`, B will be updated as `minor`.

`--release-assets <glob>` attaches files to each release created by `--create-release=github`. The glob is relative to the released workspace; `%v` is replaced by the new version and `%s` by the new tag, e.g. `--release-assets '.release/%v/*'`. The files must exist before the commit (build them in a `version` lifecycle script, or before running `pob-version`): if a glob matches no file, nothing is committed, tagged or pushed. Keep the assets directory in `.gitignore`, or they get committed with the release.

`--create-release=github` creates releases with the `gh` CLI and requires `GH_TOKEN` by default. Locally, `--gh-session` uses the `gh` CLI session instead (checked with `gh auth status`, run `gh auth login` first). `gh` may still use a token from the environment: see [`gh help environment`](https://cli.github.com/manual/gh_help_environment).

## Publish

`pob-version publish` publishes to npm the public packages of a pnpm repository, in the versions npm does not have. It is what the release workflow of pob runs, with `--provenance`.

A workflow publishes through a [trusted publisher](https://docs.npmjs.com/trusted-publishers), which can only be set on a package that exists on npm. For a new package, a maintainer logged in to npm runs this once, on their computer:

```bash
pnpm exec pob-version setup-npm
```

For each public package npm has no version of, it reserves the name, by [staging](https://docs.npmjs.com/staged-publishing) an empty package, then trusts `release.yml` (`--workflow` for another file) of the repository in its `package.json`. The empty package needs no approval. `--dry-run` prints what would be set up. It takes npm 11.15 or later.

When it was forgotten, the release publishes the other packages, then fails and names the new one: run `setup-npm`, then the release again with `publish-only`.

## Example with Github Action, for a simple repository

```yml
name: Release
on:
  workflow_dispatch:
    inputs:
      dry-run:
        description: "Dry run"
        required: true
        type: boolean
        default: false

permissions:
  id-token: write # Required for OIDC
  contents: write # Required to create release

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - name: Enable Corepack
        run: corepack enable

      - uses: actions/setup-node@v7
        with:
          node-version: 26

      - name: Install Dependencies
        run: yarn install --immutable --immutable-cache

      - name: New version (dry run)
        if: github.ref == 'refs/heads/main' && inputs.dry-run
        run: yarn pob-version --dry-run

      - name: Configure Git user
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        run: |
          git config --global user.name 'github-actions[bot]'
          git config --global user.email 'github-actions[bot]@users.noreply.github.com'

      - name: New version
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        run: |
          yarn pob-version --create-release=github  -m 'chore: release %v [skip ci]'
        env:
          HUSKY: 0
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          YARN_ENABLE_IMMUTABLE_INSTALLS: false

      - name: Publish to npm
        run: |
          if [ -z "$NODE_AUTH_TOKEN" ]; then
            echo "Missing env variable NODE_AUTH_TOKEN"
            exit 1
          fi
          echo >> ./.yarnrc.yml
          echo "npmAuthToken: $NODE_AUTH_TOKEN" >> ./.yarnrc.yml
          yarn npm publish
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## Example with Github Action, for a monorepo

```yml
name: Release
on:
  workflow_dispatch:
    inputs:
      dry-run:
        description: "Dry run"
        required: true
        type: boolean
        default: false
      bump-dependents-highest-as:
        description: "Bump dependents highest as"
        required: false
        type: choice
        options:
          - major
          - minor
          - patch
        default: "major"

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - name: Enable Corepack
        run: corepack enable

      - uses: actions/setup-node@v3
        with:
          node-version: 26

      - name: Install Dependencies
        run: yarn install --immutable --immutable-cache

      - name: New version (dry run)
        if: github.ref == 'refs/heads/main' && inputs.dry-run
        run: yarn pob-version --dry-run --bump-dependents-highest-as=${{ inputs.bump-dependents-highest-as }}
      - name: Configure Git user
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        run: |
          git config --global user.name 'github-actions[bot]'
          git config --global user.email 'github-actions[bot]@users.noreply.github.com'

      - name: New version
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        run: |
          yarn pob-version --create-release=github  --bump-dependents-highest-as=${{ inputs.bump-dependents-highest-as }} -m 'chore: release [skip ci]\n\n%t'
        env:
          HUSKY: 0
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          YARN_ENABLE_IMMUTABLE_INSTALLS: false

      - name: Publish to npm
        run: |
          if [ -z "$NODE_AUTH_TOKEN" ]; then
            echo "Missing env variable NODE_AUTH_TOKEN"
            exit 1
          fi
          echo >> ./.yarnrc.yml
          echo "npmAuthToken: $NODE_AUTH_TOKEN" >> ./.yarnrc.yml
          yarn workspaces foreach --parallel --no-private npm publish --tolerate-republish
        if: github.ref == 'refs/heads/main' && !inputs.dry-run
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```
