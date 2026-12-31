# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [43.7.0](https://github.com/christophehurpeau/pob/compare/pob%4043.6.0...pob%4043.7.0) (2026-12-31)

### Features

* **pob:** build the expo apps only in the build job of the ci ([#3104](https://github.com/christophehurpeau/pob/issues/3104))
* **pob:** require pnpm 12.21 or later ([#3106](https://github.com/christophehurpeau/pob/issues/3106))

## [43.6.0](https://github.com/christophehurpeau/pob/compare/pob%4043.5.0...pob%4043.6.0) (2026-12-31)

### Features

* **pob:** add electron app type

### Bug Fixes

* **pob:** no index fields without an index entry, no expo-router page in apps without it ([#3103](https://github.com/christophehurpeau/pob/issues/3103))
* **pob:** report every commit of main to reviewtools

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [43.5.0](https://github.com/christophehurpeau/pob/compare/pob%4043.4.0...pob%4043.5.0) (2026-12-31)

### Features

* **deps:** update dependency oxfmt to v0.85.0 ([#3095](https://github.com/christophehurpeau/pob/issues/3095))
* **pob:** require resolved conversations to merge into main ([#3100](https://github.com/christophehurpeau/pob/issues/3100))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [43.4.0](https://github.com/christophehurpeau/pob/compare/pob%4043.3.1...pob%4043.4.0) (2026-12-30)

### Bug Fixes

* **pob,root:** stop the @pob/root update workflow from looping ([#3091](https://github.com/christophehurpeau/pob/issues/3091))
* **pob:** measure cli packages and bun repositories with reviewtools ([#3082](https://github.com/christophehurpeau/pob/issues/3082))

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [43.3.1](https://github.com/christophehurpeau/pob/compare/pob%4043.3.0...pob%4043.3.1) (2026-12-27)

### Bug Fixes

* **pob:** leave the async routes of expo-router to the app ([#3080](https://github.com/christophehurpeau/pob/issues/3080))
* **pob:** write the coverage of the reviewtools workflow where it is read ([#3081](https://github.com/christophehurpeau/pob/issues/3081))

## [43.3.0](https://github.com/christophehurpeau/pob/compare/pob%4043.2.0...pob%4043.3.0) (2026-12-27)

### Features

* **pob:** audit the dependencies in the reviewtools workflow ([#3079](https://github.com/christophehurpeau/pob/issues/3079))

Version bump for dependency: @pob/root


## [43.2.0](https://github.com/christophehurpeau/pob/compare/pob%4043.1.0...pob%4043.2.0) (2026-12-27)

### Features

* **pob:** measure the pull requests with reviewtools ([#3078](https://github.com/christophehurpeau/pob/issues/3078))

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [43.1.0](https://github.com/christophehurpeau/pob/compare/pob%4043.0.1...pob%4043.1.0) (2026-12-27)

### Features

* **pob:** exempt from the release age only the own packages a repository installs ([#3075](https://github.com/christophehurpeau/pob/issues/3075))

## [43.0.1](https://github.com/christophehurpeau/pob/compare/pob%4043.0.0...pob%4043.0.1) (2026-12-27)

Version bump for dependency: @pob/root


## [43.0.0](https://github.com/christophehurpeau/pob/compare/pob%4042.2.0...pob%4043.0.0) (2026-12-27)

### ⚠ BREAKING CHANGES

* **pob:** `documentation: true` no longer runs typedoc. It builds the
  markdown pages of `website/` with rspress. pob creates the home page only:
  write the pages, or `docs:check` fails on the exports they do not name.

### Features

* **pob,version:** set up new packages on npm, and publish the others without them ([#3071](https://github.com/christophehurpeau/pob/issues/3071))
* **pob:** adapt expo apps to SDK-58 ([#3067](https://github.com/christophehurpeau/pob/issues/3067))
* **pob:** add lib.sideEffects for packages that act on import
* **pob:** build a documentation site instead of typedoc, and maintain published skills
* **pob:** check the lockfile is deduplicated in lint-staged and CI ([#3069](https://github.com/christophehurpeau/pob/issues/3069))

### Bug Fixes

* **pob:** override the vulnerable parse5 of the documentation site
* **pob:** remove deprecated dedupePeerDependents from pnpm-workspace.yaml

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [42.2.0](https://github.com/christophehurpeau/pob/compare/pob%4042.1.0...pob%4042.2.0) (2026-12-25)

### Features

* **pob:** fail when the root holds several lockfiles ([#3062](https://github.com/christophehurpeau/pob/issues/3062))
* **pob:** ignore Claude Code worktrees in oxlint, oxfmt, eslint and vitest ([#3064](https://github.com/christophehurpeau/pob/issues/3064))
* **pob:** publish-only input in the release workflow
* **pob:** stop generating the tsc:go script ([#3063](https://github.com/christophehurpeau/pob/issues/3063))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [42.1.0](https://github.com/christophehurpeau/pob/compare/pob%4042.0.1...pob%4042.1.0) (2026-12-25)

### Features

* **pob:** tsconfigInclude in pob.json ([#3059](https://github.com/christophehurpeau/pob/issues/3059))
* **pob:** upgrade expo apps to SDK 58

### Bug Fixes

* **pob:** drop obsolete browserslist queries ([#3061](https://github.com/christophehurpeau/pob/issues/3061))
* **pob:** give each entry its own run plugin in an app rollup config ([#3060](https://github.com/christophehurpeau/pob/issues/3060))
* **pob:** migrate an entry's own node envs older than the supported LTS ([#3056](https://github.com/christophehurpeau/pob/issues/3056))
* **pob:** write the clean and watch scripts of libraries with the package manager ([#3058](https://github.com/christophehurpeau/pob/issues/3058))

Version bump for dependency: @pob/root


## [42.0.1](https://github.com/christophehurpeau/pob/compare/pob%4042.0.0...pob%4042.0.1) (2026-12-25)

### Bug Fixes

* **pob:** keep the package's exclusions in published files, exclude stories ([#3055](https://github.com/christophehurpeau/pob/issues/3055))

## [42.0.0](https://github.com/christophehurpeau/pob/compare/pob%4041.8.0...pob%4042.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

### Features

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))
* **pob:** generate the varlock setup of node apps ([#3054](https://github.com/christophehurpeau/pob/issues/3054))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.8.0](https://github.com/christophehurpeau/pob/compare/pob%4041.7.0...pob%4041.8.0) (2026-12-25)

### Features

* **pob:** ignore .env files in generated node app gitignore ([#3053](https://github.com/christophehurpeau/pob/issues/3053))
* **pob:** install only the Playwright headless shell in CI ([#3052](https://github.com/christophehurpeau/pob/issues/3052))

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.7.0](https://github.com/christophehurpeau/pob/compare/pob%4041.6.1...pob%4041.7.0) (2026-12-25)

### Features

* **deps:** update dependency oxfmt to v0.84.0 ([#3043](https://github.com/christophehurpeau/pob/issues/3043))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [41.6.1](https://github.com/christophehurpeau/pob/compare/pob%4041.6.0...pob%4041.6.1) (2026-12-20)

### Bug Fixes

* **pob:** rebase the root oxlint overrides copied in a workspace config on the workspace ([#3032](https://github.com/christophehurpeau/pob/issues/3032))
* **pob:** require a status check only once its workflow is on the protected branch ([#3031](https://github.com/christophehurpeau/pob/issues/3031))

## [41.6.0](https://github.com/christophehurpeau/pob/compare/pob%4041.5.4...pob%4041.6.0) (2026-12-20)

### Bug Fixes

* **pob:** use @types/node 24 instead of 22 while engines admit 22 ([#3030](https://github.com/christophehurpeau/pob/issues/3030))

Version bump for dependency: @pob/root


## [41.5.4](https://github.com/christophehurpeau/pob/compare/pob%4041.5.3...pob%4041.5.4) (2026-12-20)

### Bug Fixes

* **pob:** typecheck the react native storybook in .rnstorybook ([#3028](https://github.com/christophehurpeau/pob/issues/3028))

## [41.5.3](https://github.com/christophehurpeau/pob/compare/pob%4041.5.2...pob%4041.5.3) (2026-12-20)

### Bug Fixes

* **pob:** ignore in a workspace .oxlintrc.json what the root one ignores ([#3026](https://github.com/christophehurpeau/pob/issues/3026))
* **pob:** keep the root oxlint overrides over the react configs in a workspace ([#3027](https://github.com/christophehurpeau/pob/issues/3027))

## [41.5.2](https://github.com/christophehurpeau/pob/compare/pob%4041.5.1...pob%4041.5.2) (2026-12-20)

### Bug Fixes

* **pob:** keep a repository's higher pnpm floor ([#3021](https://github.com/christophehurpeau/pob/issues/3021))

## [41.5.1](https://github.com/christophehurpeau/pob/compare/pob%4041.5.0...pob%4041.5.1) (2026-12-20)

Version bump for dependency: @pob/codemods


## [41.5.0](https://github.com/christophehurpeau/pob/compare/pob%4041.4.0...pob%4041.5.0) (2026-12-20)

### Features

* **deps:** update dependency eslint to v10.17.0 ([#3006](https://github.com/christophehurpeau/pob/issues/3006))
* **deps:** update dependency oxfmt to v0.83.0 ([#3012](https://github.com/christophehurpeau/pob/issues/3012))

### Bug Fixes

* **pob:** ignore out and .vscode-test in eslint, allow webview messaging in vscode extensions ([#2995](https://github.com/christophehurpeau/pob/issues/2995))
* **pob:** keep the comments of pnpm-workspace.yaml
* **pob:** keep the hand-written intro of a monorepo readme
* **pob:** scope oxlint react configs to the react workspaces of a monorepo

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.4.0](https://github.com/christophehurpeau/pob/compare/pob%4041.3.1...pob%4041.4.0) (2026-12-13)

### Features

* **pob:** add untranspiled-node app type

### Bug Fixes

* **pob:** keep hand-written release scripts, build in preversion only when the script exists
* **pob:** seed src/AppEntry.tsx for expo apps

Version bump for dependency: @pob/root


## [41.3.1](https://github.com/christophehurpeau/pob/compare/pob%4041.3.0...pob%4041.3.1) (2026-12-13)

Version bump for dependency: @pob/root


## [41.3.0](https://github.com/christophehurpeau/pob/compare/pob%4041.2.0...pob%4041.3.0) (2026-12-13)

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.2.0](https://github.com/christophehurpeau/pob/compare/pob%4041.1.0...pob%4041.2.0) (2026-12-12)

### Features

* **pob:** add vscode-extension app type ([#2986](https://github.com/christophehurpeau/pob/issues/2986))
* **pob:** generate a dependency review workflow for public repositories ([#2989](https://github.com/christophehurpeau/pob/issues/2989))
* **pob:** lintIgnore in pob.json, and apply pob 41 to this repository ([#2970](https://github.com/christophehurpeau/pob/issues/2970))
* **pob:** set pnpm trustPolicy no-downgrade ([#2990](https://github.com/christophehurpeau/pob/issues/2990))
* **pob:** turn off inline completions in env files

### Bug Fixes

* **pob:** disallow force pushes on the protected default branch ([#2991](https://github.com/christophehurpeau/pob/issues/2991))
* **pob:** keep playwright when the project uses it without e2e tests ([#2992](https://github.com/christophehurpeau/pob/issues/2992))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.1.0](https://github.com/christophehurpeau/pob/compare/pob%4041.0.0...pob%4041.1.0) (2026-12-12)

### Features

* claude hook rewriting npx/npm commands to the project's scripts ([#2968](https://github.com/christophehurpeau/pob/issues/2968))
* **deps:** update dependency oxfmt to v0.82.0 ([#2979](https://github.com/christophehurpeau/pob/issues/2979))

### Bug Fixes

* **pob:** exclude test files from published files only when tests are enabled

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [41.0.0](https://github.com/christophehurpeau/pob/compare/pob%4040.11.0...pob%4041.0.0) (2026-12-06)

### ⚠ BREAKING CHANGES

* **pob:** pob runs the pipeline engine, built to dist/. The config moves to pob.json: pob update migrates .yo-rc.json and package.json[#pob](https://github.com/christophehurpeau/pob/issues/pob) into it, then removes them. There are no conflict prompts, --force is accepted and ignored.

### Features

* **pob:** replace yeoman with a pipeline engine ([#2939](https://github.com/christophehurpeau/pob/issues/2939))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/rollup-esbuild
Version bump for dependency: @pob/root


## [40.11.0](https://github.com/christophehurpeau/pob/compare/pob%4040.10.0...pob%4040.11.0) (2026-12-05)

### Features

* **deps:** update dependency eslint to v10.16.0 ([#2965](https://github.com/christophehurpeau/pob/issues/2965))
* **deps:** update dependency oxfmt to v0.81.0 ([#2947](https://github.com/christophehurpeau/pob/issues/2947))
* **deps:** update yeoman group ([#2950](https://github.com/christophehurpeau/pob/issues/2950))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.10.0](https://github.com/christophehurpeau/pob/compare/pob%4040.9.1...pob%4040.10.0) (2026-11-17)

### Features

* **deps:** update dependency eslint to v10.15.0 ([#2942](https://github.com/christophehurpeau/pob/issues/2942))

### Bug Fixes

* **pob:** ci test detection, --check side effects and no-op removeScripts ([#2938](https://github.com/christophehurpeau/pob/issues/2938))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.9.1](https://github.com/christophehurpeau/pob/compare/pob%4040.9.0...pob%4040.9.1) (2026-11-15)

### Bug Fixes

* **pob:** require the push workflow node versions in branch protection ([#2932](https://github.com/christophehurpeau/pob/issues/2932))
* **pob:** stop adding nativewind-env.d.ts to the tsconfig include ([#2937](https://github.com/christophehurpeau/pob/issues/2937))

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.9.0](https://github.com/christophehurpeau/pob/compare/pob%4040.8.0...pob%4040.9.0) (2026-11-13)

### Features

* **deps:** update dependency oxfmt to v0.76.0 ([#2908](https://github.com/christophehurpeau/pob/issues/2908))
* **deps:** update dependency oxfmt to v0.77.0 ([#2919](https://github.com/christophehurpeau/pob/issues/2919))
* **deps:** update dependency oxfmt to v0.78.0 ([#2928](https://github.com/christophehurpeau/pob/issues/2928))
* **pob:** support vitest browser tests and a mongod binary cache in ci

### Bug Fixes

* **deps:** update dependency semver to v7.8.6 ([#2906](https://github.com/christophehurpeau/pob/issues/2906))
* **pob:** include the web storybook and nativewind types in tsconfig
* **pob:** keep the exclusions of package files
* **pob:** publish app monorepos that have public workspaces
* **pob:** read the envs declared per entry

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.8.0](https://github.com/christophehurpeau/pob/compare/pob%4040.7.3...pob%4040.8.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-unicorn to v79 ([#2894](https://github.com/christophehurpeau/pob/issues/2894))
* **deps:** update yeoman group (major) ([#2895](https://github.com/christophehurpeau/pob/issues/2895))
* **pob:** extend renovate expo preset when the repository has an expo app ([#2898](https://github.com/christophehurpeau/pob/issues/2898))

### Bug Fixes

* raise min node version for october 2026 security releases

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.7.3](https://github.com/christophehurpeau/pob/compare/pob%4040.7.2...pob%4040.7.3) (2026-11-03)

### Bug Fixes

* **pob:** ignore dist in bun test ([#2897](https://github.com/christophehurpeau/pob/issues/2897))

## [40.7.2](https://github.com/christophehurpeau/pob/compare/pob%4040.7.1...pob%4040.7.2) (2026-11-03)

Version bump for dependency: @pob/root


## [40.7.1](https://github.com/christophehurpeau/pob/compare/pob%4040.7.0...pob%4040.7.1) (2026-11-03)

### Bug Fixes

* **pob:** share minimumReleaseAge exclusions between bun, pnpm and yarn ([#2893](https://github.com/christophehurpeau/pob/issues/2893))

## [40.7.0](https://github.com/christophehurpeau/pob/compare/pob%4040.6.0...pob%4040.7.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-n to v18 ([#2824](https://github.com/christophehurpeau/pob/issues/2824))
* **deps:** update dependency oxfmt to v0.75.0 ([#2887](https://github.com/christophehurpeau/pob/issues/2887))

### Bug Fixes

* **deps:** remove @types/inquirer dependency from package.json and pnpm-lock.yaml

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.6.0](https://github.com/christophehurpeau/pob/compare/pob%4040.5.1...pob%4040.6.0) (2026-11-03)

Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.5.1](https://github.com/christophehurpeau/pob/compare/pob%4040.5.0...pob%4040.5.1) (2026-11-03)

### Bug Fixes

* **pob:** match sources in node test coverage include ([#2884](https://github.com/christophehurpeau/pob/issues/2884))

## [40.5.0](https://github.com/christophehurpeau/pob/compare/pob%4040.4.0...pob%4040.5.0) (2026-11-03)

### Features

* **deps:** update dependency eslint to v10.14.0 ([#2883](https://github.com/christophehurpeau/pob/issues/2883))

### Bug Fixes

* **pob:** format .yo-rc.json after writing it ([#2881](https://github.com/christophehurpeau/pob/issues/2881))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.4.0](https://github.com/christophehurpeau/pob/compare/pob%4040.3.3...pob%4040.4.0) (2026-11-03)

### Features

* **pob:** add --check to print the diffs of update without writing
* **pob:** add alouette option to expo apps for tailwind vscode settings
* **pob:** add detailed help output for pob commands
* **pob:** type-check and lint the storybook config of expo apps
* **pob:** type-check node apps scripts with the package tsconfig

### Bug Fixes

* **pob:** ignore storybook.requires.ts in oxfmt for react-native storybook
* **pob:** keep existing minimumReleaseAgeExclude entries
* **pob:** make apps composite when another workspace package depends on them
* **pob:** only delete babel.config.cjs when generated by pob, closes [#2869](https://github.com/christophehurpeau/pob/issues/2869)
* **pob:** use the consumer apps tsconfig target for untranspiled libraries

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.3.3](https://github.com/christophehurpeau/pob/compare/pob%4040.3.2...pob%4040.3.3) (2026-11-02)

### Bug Fixes

* **pob:** build workspace packages imported by rollup configs first ([#2880](https://github.com/christophehurpeau/pob/issues/2880))

## [40.3.2](https://github.com/christophehurpeau/pob/compare/pob%4040.3.1...pob%4040.3.2) (2026-11-02)

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/root


## [40.3.1](https://github.com/christophehurpeau/pob/compare/pob%4040.3.0...pob%4040.3.1) (2026-11-02)

### Bug Fixes

* **pob:** upload vitest coverage report to codecov

## [40.3.0](https://github.com/christophehurpeau/pob/compare/pob%4040.2.0...pob%4040.3.0) (2026-11-02)

### Features

* **deps:** update yeoman group ([#2866](https://github.com/christophehurpeau/pob/issues/2866))

### Bug Fixes

* **pob:** tools tsconfig, pinned @types/node and engines.node min version ([#2873](https://github.com/christophehurpeau/pob/issues/2873))

Version bump for dependency: @pob/root


## [40.2.0](https://github.com/christophehurpeau/pob/compare/pob%4040.1.0...pob%4040.2.0) (2026-10-23)

### Features

* add design sync support in gitignore and generators
* add storybook support for expo and react-native applications
* type-check and build with tsrs, including in vscode

### Bug Fixes

* **pob:** update monorepo packages before root install

Version bump for dependency: @pob/codemods
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.1.0](https://github.com/christophehurpeau/pob/compare/pob%4040.0.0...pob%4040.1.0) (2026-10-18)

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [40.0.0](https://github.com/christophehurpeau/pob/compare/pob%4039.3.0...pob%4040.0.0) (2026-10-17)

### Features

* **pob:** migrate projects to oxlint-only @pob/eslint-config

Version bump for dependency: @pob/codemods
Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [39.3.0](https://github.com/christophehurpeau/pob/compare/pob%4039.2.0...pob%4039.3.0) (2026-10-14)

### Bug Fixes

* **pob:** delete next-env.d.ts when nextjs is not used

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [39.2.0](https://github.com/christophehurpeau/pob/compare/pob%4039.1.2...pob%4039.2.0) (2026-10-13)

### Features

* **deps:** update dependency eslint to v10.12.0 ([#2855](https://github.com/christophehurpeau/pob/issues/2855))
* **deps:** update yeoman group ([#2858](https://github.com/christophehurpeau/pob/issues/2858))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [39.1.2](https://github.com/christophehurpeau/pob/compare/pob@39.1.1...pob@39.1.2) (2026-10-10)

### Bug Fixes

* **pob:** stop running generator helper methods as yeoman tasks ([#2850](https://github.com/christophehurpeau/pob/issues/2850))

## [39.1.1](https://github.com/christophehurpeau/pob/compare/pob@39.1.0...pob@39.1.1) (2026-10-10)

### Bug Fixes

* **pob:** stop recording the pnpm version in pnpm-lock.yaml ([#2849](https://github.com/christophehurpeau/pob/issues/2849))

## [39.1.0](https://github.com/christophehurpeau/pob/compare/pob@39.0.0...pob@39.1.0) (2026-10-10)

### Bug Fixes

* read pnpm version from devEngines instead of workflows ([#2838](https://github.com/christophehurpeau/pob/issues/2838))

Version bump for dependency: @pob/root


## [39.0.0](https://github.com/christophehurpeau/pob/compare/pob@38.13.0...pob@39.0.0) (2026-10-10)

### ⚠ BREAKING CHANGES

* **pob:** update yeoman-generator to v10 and require node 24 (#2846)

### Features

* **deps:** update dependency oxfmt to v0.72.0 ([#2801](https://github.com/christophehurpeau/pob/issues/2801))
* **pob:** update yeoman-generator to v10 and require node 24 ([#2846](https://github.com/christophehurpeau/pob/issues/2846))

### Bug Fixes

* **pob:** fall back to package name for monorepo readme title
* **pob:** keep readme body placed right after the generated header
* **pob:** remove duplicate entry in bunfig minimumReleaseAgeExcludes

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.13.0](https://github.com/christophehurpeau/pob/compare/pob@38.12.0...pob@38.13.0) (2026-10-10)

### Features

* **pob:** add force input to release workflow
* **pob:** make bump-dependents-highest-as release input required
* **pob:** publish with provenance in bun release workflow
* **pob:** publish with provenance in yarn and pnpm release workflows
* **pob:** use bun tsconfig target when package manager is bun

### Bug Fixes

* **pob:** remove double space in release workflow command

Version bump for dependency: @pob/root


## [38.12.0](https://github.com/christophehurpeau/pob/compare/pob@38.11.0...pob@38.12.0) (2026-10-06)

### Features

* **eslint-config:** move remaining rules to oxlint js plugins
* **pob:** mark fully generated files with a do-not-edit header
* update to pnpm 12 ([#2832](https://github.com/christophehurpeau/pob/issues/2832))

### Bug Fixes

* **eslint-config:** turn off every type-aware rule when oxlint runs them
* **pob:** fix new project setup and monorepo package generation
* **pob:** run pnpm install with --no-frozen-lockfile ([#2834](https://github.com/christophehurpeau/pob/issues/2834))
* **workspaceUtils:** add check for existing package.json in discoverWorkspaces

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.11.0](https://github.com/christophehurpeau/pob/compare/pob@38.10.0...pob@38.11.0) (2026-09-28)

### Features

* **eslint-config:** add ".expo/" to ignored paths
* **eslint-config:** move regexp and [@pob](https://github.com/pob) rules to oxlint js plugins

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.10.0](https://github.com/christophehurpeau/pob/compare/pob@38.9.0...pob@38.10.0) (2026-09-28)

### Features

* **eslint-config-typescript-react:** move react and jsx-a11y rules to oxlint

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.9.0](https://github.com/christophehurpeau/pob/compare/pob@38.8.0...pob@38.9.0) (2026-09-28)

### Features

* **eslint-config:** move import-x rules to oxlint

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.8.0](https://github.com/christophehurpeau/pob/compare/pob@38.7.0...pob@38.8.0) (2026-09-28)

### Features

* **eslint-config:** move unicorn rules to oxlint

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.7.0](https://github.com/christophehurpeau/pob/compare/pob@38.6.0...pob@38.7.0) (2026-09-27)

### Features

* **eslint-config:** move typescript-eslint rules to oxlint

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.6.0](https://github.com/christophehurpeau/pob/compare/pob@38.5.0...pob@38.6.0) (2026-09-26)

### Features

* add build step to CI workflows based on build option
* by default stop adding dist in git
* initial oxlint addition
* node generator
* **pob:** apply oxlint fixes on save in vscode
* update documentation handling to use "generated-docs" directory and remove legacy "docs" references

### Bug Fixes

* add "*.config.js" to include patterns in tsconfig files
* add "oxc.oxc-vscode" to recommendations in extensions.json.ejs
* correct order of tsconfig references for tools and packages
* enhance GITHUB_TOKEN retrieval by adding keychain support for macOS
* remove redundant TypeScript ignore pattern and clarify ignorePatterns handling
* update eslint linting command to use exec to fix pnpm
* use optional chaining for ciPushWorkflow and disablePushWorkflow in PobMonorepoGenerator

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.5.0](https://github.com/christophehurpeau/pob/compare/pob@38.4.0...pob@38.5.0) (2026-08-13)

### Features

* update TypeScript configuration to include e2e scripts in linting and compilation

### Bug Fixes

* **deps:** update dependency eslint to v10.8.1 ([#2818](https://github.com/christophehurpeau/pob/issues/2818))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.4.0](https://github.com/christophehurpeau/pob/compare/pob@38.3.0...pob@38.4.0) (2026-08-11)

### Features

* add conditional check for E2E testing in GitHub Actions workflow
* add E2E testing preparation step in GitHub Actions workflow and update CommonE2eGenerator

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.3.0](https://github.com/christophehurpeau/pob/compare/pob@38.2.1...pob@38.3.0) (2026-08-10)

### Features

* add common e2e testing generator
* add Expo app generator to handle package.json configuration
* add tools project configuration and update TypeScript linting setup
* decouple eslint config from @pob/root

### Bug Fixes

* improve entry name handling and export path logic in CommonTranspilerGenerator
* remove unused linting scripts from package.json in CommonFormatLintGenerator and MonorepoWorkspacesGenerator
* tools project only for non-monorepo
* use native fs module for file existence check in CoreNpmGenerator

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.2.1](https://github.com/christophehurpeau/pob/compare/pob@38.2.0...pob@38.2.1) (2026-07-29)

Version bump for dependency: @pob/root


## [38.2.0](https://github.com/christophehurpeau/pob/compare/pob@38.1.0...pob@38.2.0) (2026-07-29)

### Features

* add sequential script execution for workspaces and integrate with expo app type
* add upgrade-expo script for expo app type in package.json
* handle expo package configuration in package.json

### Bug Fixes

* correct syntax error in test coverage generation command
* improve checks script handling for monorepo and root configurations
* update test coverage generation logic and adjust GitHub Actions workflow

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.1.0](https://github.com/christophehurpeau/pob/compare/pob@38.0.0...pob@38.1.0) (2026-07-28)

### Features

* **deps:** update dependency eslint to v10.8.0 ([#2812](https://github.com/christophehurpeau/pob/issues/2812))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [38.0.0](https://github.com/christophehurpeau/pob/compare/pob@37.0.0...pob@38.0.0) (2026-07-28)

### ⚠ BREAKING CHANGES

* refactor ESLint configuration and add root export for @pob/eslint-config

### Features

* refactor ESLint configuration and add root export for @pob/eslint-config

### Bug Fixes

* comment out deprecated addOrRemoveDevDependencies logic in CommonBabelGenerator
* refactor package manager utility functions and update workflow templates to use new run/exec methods
* rename ciPushWorkflow to disablePushWorkflow and update related logic
* rename push option to disablePushWorkflow in core:ci generator
* update references from pobLernaConfig to pobMonorepoConfig in PobMonorepoGenerator

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [37.0.0](https://github.com/christophehurpeau/pob/compare/pob@36.1.0...pob@37.0.0) (2026-07-27)

### ⚠ BREAKING CHANGES

* upgrade to typescript 7, keeping typescript 6 for eslint (#2808)

### Features

* add 'check-package-dependencies' to minimumReleaseAgeExcludePackages
* add ciPushWorkflow option to various generators
* upgrade to typescript 7, keeping typescript 6 for eslint ([#2808](https://github.com/christophehurpeau/pob/issues/2808))

### Bug Fixes

* **deps:** update dependency mem-fs-editor to v12.0.6 ([#2795](https://github.com/christophehurpeau/pob/issues/2795))

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [36.1.0](https://github.com/christophehurpeau/pob/compare/pob@36.0.0...pob@36.1.0) (2026-07-26)

Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [36.0.0](https://github.com/christophehurpeau/pob/compare/pob@35.7.0...pob@36.0.0) (2026-07-26)

### ⚠ BREAKING CHANGES

* remove check-package script in preparation for check-package-dependencies included in @pob/root and as eslint plugin

### Features

* add tsconfig.root-configs.json for root typescript config files
* bring in pob monorepo the eslint configs and plugins
* include configs.monorepo in generated monorepo root eslint config
* remove check-package script in preparation for check-package-dependencies included in @pob/root and as eslint plugin
* upgrade actions/setup-node from v6 to v7 across workflow files

### Bug Fixes

* add missing mkdir for experimental node coverage
* **pob:** fix claude generator hook for pob-monorepo
* **pob:** wrong fs
* update ignorePaths for expo and remove unsupported Tamagui dependency
* update js-yaml usage to version 5.2.1 and refactor loading/dumping logic

Version bump for dependency: @pob/eslint-config
Version bump for dependency: @pob/eslint-config-typescript-react
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.7.0](https://github.com/christophehurpeau/pob/compare/pob@35.6.0...pob@35.7.0) (2026-07-17)

### Features

* add claude generator
* **deps:** update dependency eslint to v10.7.0 ([#2766](https://github.com/christophehurpeau/pob/issues/2766))
* fully deprecated pob-babel

### Bug Fixes

* **deps:** update dependency mem-fs to v4.1.5 ([#2794](https://github.com/christophehurpeau/pob/issues/2794))
* enhance package configuration checks in MonorepoWorkspacesGenerator
* update coverage command option in CommonTestingGenerator

Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.6.0](https://github.com/christophehurpeau/pob/compare/pob@35.5.0...pob@35.6.0) (2026-07-15)

### Features

* **deps:** update @pob/eslint-config to v65.6.0 ([#2793](https://github.com/christophehurpeau/pob/issues/2793))

### Bug Fixes

* add import property for CSS entries in CommonTranspilerGenerator
* **deps:** update dependency @types/inquirer to v9.0.10 ([#2775](https://github.com/christophehurpeau/pob/issues/2775))
* rename test coverage script to 'test:coverage:generate' and update related configurations
* throw error for deprecated pob-babel dependency
* update legacy Node.js versions in CommonTranspilerGenerator

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.5.0](https://github.com/christophehurpeau/pob/compare/pob@35.4.1...pob@35.5.0) (2026-07-05)

### Bug Fixes

* enhance workspace dependency handling in getVersionFromDependencyName and internalAddDependencies functions

Version bump for dependency: @pob/root


## [35.4.1](https://github.com/christophehurpeau/pob/compare/pob@35.4.0...pob@35.4.1) (2026-07-05)

Version bump for dependency: @pob/root


## [35.4.0](https://github.com/christophehurpeau/pob/compare/pob@35.3.0...pob@35.4.0) (2026-07-04)

### Features

* add "nightingale-levels" and "nightingale-types" to minimumReleaseAgeExcludes
* add support for CSS entry configuration in CommonTranspilerGenerator
* add support for including 'skills' directory in published files
* add vite-with-server
* **deps:** update @pob/eslint-config to v65.5.0 ([#2781](https://github.com/christophehurpeau/pob/issues/2781))
* **deps:** update dependency oxfmt to v0.54.0 ([#2764](https://github.com/christophehurpeau/pob/issues/2764))
* update codecov v7
* upgrade actions/checkout from v6 to v7 across workflow files

### Bug Fixes

* **deps:** update dependency semver to v7.8.4 ([#2777](https://github.com/christophehurpeau/pob/issues/2777))
* **deps:** update dependency semver to v7.8.5 ([#2788](https://github.com/christophehurpeau/pob/issues/2788))
* properly remove old script generate:test-coverage

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.3.0](https://github.com/christophehurpeau/pob/compare/pob@35.2.1...pob@35.3.0) (2026-06-12)

### Features

* automate bugs field

### Bug Fixes

* add coverage file and disable search for Codecov results
* always remove script generate:test-coverage
* always set bugs field
* **deps:** update dependency semver to v7.8.1 ([#2760](https://github.com/christophehurpeau/pob/issues/2760))
* refactor template copying to use copyAndFormatTpl function

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.2.1](https://github.com/christophehurpeau/pob/compare/pob@35.2.0...pob@35.2.1) (2026-05-24)

### Bug Fixes

* improve package version due to pnpm requiring workspace
* remove debug log and add tsc script
* remove debug log from internalAddDependencies function
* remove packageManager assignment and enhance allowBuilds configuration handling
* remove yarnNodeLinker from projectConfig if packageManager is not yarn

Version bump for dependency: @pob/root


## [35.2.0](https://github.com/christophehurpeau/pob/compare/pob@35.1.0...pob@35.2.0) (2026-05-24)

### Features

* add experimental pnpm support
* **deps:** update dependency oxfmt to v0.51.0 ([#2757](https://github.com/christophehurpeau/pob/issues/2757))
* **deps:** update yeoman group (major) ([#2656](https://github.com/christophehurpeau/pob/issues/2656))
* pnpm support ([#2761](https://github.com/christophehurpeau/pob/issues/2761))
* update pnpm/action-setup to v6
* update release workflow to use packageManagerExec for pob-version commands

### Bug Fixes

* add missing comma in oxfmtrc.jsonc.ejs
* add missing tsBuildInfoFile in noEmit condition in tsconfig.json.ejs

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [35.1.0](https://github.com/christophehurpeau/pob/compare/pob@35.0.0...pob@35.1.0) (2026-05-21)

### Features

* **deps:** update dependency validate-npm-package-name to v8 ([#2758](https://github.com/christophehurpeau/pob/issues/2758))
* update yarn version

### Bug Fixes

* add missing vite dependency when using vitest
* cleanup lint:prettier scripts
* improve vitest dependency management in CommonTestingGenerator
* update codecov action to version 6 in CI workflows

Version bump for dependency: @pob/root


## [35.0.0](https://github.com/christophehurpeau/pob/compare/pob@34.2.0...pob@35.0.0) (2026-05-20)

### ⚠ BREAKING CHANGES

* **deps:** update dependency typescript to v6 (#2752)
* stop using baseUrl replaced by hash slash import
* use oxfmt
* drop jest

### Features

* **deps:** update dependency eslint to v10.4.0 ([#2747](https://github.com/christophehurpeau/pob/issues/2747))
* **deps:** update dependency semver to v7.8.0 ([#2748](https://github.com/christophehurpeau/pob/issues/2748))
* **deps:** update dependency typescript to v6 ([#2752](https://github.com/christophehurpeau/pob/issues/2752))
* drop jest
* remove support for remix in PobAppGenerator and update ignorePaths
* replace webpack example by vite example and add tsconfig target vite
* stop using baseUrl replaced by hash slash import
* use oxfmt

### Bug Fixes

* **deps:** update @pob/eslint-config to v65.4.3 ([#2722](https://github.com/christophehurpeau/pob/issues/2722))

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [34.2.0](https://github.com/christophehurpeau/pob/compare/pob@34.1.0...pob@34.2.0) (2026-05-01)

### Features

* add types node
* bump eslint-config and eslint-config-typescript-react to version 65.3.0
* update eslint config
* update eslint to version 10.2.1 across all packages

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [34.1.0](https://github.com/christophehurpeau/pob/compare/pob@34.0.0...pob@34.1.0) (2026-05-01)

### Features

* update packageManager to yarn@4.14.1 in CoreYarnGenerator

### Bug Fixes

* **deps:** update dependency mem-fs to v4.1.4 ([#2691](https://github.com/christophehurpeau/pob/issues/2691))
* **deps:** update dependency prettier to v3.8.3 ([#2732](https://github.com/christophehurpeau/pob/issues/2732))
* ignore *.tsbuildinfo instead of tsbuildinfo
* **tsconfig:** set noImplicitAny to false in tsconfig.check-js.json.ejs to support ts 6

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [34.0.0](https://github.com/christophehurpeau/pob/compare/pob@33.4.0...pob@34.0.0) (2026-04-05)

### ⚠ BREAKING CHANGES

* node 24

### Features

* change default test runner to "node" in CommonTestingGenerator and add test runner selection in PobMonorepoGenerator
* node 24

### Bug Fixes

* add optional chaining for script checks in CoreYarnGenerator
* update minimum Node.js version to 24.14.1 in CommonTranspilerGenerator

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [33.4.0](https://github.com/christophehurpeau/pob/compare/pob@33.3.0...pob@33.4.0) (2026-04-05)

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [33.3.0](https://github.com/christophehurpeau/pob/compare/pob@33.2.0...pob@33.3.0) (2026-03-21)

### Features

* add support for scripts directory in TypeScript generator
* add ts support for check-package script

### Bug Fixes

* ensure testing prompt only appears when testing is enabled
* only delete git-hooks for legacy

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [33.2.0](https://github.com/christophehurpeau/pob/compare/pob@33.1.0...pob@33.2.0) (2026-03-12)

### Features

* remove nextjs and remix
* update pob/eslint-config
* use OIDC publishing

### Bug Fixes

* handle optional TypeScript test loader in test command
* remove unnecessary dev dependency for non-monorepo packages

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [33.1.0](https://github.com/christophehurpeau/pob/compare/pob@33.0.1...pob@33.1.0) (2026-03-01)

### Bug Fixes

* **deps:** update dependency semver to v7.7.4 ([#2696](https://github.com/christophehurpeau/pob/issues/2696))

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [33.0.1](https://github.com/christophehurpeau/pob/compare/pob@33.0.0...pob@33.0.1) (2026-03-01)

### Bug Fixes

* add missing 'pob-dependencies' to npmPreapprovedPackages list

## [33.0.0](https://github.com/christophehurpeau/pob/compare/pob@32.0.0...pob@33.0.0) (2026-03-01)

### ⚠ BREAKING CHANGES

* deprecate pob-babel and babel-preset-pob-env

### Features

* deprecate pob-babel and babel-preset-pob-env

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [32.0.0](https://github.com/christophehurpeau/pob/compare/pob@31.4.2...pob@32.0.0) (2026-03-01)

### ⚠ BREAKING CHANGES

* replace husky by small fast custom scripts

### Features

* add packageManager option to CoreCIGenerator for flexible CI job configuration
* **deps:** update dependency prettier to v3.7.4 ([#2665](https://github.com/christophehurpeau/pob/issues/2665))
* **deps:** update dependency validate-npm-package-name to v7 ([#2613](https://github.com/christophehurpeau/pob/issues/2613))
* improve bun support
* prepare for jest deprecation
* replace husky by small fast custom scripts
* update prettier

### Bug Fixes

* **deps:** update dependency eslint to v9.39.3 ([#2677](https://github.com/christophehurpeau/pob/issues/2677))
* handle undefined packageManager in CoreCIGenerator and packageManagerUtils for improved CI compatibility
* replace hardcoded yarn commands with packageManager variable in CI templates
* use packageManager variable for commands in documentation workflow
* use packageManager variable for running TypeScript and repository check commands
* workflow release for bun

Version bump for dependency: pob-dependencies
Version bump for dependency: @pob/root


## [31.4.2](https://github.com/christophehurpeau/pob/compare/pob@31.4.1...pob@31.4.2) (2025-12-06)

Version bump for dependency: @pob/root


## [31.4.1](https://github.com/christophehurpeau/pob/compare/pob@31.4.0...pob@31.4.1) (2025-12-06)

### Reverts

* Revert "feat: yarn publish with provenance"

Version bump for dependency: @pob/root


## [31.4.0](https://github.com/christophehurpeau/pob/compare/pob@31.3.0...pob@31.4.0) (2025-12-06)

### Features

* yarn publish with provenance

Version bump for dependency: @pob/root


## [31.3.0](https://github.com/christophehurpeau/pob/compare/pob@31.2.3...pob@31.3.0) (2025-12-06)

Version bump for dependency: @pob/root


## [31.2.3](https://github.com/christophehurpeau/pob/compare/pob@31.2.2...pob@31.2.3) (2025-12-06)

### Bug Fixes

* properly configure app published to npm

Version bump for dependency: @pob/root


## [31.2.2](https://github.com/christophehurpeau/pob/compare/pob@31.2.1...pob@31.2.2) (2025-12-06)

Version bump for dependency: @pob/root


## [31.2.1](https://github.com/christophehurpeau/pob/compare/pob@31.2.0...pob@31.2.1) (2025-12-06)

### Bug Fixes

* add tsBuildInfoFile path in tsconfig.check-js.json.ejs when composite is false

## [31.2.0](https://github.com/christophehurpeau/pob/compare/pob@31.1.0...pob@31.2.0) (2025-12-06)

### Features

* refine script management for yarn and improve handling of postinstall and prepare scripts

Version bump for dependency: @pob/root


## [31.1.0](https://github.com/christophehurpeau/pob/compare/pob@31.0.2...pob@31.1.0) (2025-12-06)

### Features

* update actions/checkout from v5 to v6 in workflow files

Version bump for dependency: @pob/root


## [31.0.2](https://github.com/christophehurpeau/pob/compare/pob@31.0.1...pob@31.0.2) (2025-12-06)

### Bug Fixes

* better bun support
* change error throw to warning for missing GITHUB_TOKEN

Version bump for dependency: @pob/root


## [31.0.1](https://github.com/christophehurpeau/pob/compare/pob@31.0.0...pob@31.0.1) (2025-12-06)

### Bug Fixes

* update all workflows
* update workflow-release ejs

Version bump for dependency: @pob/root


## [31.0.0](https://github.com/christophehurpeau/pob/compare/pob@30.0.0...pob@31.0.0) (2025-12-06)

### ⚠ BREAKING CHANGES

* migrate pob-version to @pob/version and add initial bun support

### Features

* add bunfig.toml with minimumReleaseAge
* add npmMinimalAgeGate in yarn config
* add npmMinimumReleaseAgeExclude option to CoreYarnGenerator
* add quoteArg utility function and update script paths in generators
* migrate pob-version to @pob/version and add initial bun support
* try to implement publish with bun
* update npmPreapprovedPackages in CoreYarnGenerator

### Bug Fixes

* simplify script path handling in CommonLintGenerator and CommonTestingGenerator

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: @pob/root


## [30.0.0](https://github.com/christophehurpeau/pob/compare/pob@29.9.0...pob@30.0.0) (2025-11-24)

### ⚠ BREAKING CHANGES

* migrate createLintStagedConfig to ES module and remove CommonJS version
* drop swc with jest support

### Features

* add ci permissions
* drop swc with jest support
* implement package dependency descriptor utilities and workspace management to replace yarn packages and better support bun
* migrate createLintStagedConfig to ES module and remove CommonJS version
* update templates for bun v2
* update yarn to 4.12.0

### Bug Fixes

* add rollup-plugin-copy to the list of removed dependencies
* **deps:** update js-yaml to version 4.1.1
* move /.yarnrc.yml to yarn section
* update E2E testing paths to handle boolean and string values correctly

Version bump for dependency: @pob/root


## [29.9.0](https://github.com/christophehurpeau/pob/compare/pob@29.8.0...pob@29.9.0) (2025-11-18)

### Features

* **deps:** update yarn monorepo ([#2631](https://github.com/christophehurpeau/pob/issues/2631))
* improve config for expo/storybook/e2e

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.8.0](https://github.com/christophehurpeau/pob/compare/pob@29.7.0...pob@29.8.0) (2025-11-04)

### Features

* add ios and android folder in gitignore for expo project

### Bug Fixes

* **deps:** update dependency eslint to v9.39.1 ([#2626](https://github.com/christophehurpeau/pob/issues/2626))

Version bump for dependency: @pob/root


## [29.7.0](https://github.com/christophehurpeau/pob/compare/pob@29.6.0...pob@29.7.0) (2025-11-02)

### Features

* **deps:** update dependency eslint to v9.39.0 ([#2622](https://github.com/christophehurpeau/pob/issues/2622))

Version bump for dependency: @pob/root


## [29.6.0](https://github.com/christophehurpeau/pob/compare/pob@29.5.0...pob@29.6.0) (2025-11-01)

### Features

* add storybook.requires.ts in prettierignore
* add tamagui-web.css and replace web-build by dist
* expo tsconfig
* update packageManager

Version bump for dependency: @pob/root


## [29.5.0](https://github.com/christophehurpeau/pob/compare/pob@29.4.0...pob@29.5.0) (2025-10-27)

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.4.0](https://github.com/christophehurpeau/pob/compare/pob@29.3.1...pob@29.4.0) (2025-10-26)

### Features

* **deps:** update dependency eslint to v9.38.0 ([#2602](https://github.com/christophehurpeau/pob/issues/2602))
* update deps
* update yeoman-env

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.3.1](https://github.com/christophehurpeau/pob/compare/pob@29.3.0...pob@29.3.1) (2025-10-12)

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.3.0](https://github.com/christophehurpeau/pob/compare/pob@29.2.0...pob@29.3.0) (2025-10-12)

### Features

* **deps:** update dependency eslint to v9.37.0 ([#2585](https://github.com/christophehurpeau/pob/issues/2585)) ([46eb44a](https://github.com/christophehurpeau/pob/commit/46eb44a56a89df5fcca0d40c3738e38ceb07c038))
* **deps:** update yarn monorepo ([#2583](https://github.com/christophehurpeau/pob/issues/2583)) ([2775830](https://github.com/christophehurpeau/pob/commit/2775830b30a964577f05457e8ffd2810265abd9f))

### Bug Fixes

* properly remove test:coverage:lcov script ([5d14307](https://github.com/christophehurpeau/pob/commit/5d143070d46c76e5b9313fd46e11213a6c1201de))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.2.0](https://github.com/christophehurpeau/pob/compare/pob@29.1.0...pob@29.2.0) (2025-09-17)

### Features

* **deps:** update dependency @yeoman/types to v1.7.1 ([#2558](https://github.com/christophehurpeau/pob/issues/2558)) ([0067f0f](https://github.com/christophehurpeau/pob/commit/0067f0f95af5ecba55967229605f776ddcc49293))
* update actions/setup-node to v5 ([#2580](https://github.com/christophehurpeau/pob/issues/2580)) ([c93f9bb](https://github.com/christophehurpeau/pob/commit/c93f9bb8b0969ec2c0884109994c39f9e9773368))
* update dependencies ([ef7157a](https://github.com/christophehurpeau/pob/commit/ef7157a6db8fc3b6b927cf8d739b65c8f590d3fc))
* use @pob/root/commitlint-config ([c0a9daa](https://github.com/christophehurpeau/pob/commit/c0a9daa689397134eba9ac11ac4c72c0819b13f9))

### Bug Fixes

* config can be undefined ([a1b70c4](https://github.com/christophehurpeau/pob/commit/a1b70c4a2e31669a96ce56495d416d1a10b1827a))
* **deps:** update yarn monorepo to v4.9.4 ([#2554](https://github.com/christophehurpeau/pob/issues/2554)) ([60218ed](https://github.com/christophehurpeau/pob/commit/60218ed2f22e77ab5c0a6828b4151b798fef8324))

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.1.0](https://github.com/christophehurpeau/pob/compare/pob@29.0.0...pob@29.1.0) (2025-08-24)

### Features

* **deps:** update dependency eslint to v9.34.0 ([#2559](https://github.com/christophehurpeau/pob/issues/2559)) ([54fa249](https://github.com/christophehurpeau/pob/commit/54fa249bb7fbe343f0bfb1d94d05b59d70f7b39e))
* **deps:** upgrade yarn to version 4.9.3 and update related dependencies ([1edd0bf](https://github.com/christophehurpeau/pob/commit/1edd0bf4cedb355171d395fc27a91cf7ce92d966))
* update typescript ([fbe3295](https://github.com/christophehurpeau/pob/commit/fbe3295071c209e4bd58d8b2030607a19e3ccb54))
* upgrade actions/checkout from v4 to v5 across multiple workflow files ([d699e07](https://github.com/christophehurpeau/pob/commit/d699e079f2247fbc3a5378cdce782e174185cd43))

### Bug Fixes

* adjust config import logic in Rollup config template for better handling of conditional imports ([8220667](https://github.com/christophehurpeau/pob/commit/8220667a4622a6db98b72b8414c712e6ddaae255))
* refine bundler condition to ensure it checks for string type before applying startsWith for better reliability ([29ebf3f](https://github.com/christophehurpeau/pob/commit/29ebf3f37698eee638e171e2d0296f12b97ef8c3))
* update bundler condition to use startsWith for improved compatibility ([1c47fab](https://github.com/christophehurpeau/pob/commit/1c47fab91e1e77162fb88644e5a83e80182edf83))
* update CI configuration references in PobBaseGenerator to use projectConfig ([1e4582f](https://github.com/christophehurpeau/pob/commit/1e4582f20a06ced6b7830943b9a002335ee495ad))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [29.0.0](https://github.com/christophehurpeau/pob/compare/pob@28.4.0...pob@29.0.0) (2025-08-24)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* drop node 20 ([bb57350](https://github.com/christophehurpeau/pob/commit/bb573502c71f7316a54b4ce75203c05c0ba2e681))
* update CI node version references ([df90418](https://github.com/christophehurpeau/pob/commit/df9041811b28c88e6334288f308f7a5d9b4bdd07))

### Bug Fixes

* comment out removal of alp-rollup-plugin-config dependency in CommonBabelGenerator ([8e496f5](https://github.com/christophehurpeau/pob/commit/8e496f5d1981e5875aee148c063a0c0002a097b2))
* only apply tsconfig.test.ts if this.options.onlyLatestLTS is disabled ([da85d7a](https://github.com/christophehurpeau/pob/commit/da85d7a9077d2b23cbf35406a364b5500f942c10))
* refactor environment handling in CommonTranspilerGenerator to use envsWithDefault for improved clarity and maintainability ([4421be3](https://github.com/christophehurpeau/pob/commit/4421be37a8098fc13ad29175288a2d036a99264d))
* remove unnecessary tsconfig.test.json handling in MonorepoTypescriptGenerator ([453c5da](https://github.com/christophehurpeau/pob/commit/453c5da00a8269a8451e61ffb8b729d28169a020))
* update moduleResolution in tsconfig to use 'bundler' for better compatibility ([141e0d3](https://github.com/christophehurpeau/pob/commit/141e0d39b62894b1dadd9aef7256f8060c9cc1bf))
* update pkg options before to allow proper order and remove @babel/core @babel/runtime on pob-babel disable ([560002c](https://github.com/christophehurpeau/pob/commit/560002c2076e6f263cabd78c1a0dc9540a2f2b0a))

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.4.0](https://github.com/christophehurpeau/pob/compare/pob@28.3.0...pob@28.4.0) (2025-08-23)

### Features

* add browser support to CommonTranspilerGenerator and update browserslist configuration ([3998b43](https://github.com/christophehurpeau/pob/commit/3998b43fda998d21cfebb6c3fc76bffdd28d74ae))
* add support for browser target in CommonTypescriptGenerator ([ef8b376](https://github.com/christophehurpeau/pob/commit/ef8b376a3c46338df7c7699d72b922094f404a10))
* add vite generator and remove legacy pobpack ([fe1fbd7](https://github.com/christophehurpeau/pob/commit/fe1fbd775aba7f3b7ef84d75ea810ca3c981b1b7))
* disable composite for apps ([ef68e9c](https://github.com/christophehurpeau/pob/commit/ef68e9c22dc6b0880e6fa642fc30732eccc5be52))
* update pob-eslint ([2be1db0](https://github.com/christophehurpeau/pob/commit/2be1db0467fd3b446a5e296db14cd2e940244403))
* update yarn ([a70a7f5](https://github.com/christophehurpeau/pob/commit/a70a7f5275293b43f53905584311d13fa1e39786))

### Bug Fixes

* **deps:** update dependency @types/inquirer to v9.0.9 ([#2552](https://github.com/christophehurpeau/pob/issues/2552)) ([0110216](https://github.com/christophehurpeau/pob/commit/01102163321e162d81d0f2f39484916bfdd59b9c))
* refine bundler check in CommonTranspilerGenerator to exclude rollup-babel ([4ca64c7](https://github.com/christophehurpeau/pob/commit/4ca64c7d77aa33d9f5bea2259396bfc7623f1c81))
* remove polyfill.io reference ([1a1d8fd](https://github.com/christophehurpeau/pob/commit/1a1d8fd6452cf73fc4742c671e0ee1a3bca45d90))
* update to node 22 ([212c133](https://github.com/christophehurpeau/pob/commit/212c133a06a1e361aadab5c01357a5a330e14007))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.3.0](https://github.com/christophehurpeau/pob/compare/pob@28.2.1...pob@28.3.0) (2025-06-28)

### Features

* **deps:** update @pob/eslint-config and related packages to v60.1.0 ([2b3e3a3](https://github.com/christophehurpeau/pob/commit/2b3e3a36b08d2cd4d321084a05832550b833f033))
* **deps:** update @prettier/sync to v0.6.1 ([c56e8ce](https://github.com/christophehurpeau/pob/commit/c56e8ce36996d72857f9887e214285b5d28cc46c))
* **deps:** upgrade prettier to v3.6.2 ([c5648ab](https://github.com/christophehurpeau/pob/commit/c5648ab7a87da2e2b56d2589d4f574283f6eb1e9))

### Bug Fixes

* **deps:** update yarn monorepo ([#2531](https://github.com/christophehurpeau/pob/issues/2531)) ([02459e8](https://github.com/christophehurpeau/pob/commit/02459e8a094f9e014cd36fdbe5dbc16e46a69099))
* **deps:** upgrade validate-npm-package-name to v6.0.1 ([d162b03](https://github.com/christophehurpeau/pob/commit/d162b03083a789f4aff98cb8c640508e78e23f25))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.2.1](https://github.com/christophehurpeau/pob/compare/pob@28.2.0...pob@28.2.1) (2025-06-08)

### Bug Fixes

* **deps:** update dependency semver to v7.7.2 ([#2530](https://github.com/christophehurpeau/pob/issues/2530)) ([9f9282c](https://github.com/christophehurpeau/pob/commit/9f9282ccafd69b9de83c6129d8f74702dd1300e2))
* fix svg codecov ([8916de4](https://github.com/christophehurpeau/pob/commit/8916de46835dddd3977f10fa56bd50f6c9f670bc))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.2.0](https://github.com/christophehurpeau/pob/compare/pob@28.1.1...pob@28.2.0) (2025-06-08)

### Features

* **deps:** update dependency eslint to v9.28.0 ([#2518](https://github.com/christophehurpeau/pob/issues/2518)) ([24dad7a](https://github.com/christophehurpeau/pob/commit/24dad7a25e08ec319097ea365230885f20105096))
* prepare for check-packages removal ([b322e12](https://github.com/christophehurpeau/pob/commit/b322e123d95729840878b25cadfc001c6769f104))
* set tz for tests ([f427efd](https://github.com/christophehurpeau/pob/commit/f427efdd887a7b1f474828bedabdc5e2656e5662))

### Bug Fixes

* **deps:** update dependency @types/inquirer to v9.0.8 ([#2523](https://github.com/christophehurpeau/pob/issues/2523)) ([1145895](https://github.com/christophehurpeau/pob/commit/1145895ee9d9e2e246bcef7f41680e4d8d7271ee))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.1.1](https://github.com/christophehurpeau/pob/compare/pob@28.1.0...pob@28.1.1) (2025-04-27)

Version bump for dependency: @pob/root


## [28.1.0](https://github.com/christophehurpeau/pob/compare/pob@28.0.0...pob@28.1.0) (2025-04-27)

### Features

* **deps:** update dependency @yeoman/types to v1.6.0 ([#2506](https://github.com/christophehurpeau/pob/issues/2506)) ([cb74360](https://github.com/christophehurpeau/pob/commit/cb743603418a9854930b7d0a57ff36655f2e3b6d))
* **deps:** update yarn monorepo ([#2508](https://github.com/christophehurpeau/pob/issues/2508)) ([c2b37b6](https://github.com/christophehurpeau/pob/commit/c2b37b6b5422fa39c224043cb863217bc83a1c05))

### Bug Fixes

* **deps:** update dependency yeoman-generator to v7.5.1 ([#2502](https://github.com/christophehurpeau/pob/issues/2502)) ([a09c1a0](https://github.com/christophehurpeau/pob/commit/a09c1a0b53258a720789f8d3774fc4c0a10ba32b))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [28.0.0](https://github.com/christophehurpeau/pob/compare/pob@27.1.0...pob@28.0.0) (2025-04-27)

### ⚠ BREAKING CHANGES

* **deps:** update @pob/eslint-config to v60 (major) (#2501)

### Features

* **deps:** update @pob/eslint-config to v60 (major) ([#2501](https://github.com/christophehurpeau/pob/issues/2501)) ([853ba41](https://github.com/christophehurpeau/pob/commit/853ba41a2d29036f45acba272f30ffb34ec99dd2))
* **deps:** update dependency eslint to v9.25.1 ([#2500](https://github.com/christophehurpeau/pob/issues/2500)) ([8b4a0e2](https://github.com/christophehurpeau/pob/commit/8b4a0e25684355b89ade0186b2ad8fbea8726bc1))

### Bug Fixes

* **deps:** update dependency typescript to v5.8.3 ([#2497](https://github.com/christophehurpeau/pob/issues/2497)) ([3c7473b](https://github.com/christophehurpeau/pob/commit/3c7473bfce5df93a8686d9aaf290e5bc52d77032))
* **pob:** only use tsconfig.test.json if tsTestUtil is ts-node ([ce24468](https://github.com/christophehurpeau/pob/commit/ce244681d8f4fe84da81aa48e07cc603d807b0c5))
* **pob:** use @pob/rollup-esbuild in monorepo to avoid having wrong rollup version ([340edc0](https://github.com/christophehurpeau/pob/commit/340edc0ead936b731c719d7c23010ec63da0b732))

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [27.1.0](https://github.com/christophehurpeau/pob/compare/pob@27.0.0...pob@27.1.0) (2025-04-27)

### Features

* use glob from nodejs ([2ffacbe](https://github.com/christophehurpeau/pob/commit/2ffacbebb7ea1f13d6e8761a7a223c62841e993b))

### Bug Fixes

* **deps:** update @pob/eslint-config to v59.8.1 ([#2479](https://github.com/christophehurpeau/pob/issues/2479)) ([253120f](https://github.com/christophehurpeau/pob/commit/253120f7e45e74f8ed2f55319fdfee96a35aa3f1))
* **deps:** update dependency @prettier/sync to v0.5.5 ([#2493](https://github.com/christophehurpeau/pob/issues/2493)) ([f2dc529](https://github.com/christophehurpeau/pob/commit/f2dc529398d8c3525a865d27f682de6e372d81a4))
* make sure we use node 22 >= 22.14 ([2fe4ec5](https://github.com/christophehurpeau/pob/commit/2fe4ec525e73793e3af520cf6243be5b8bec8de3))
* use node 20.11.0 with backported import.meta ([d8d1c3b](https://github.com/christophehurpeau/pob/commit/d8d1c3b0d9e53536846b3d337f1530de71ebbf8d))

Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [27.0.0](https://github.com/christophehurpeau/pob/compare/pob@26.11.0...pob@27.0.0) (2025-04-27)

### ⚠ BREAKING CHANGES

* remove postinstallDev plugin

### Features

* remove postinstallDev plugin ([a0ddde0](https://github.com/christophehurpeau/pob/commit/a0ddde0cbd970bf7e4b698f735b849ca5440607e))

Version bump for dependency: @pob/root


## [26.11.0](https://github.com/christophehurpeau/pob/compare/pob@26.10.0...pob@26.11.0) (2025-03-15)

### Features

* **deps:** update yarn monorepo ([#2478](https://github.com/christophehurpeau/pob/issues/2478)) ([8b2de64](https://github.com/christophehurpeau/pob/commit/8b2de64cb6899a76ea716963911644a7b08182ae))
* yarn 4.7 ([c9fcb63](https://github.com/christophehurpeau/pob/commit/c9fcb6322b8c14393c7632b501f2c48c80c308e9))

### Bug Fixes

* fix configure protection rule ([78c4ad3](https://github.com/christophehurpeau/pob/commit/78c4ad331cc820616246cc87374a27cdb0aecc8d))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [26.10.0](https://github.com/christophehurpeau/pob/compare/pob@26.9.0...pob@26.10.0) (2025-03-14)

### Features

* upgrade typescript to version 5.8.2 ([b12f103](https://github.com/christophehurpeau/pob/commit/b12f103cdf8baf93b1a0023ea1a100fc77bdb76b))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [26.9.0](https://github.com/christophehurpeau/pob/compare/pob@26.8.0...pob@26.9.0) (2025-02-22)

### Features

* use option check-latest: true in setup-node ci action ([63bdec9](https://github.com/christophehurpeau/pob/commit/63bdec956723a872f0bde486a9212c4cf60d2de0))

### Reverts

* Revert "feat: update node ci usage to 22.14" ([dab8648](https://github.com/christophehurpeau/pob/commit/dab86485e6eb0d833521660943b0db37aaa3d9f8))

Version bump for dependency: @pob/sort-pkg
Version bump for dependency: @pob/root


## [26.8.0](https://github.com/christophehurpeau/pob/compare/pob@26.7.0...pob@26.8.0) (2025-02-17)

### Features

* **deps:** update @pob/eslint-config to v59.7.0 ([#2468](https://github.com/christophehurpeau/pob/issues/2468)) ([dbb4715](https://github.com/christophehurpeau/pob/commit/dbb47156a20d69047fe56f1476bd734849dd1891))
* update node ci usage to 22.14 ([fc4186e](https://github.com/christophehurpeau/pob/commit/fc4186ecabbba5fb162be99ece77e0389d66380b))
* update to node 22.14 ([9f5e485](https://github.com/christophehurpeau/pob/commit/9f5e485f5044fd402de2c6b178990a6ba49e935c))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [26.7.0](https://github.com/christophehurpeau/pob/compare/pob@26.6.0...pob@26.7.0) (2025-02-17)

### Bug Fixes

* **deps:** update dependency eslint to v9.20.1 ([#2453](https://github.com/christophehurpeau/pob/issues/2453)) ([d215189](https://github.com/christophehurpeau/pob/commit/d215189752bb3a1e60410912dcbc4e91946fa609))
* **deps:** update dependency prettier to v3.5.1 ([#2461](https://github.com/christophehurpeau/pob/issues/2461)) ([38daf8a](https://github.com/christophehurpeau/pob/commit/38daf8a0185d615595d6c233b4c8bb1d0645926d))
* fix ci for dependabot ([c335a91](https://github.com/christophehurpeau/pob/commit/c335a91eacc4164c64b79d79569a0a6f4ea1029c))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [26.6.0](https://github.com/christophehurpeau/pob/compare/pob@26.5.0...pob@26.6.0) (2025-02-09)

### Features

* **deps:** update dependency eslint to v9.20.0 ([#2443](https://github.com/christophehurpeau/pob/issues/2443)) ([48a8737](https://github.com/christophehurpeau/pob/commit/48a8737c0433d17b42733bef44fc08c9141127f6))
* **deps:** update dependency prettier to v3.5.0 ([#2448](https://github.com/christophehurpeau/pob/issues/2448)) ([c0cb492](https://github.com/christophehurpeau/pob/commit/c0cb49243240d0c744aeca862c1d3584b1b1cfa3))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [26.5.0](https://github.com/christophehurpeau/pob/compare/pob@26.4.0...pob@26.5.0) (2025-02-06)

### Features

* **deps:** update @pob/eslint-config to v59.6.0 ([#2442](https://github.com/christophehurpeau/pob/issues/2442)) ([22ae88f](https://github.com/christophehurpeau/pob/commit/22ae88f941ced7bb7329169a2ca28ef39d1eced3))
* improve bun support ([6869f9e](https://github.com/christophehurpeau/pob/commit/6869f9e171a8217c5b4f14767eef41877565664b))

### Bug Fixes

* **deps:** update @pob/eslint-config to v59.5.1 ([#2433](https://github.com/christophehurpeau/pob/issues/2433)) ([60da520](https://github.com/christophehurpeau/pob/commit/60da520fffed22ee33e55b6c5467cced729141d5))
* **deps:** update dependency semver to v7.7.1 ([#2435](https://github.com/christophehurpeau/pob/issues/2435)) ([935072a](https://github.com/christophehurpeau/pob/commit/935072a0a3e2ffe0dec0f9b0b9ef3d8118c8b81c))

Version bump for dependency: @pob/root


## [26.4.0](https://github.com/christophehurpeau/pob/compare/pob@26.3.0...pob@26.4.0) (2025-02-02)

### Features

* **deps:** update @pob/eslint-config to v59.5.0 ([#2431](https://github.com/christophehurpeau/pob/issues/2431)) ([98cab38](https://github.com/christophehurpeau/pob/commit/98cab38d7b284e94b74ac87049cf0f06c7031982))

Version bump for dependency: @pob/root


## [26.3.0](https://github.com/christophehurpeau/pob/compare/pob@26.2.0...pob@26.3.0) (2025-02-02)

### Features

* add mjs and cjs to checkonly ([2666924](https://github.com/christophehurpeau/pob/commit/2666924e72980b7c9a5c1315ff7f8680642171ff))
* improve typescript checkonly support ([3355104](https://github.com/christophehurpeau/pob/commit/3355104897428d9014b11402ed771a10b1b94064))

### Bug Fixes

* avoid deleting @babel/core ([022d74d](https://github.com/christophehurpeau/pob/commit/022d74d8e462962432cf0bc53d5f3b0d79f86769))

## [26.2.0](https://github.com/christophehurpeau/pob/compare/pob@26.1.1...pob@26.2.0) (2025-02-02)

### Features

* better tamagui support ([7af3a16](https://github.com/christophehurpeau/pob/commit/7af3a161ed462135bb562fff46ad0ca8d606faf1))
* support react-native target ([7e374f8](https://github.com/christophehurpeau/pob/commit/7e374f842c5aaf78f886722c305ac52f9a6aa5db))

Version bump for dependency: @pob/root


## [26.1.1](https://github.com/christophehurpeau/pob/compare/pob@26.1.0...pob@26.1.1) (2025-02-02)

Version bump for dependency: @pob/root


## [26.1.0](https://github.com/christophehurpeau/pob/compare/pob@26.0.0...pob@26.1.0) (2025-02-02)

### Features

* **deps:** update dependency semver to v7.7.0 ([#2430](https://github.com/christophehurpeau/pob/issues/2430)) ([0bb2964](https://github.com/christophehurpeau/pob/commit/0bb29647211a664eb61380bb0ec4e7cfee146f35))

### Bug Fixes

* proper fix for version command ([601b94b](https://github.com/christophehurpeau/pob/commit/601b94b41d3d1d6a37685aa2b6e3dd4fc8176255))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## 26.0.0 (2025-02-01)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* add src/test-setup.ts support ([d469e23](https://github.com/christophehurpeau/pob/commit/d469e23a31b2ebd0477daf06a01e1c95b1809c9d))
* allow lib to use latest lts ([2c7d51f](https://github.com/christophehurpeau/pob/commit/2c7d51f4bab9e64af469afc1c2b59b74c7c7a8fa))
* app distribute ([5f0869f](https://github.com/christophehurpeau/pob/commit/5f0869f6e363de6c709132ddcd859955c5a6d8ec))
* bundler tsc using experimental-strip-types ([98002f8](https://github.com/christophehurpeau/pob/commit/98002f832c1869e23c5c93c3f5e61b4915e1263b))
* **deps:** update @pob/eslint-config to v59 (major) ([#2329](https://github.com/christophehurpeau/pob/issues/2329)) ([5019b13](https://github.com/christophehurpeau/pob/commit/5019b13dba092342eee72f0d6d766cf2de864555))
* **deps:** update @pob/eslint-config to v59.2.0 ([#2376](https://github.com/christophehurpeau/pob/issues/2376)) ([02738e0](https://github.com/christophehurpeau/pob/commit/02738e07f6788010f5097e0e8f2005aa86199664))
* **deps:** update @pob/eslint-config to v59.3.2 ([#2391](https://github.com/christophehurpeau/pob/issues/2391)) ([7c0b03c](https://github.com/christophehurpeau/pob/commit/7c0b03c56c2da1a27993c4488a2e661de51732fe))
* **deps:** update @pob/eslint-config to v59.4.0 ([#2415](https://github.com/christophehurpeau/pob/issues/2415)) ([7fe3423](https://github.com/christophehurpeau/pob/commit/7fe34235a3ed6500b43e75d6159b23523ebf708e))
* **deps:** update dependency @yeoman/types to v1.5.0 ([#2200](https://github.com/christophehurpeau/pob/issues/2200)) ([7c03bf2](https://github.com/christophehurpeau/pob/commit/7c03bf2237a8221061fd05b8f25e20feb2808aa7))
* **deps:** update dependency eslint to v9.13.0 ([#2290](https://github.com/christophehurpeau/pob/issues/2290)) ([b7728e1](https://github.com/christophehurpeau/pob/commit/b7728e111a881ef7fcf1bf71da350492f71c712c))
* **deps:** update dependency eslint to v9.14.0 ([#2304](https://github.com/christophehurpeau/pob/issues/2304)) ([c13cf99](https://github.com/christophehurpeau/pob/commit/c13cf992bab0f261969e258e79aaaa267512a661))
* **deps:** update dependency eslint to v9.16.0 ([#2308](https://github.com/christophehurpeau/pob/issues/2308)) ([78afd96](https://github.com/christophehurpeau/pob/commit/78afd962ab7d5ed1d735d6a90097f8b010c1621d))
* **deps:** update dependency eslint to v9.17.0 ([#2368](https://github.com/christophehurpeau/pob/issues/2368)) ([6976c32](https://github.com/christophehurpeau/pob/commit/6976c32b4812107b611f2ff5698db47202e857a1))
* **deps:** update dependency eslint to v9.18.0 ([#2409](https://github.com/christophehurpeau/pob/issues/2409)) ([4e73796](https://github.com/christophehurpeau/pob/commit/4e737964a27f660413e98972c7943f70bb2165f0))
* **deps:** update dependency eslint to v9.19.0 ([#2427](https://github.com/christophehurpeau/pob/issues/2427)) ([eca24e4](https://github.com/christophehurpeau/pob/commit/eca24e4ffc9679f9dd0469895ca5f1ea0fdb9f43))
* **deps:** update dependency github-username to v8 ([#1726](https://github.com/christophehurpeau/pob/issues/1726)) ([83927e1](https://github.com/christophehurpeau/pob/commit/83927e14472c9bb77b2c0b8dd75e3866248ac344))
* **deps:** update dependency prettier to v3.4.0 ([#2325](https://github.com/christophehurpeau/pob/issues/2325)) ([367f1dc](https://github.com/christophehurpeau/pob/commit/367f1dcebf3b47b61c024380b6358894dcb6514a))
* **deps:** update dependency yeoman-generator to v7.4.0 ([#2366](https://github.com/christophehurpeau/pob/issues/2366)) ([1311555](https://github.com/christophehurpeau/pob/commit/1311555caecacf9a85f006ccf0e69680749070b4))
* **deps:** update yarn monorepo ([#2393](https://github.com/christophehurpeau/pob/issues/2393)) ([8340af5](https://github.com/christophehurpeau/pob/commit/8340af55093e7a3150d2df0dc01022782294349b))
* has tamagui ([f88d976](https://github.com/christophehurpeau/pob/commit/f88d976ae8422c97cb864800521839a8dd5ac880))
* improve bun support ([24accc2](https://github.com/christophehurpeau/pob/commit/24accc26c5fbf429befdecdc0da663fa10cd00a6))
* start preparing cursorignore ([6cec7ef](https://github.com/christophehurpeau/pob/commit/6cec7ef24ef29074b447eb33d3a27951f0a14237))
* support files lib/index.js rollup-plugin-svgr ([e7c3348](https://github.com/christophehurpeau/pob/commit/e7c3348daf1585ea467e29a6b460c97c280904c2))
* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

### Bug Fixes

* **deps:** update dependency mem-fs to v4.1.2 ([#2364](https://github.com/christophehurpeau/pob/issues/2364)) ([9e4251c](https://github.com/christophehurpeau/pob/commit/9e4251cfc5d7b73896767b54f92656a4ae4e0b01))
* **deps:** update dependency mem-fs-editor to v11.1.3 ([#2281](https://github.com/christophehurpeau/pob/issues/2281)) ([8968978](https://github.com/christophehurpeau/pob/commit/8968978c2b36e4dac94c111d9c8be1e1de0333f8))
* **deps:** update dependency mem-fs-editor to v11.1.4 ([#2365](https://github.com/christophehurpeau/pob/issues/2365)) ([0efde48](https://github.com/christophehurpeau/pob/commit/0efde48c739dd4b9a6d06f1338bc45f652a6fd26))
* **deps:** update dependency prettier to v3.4.1 ([#2328](https://github.com/christophehurpeau/pob/issues/2328)) ([cf236ba](https://github.com/christophehurpeau/pob/commit/cf236bac297964115e0b7bb463f923ea78c51ca8))
* **deps:** update dependency prettier to v3.4.2 ([#2342](https://github.com/christophehurpeau/pob/issues/2342)) ([9f74b5a](https://github.com/christophehurpeau/pob/commit/9f74b5a733416a0f32c666149f47c2d7df81ffe5))
* **deps:** update dependency typescript to v5.7.3 ([#2403](https://github.com/christophehurpeau/pob/issues/2403)) ([958d3c6](https://github.com/christophehurpeau/pob/commit/958d3c6f03d2d49b9f9f5b1c857ddf04a4ae7e4f))
* **deps:** update yarn monorepo ([#2289](https://github.com/christophehurpeau/pob/issues/2289)) ([ca24ce6](https://github.com/christophehurpeau/pob/commit/ca24ce664fc2dc7b1b9788df324a4047fbd4045d))
* **deps:** update yarn monorepo ([#2314](https://github.com/christophehurpeau/pob/issues/2314)) ([a175402](https://github.com/christophehurpeau/pob/commit/a17540280c524ceeed748625c94b7b4c717e0ba2))
* **deps:** update yarn monorepo ([#2322](https://github.com/christophehurpeau/pob/issues/2322)) ([ec71e81](https://github.com/christophehurpeau/pob/commit/ec71e8101df4a3bace9ec3c02874165af7580df6))
* **deps:** update yeoman group ([#2283](https://github.com/christophehurpeau/pob/issues/2283)) ([0737c2b](https://github.com/christophehurpeau/pob/commit/0737c2b05a937507d6fe2edf233067c4bddd6b76))
* fix entryDistName ([1e3d4e4](https://github.com/christophehurpeau/pob/commit/1e3d4e46ceb7afa7bc4b3683b788cbbf5d0816ae))
* fix github ci required check for node 22.x ([4852f1b](https://github.com/christophehurpeau/pob/commit/4852f1b6ea097e156e27606b09e7bf17c6da44a8))
* fixes for bun packageManager ([0f3cd37](https://github.com/christophehurpeau/pob/commit/0f3cd37c1f72f04cb2e84093a4b6b04996038e01))
* if yarn is deleted remove yarn.lock ([e05b8f3](https://github.com/christophehurpeau/pob/commit/e05b8f3f8eb8840ecd282044e1a97efff59819cc))
* only run checks on latest lts version ([1b5ff47](https://github.com/christophehurpeau/pob/commit/1b5ff47050eed0f6e200120a321167c647f70e03))
* **pob:** delete package-lock.json for yarn ([fdadfbc](https://github.com/christophehurpeau/pob/commit/fdadfbc5bcdfc8957fde3a3d9d533a0b38e0fcb6))
* **pob:** fix eslint config react-native-web ([7c5a489](https://github.com/christophehurpeau/pob/commit/7c5a489dd5904a7ce5a52bdd220d833323f5ce17))
* remove gh-pages for coverage only ([a2a875f](https://github.com/christophehurpeau/pob/commit/a2a875f6acf228edd9f009e0ef777d62fb892c9a))
* stop creating babel config if testing is disabled ([d04794b](https://github.com/christophehurpeau/pob/commit/d04794bf682e6dffc0f4ef075d89458092a685b3))
* update codecov-action to v5 ([ff8610c](https://github.com/christophehurpeau/pob/commit/ff8610cfcc65aa5b19dc259b347d6b6b8fe821c3))
* vscode config compatible with eslint linting json files ([d83e473](https://github.com/christophehurpeau/pob/commit/d83e4737a365446ce9b8fbe56618a281de6e4b56))

### Reverts

* Revert "refactor: properly import generators" ([e1e2d46](https://github.com/christophehurpeau/pob/commit/e1e2d468729e3cae03637e8f7169c65e3ba85d4b))

Version bump for dependency: @pob/sort-eslint-config
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [25.3.0](https://github.com/christophehurpeau/pob/compare/pob@25.2.0...pob@25.3.0) (2025-01-18)

### Features

* **deps:** update @pob/eslint-config to v59.3.2 ([#2391](https://github.com/christophehurpeau/pob/issues/2391)) ([7c0b03c](https://github.com/christophehurpeau/pob/commit/7c0b03c56c2da1a27993c4488a2e661de51732fe))
* **deps:** update @pob/eslint-config to v59.4.0 ([#2415](https://github.com/christophehurpeau/pob/issues/2415)) ([7fe3423](https://github.com/christophehurpeau/pob/commit/7fe34235a3ed6500b43e75d6159b23523ebf708e))
* **deps:** update dependency eslint to v9.18.0 ([#2409](https://github.com/christophehurpeau/pob/issues/2409)) ([4e73796](https://github.com/christophehurpeau/pob/commit/4e737964a27f660413e98972c7943f70bb2165f0))
* **deps:** update yarn monorepo ([#2393](https://github.com/christophehurpeau/pob/issues/2393)) ([8340af5](https://github.com/christophehurpeau/pob/commit/8340af55093e7a3150d2df0dc01022782294349b))
* has tamagui ([f88d976](https://github.com/christophehurpeau/pob/commit/f88d976ae8422c97cb864800521839a8dd5ac880))

### Bug Fixes

* **deps:** update dependency typescript to v5.7.3 ([#2403](https://github.com/christophehurpeau/pob/issues/2403)) ([958d3c6](https://github.com/christophehurpeau/pob/commit/958d3c6f03d2d49b9f9f5b1c857ddf04a4ae7e4f))
* **pob:** fix eslint config react-native-web ([7c5a489](https://github.com/christophehurpeau/pob/commit/7c5a489dd5904a7ce5a52bdd220d833323f5ce17))
* stop creating babel config if testing is disabled ([d04794b](https://github.com/christophehurpeau/pob/commit/d04794bf682e6dffc0f4ef075d89458092a685b3))
* vscode config compatible with eslint linting json files ([d83e473](https://github.com/christophehurpeau/pob/commit/d83e4737a365446ce9b8fbe56618a281de6e4b56))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [25.2.0](https://github.com/christophehurpeau/pob/compare/pob@25.1.0...pob@25.2.0) (2024-12-19)

### Features

* **deps:** update dependency yeoman-generator to v7.4.0 ([#2366](https://github.com/christophehurpeau/pob/issues/2366)) ([1311555](https://github.com/christophehurpeau/pob/commit/1311555caecacf9a85f006ccf0e69680749070b4))

### Bug Fixes

* fixes for bun packageManager ([0f3cd37](https://github.com/christophehurpeau/pob/commit/0f3cd37c1f72f04cb2e84093a4b6b04996038e01))
* if yarn is deleted remove yarn.lock ([e05b8f3](https://github.com/christophehurpeau/pob/commit/e05b8f3f8eb8840ecd282044e1a97efff59819cc))

Version bump for dependency: @pob/root


## [25.1.0](https://github.com/christophehurpeau/pob/compare/pob@25.0.0...pob@25.1.0) (2024-12-19)

### Features

* **deps:** update @pob/eslint-config to v59.2.0 ([#2376](https://github.com/christophehurpeau/pob/issues/2376)) ([02738e0](https://github.com/christophehurpeau/pob/commit/02738e07f6788010f5097e0e8f2005aa86199664))
* **deps:** update dependency eslint to v9.17.0 ([#2368](https://github.com/christophehurpeau/pob/issues/2368)) ([6976c32](https://github.com/christophehurpeau/pob/commit/6976c32b4812107b611f2ff5698db47202e857a1))
* improve bun support ([24accc2](https://github.com/christophehurpeau/pob/commit/24accc26c5fbf429befdecdc0da663fa10cd00a6))

### Bug Fixes

* **deps:** update dependency mem-fs to v4.1.2 ([#2364](https://github.com/christophehurpeau/pob/issues/2364)) ([9e4251c](https://github.com/christophehurpeau/pob/commit/9e4251cfc5d7b73896767b54f92656a4ae4e0b01))
* **deps:** update dependency mem-fs-editor to v11.1.4 ([#2365](https://github.com/christophehurpeau/pob/issues/2365)) ([0efde48](https://github.com/christophehurpeau/pob/commit/0efde48c739dd4b9a6d06f1338bc45f652a6fd26))
* **pob:** delete package-lock.json for yarn ([fdadfbc](https://github.com/christophehurpeau/pob/commit/fdadfbc5bcdfc8957fde3a3d9d533a0b38e0fcb6))
* remove gh-pages for coverage only ([a2a875f](https://github.com/christophehurpeau/pob/commit/a2a875f6acf228edd9f009e0ef777d62fb892c9a))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [25.0.0](https://github.com/christophehurpeau/pob/compare/pob@24.5.0...pob@25.0.0) (2024-12-10)

### ⚠ BREAKING CHANGES

* drop legacy module/browser/react-native replaced by exports

### Features

* add src/test-setup.ts support ([d469e23](https://github.com/christophehurpeau/pob/commit/d469e23a31b2ebd0477daf06a01e1c95b1809c9d))
* **deps:** update @pob/eslint-config to v59 (major) ([#2329](https://github.com/christophehurpeau/pob/issues/2329)) ([5019b13](https://github.com/christophehurpeau/pob/commit/5019b13dba092342eee72f0d6d766cf2de864555))
* **deps:** update dependency eslint to v9.16.0 ([#2308](https://github.com/christophehurpeau/pob/issues/2308)) ([78afd96](https://github.com/christophehurpeau/pob/commit/78afd962ab7d5ed1d735d6a90097f8b010c1621d))
* drop legacy module/browser/react-native replaced by exports ([b1363ca](https://github.com/christophehurpeau/pob/commit/b1363ca254fb08179a019d2b2f329936cb7dae2d))
* start preparing cursorignore ([6cec7ef](https://github.com/christophehurpeau/pob/commit/6cec7ef24ef29074b447eb33d3a27951f0a14237))
* support files lib/index.js rollup-plugin-svgr ([e7c3348](https://github.com/christophehurpeau/pob/commit/e7c3348daf1585ea467e29a6b460c97c280904c2))

### Bug Fixes

* fix entryDistName ([1e3d4e4](https://github.com/christophehurpeau/pob/commit/1e3d4e46ceb7afa7bc4b3683b788cbbf5d0816ae))
* fix github ci required check for node 22.x ([4852f1b](https://github.com/christophehurpeau/pob/commit/4852f1b6ea097e156e27606b09e7bf17c6da44a8))
* only run checks on latest lts version ([1b5ff47](https://github.com/christophehurpeau/pob/commit/1b5ff47050eed0f6e200120a321167c647f70e03))

### Reverts

* Revert "feat!: drop legacy module/browser/react-native replaced by exports" ([5971c66](https://github.com/christophehurpeau/pob/commit/5971c669ffd534843a3ea9979a70a0cb1d3d51f8))

Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [24.5.0](https://github.com/christophehurpeau/pob/compare/pob@24.4.0...pob@24.5.0) (2024-12-05)

### Bug Fixes

* **deps:** update dependency prettier to v3.4.2 ([#2342](https://github.com/christophehurpeau/pob/issues/2342)) ([9f74b5a](https://github.com/christophehurpeau/pob/commit/9f74b5a733416a0f32c666149f47c2d7df81ffe5))

Version bump for dependency: @pob/root


## [24.4.0](https://github.com/christophehurpeau/pob/compare/pob@24.3.1...pob@24.4.0) (2024-12-03)

Version bump for dependency: @pob/root


## [24.3.1](https://github.com/christophehurpeau/pob/compare/pob@24.3.0...pob@24.3.1) (2024-12-03)

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [24.3.0](https://github.com/christophehurpeau/pob/compare/pob@24.2.0...pob@24.3.0) (2024-12-01)

### Features

* allow lib to use latest lts ([2c7d51f](https://github.com/christophehurpeau/pob/commit/2c7d51f4bab9e64af469afc1c2b59b74c7c7a8fa))
* bundler tsc using experimental-strip-types ([98002f8](https://github.com/christophehurpeau/pob/commit/98002f832c1869e23c5c93c3f5e61b4915e1263b))
* **deps:** update dependency prettier to v3.4.0 ([#2325](https://github.com/christophehurpeau/pob/issues/2325)) ([367f1dc](https://github.com/christophehurpeau/pob/commit/367f1dcebf3b47b61c024380b6358894dcb6514a))

### Bug Fixes

* **deps:** update dependency prettier to v3.4.1 ([#2328](https://github.com/christophehurpeau/pob/issues/2328)) ([cf236ba](https://github.com/christophehurpeau/pob/commit/cf236bac297964115e0b7bb463f923ea78c51ca8))
* **deps:** update yarn monorepo ([#2314](https://github.com/christophehurpeau/pob/issues/2314)) ([a175402](https://github.com/christophehurpeau/pob/commit/a17540280c524ceeed748625c94b7b4c717e0ba2))
* **deps:** update yarn monorepo ([#2322](https://github.com/christophehurpeau/pob/issues/2322)) ([ec71e81](https://github.com/christophehurpeau/pob/commit/ec71e8101df4a3bace9ec3c02874165af7580df6))

### Reverts

* Revert "refactor: properly import generators" ([e1e2d46](https://github.com/christophehurpeau/pob/commit/e1e2d468729e3cae03637e8f7169c65e3ba85d4b))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [24.2.0](https://github.com/christophehurpeau/pob/compare/pob@24.1.0...pob@24.2.0) (2024-11-17)

### Bug Fixes

* update codecov-action to v5 ([ff8610c](https://github.com/christophehurpeau/pob/commit/ff8610cfcc65aa5b19dc259b347d6b6b8fe821c3))

Version bump for dependency: @pob/root


## [24.1.0](https://github.com/christophehurpeau/pob/compare/pob@24.0.0...pob@24.1.0) (2024-11-12)

### Features

* **deps:** update dependency eslint to v9.14.0 ([#2304](https://github.com/christophehurpeau/pob/issues/2304)) ([c13cf99](https://github.com/christophehurpeau/pob/commit/c13cf992bab0f261969e258e79aaaa267512a661))

Version bump for dependency: @pob/root


## [24.0.0](https://github.com/christophehurpeau/pob/compare/pob@23.4.1...pob@24.0.0) (2024-11-11)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* app distribute ([5f0869f](https://github.com/christophehurpeau/pob/commit/5f0869f6e363de6c709132ddcd859955c5a6d8ec))
* **deps:** update dependency @yeoman/types to v1.5.0 ([#2200](https://github.com/christophehurpeau/pob/issues/2200)) ([7c03bf2](https://github.com/christophehurpeau/pob/commit/7c03bf2237a8221061fd05b8f25e20feb2808aa7))
* **deps:** update dependency eslint to v9.12.0 ([#2271](https://github.com/christophehurpeau/pob/issues/2271)) ([e0d67e6](https://github.com/christophehurpeau/pob/commit/e0d67e63ddb9415c4be366d4c196304c25aae7a2))
* **deps:** update dependency eslint to v9.13.0 ([#2290](https://github.com/christophehurpeau/pob/issues/2290)) ([b7728e1](https://github.com/christophehurpeau/pob/commit/b7728e111a881ef7fcf1bf71da350492f71c712c))
* **deps:** update dependency github-username to v8 ([#1726](https://github.com/christophehurpeau/pob/issues/1726)) ([83927e1](https://github.com/christophehurpeau/pob/commit/83927e14472c9bb77b2c0b8dd75e3866248ac344))
* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

### Bug Fixes

* **deps:** update dependency mem-fs to v4.1.1 ([#2280](https://github.com/christophehurpeau/pob/issues/2280)) ([092b564](https://github.com/christophehurpeau/pob/commit/092b564b6c689f6b7896eec809ff47a68bb20f64))
* **deps:** update dependency mem-fs-editor to v11.1.3 ([#2281](https://github.com/christophehurpeau/pob/issues/2281)) ([8968978](https://github.com/christophehurpeau/pob/commit/8968978c2b36e4dac94c111d9c8be1e1de0333f8))
* **deps:** update dependency yeoman-environment to v4.4.2 ([#2279](https://github.com/christophehurpeau/pob/issues/2279)) ([53a78eb](https://github.com/christophehurpeau/pob/commit/53a78ebb4fe6f301862655d1ab691e94a8bb9425))
* **deps:** update yarn monorepo ([#2289](https://github.com/christophehurpeau/pob/issues/2289)) ([ca24ce6](https://github.com/christophehurpeau/pob/commit/ca24ce664fc2dc7b1b9788df324a4047fbd4045d))
* **deps:** update yeoman group ([#2283](https://github.com/christophehurpeau/pob/issues/2283)) ([0737c2b](https://github.com/christophehurpeau/pob/commit/0737c2b05a937507d6fe2edf233067c4bddd6b76))

Version bump for dependency: @pob/sort-eslint-config
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [23.4.1](https://github.com/christophehurpeau/pob/compare/pob@23.4.0...pob@23.4.1) (2024-09-29)

### Bug Fixes

* add yarnrc.yml in prettier ignore ([3be4353](https://github.com/christophehurpeau/pob/commit/3be4353b3f5baf06c894e8269aec1d8570b0b429))
* only try to update yarnrc on changes ([2390c71](https://github.com/christophehurpeau/pob/commit/2390c71bc8363ee48aab0790068265a363714b32))

Version bump for dependency: @pob/root


## [23.4.0](https://github.com/christophehurpeau/pob/compare/pob@23.3.0...pob@23.4.0) (2024-09-29)

Version bump for dependency: @pob/root


## [23.3.0](https://github.com/christophehurpeau/pob/compare/pob@23.2.1...pob@23.3.0) (2024-09-29)

### Features

* **deps:** update @pob/eslint-config to v58.1.0 ([#2221](https://github.com/christophehurpeau/pob/issues/2221)) ([f9ebbcf](https://github.com/christophehurpeau/pob/commit/f9ebbcfb5eae25a16771d1d2bb6df7c97002ab26))
* **deps:** update dependency @yeoman/types to v1.3.0 ([#2194](https://github.com/christophehurpeau/pob/issues/2194)) ([8e5b274](https://github.com/christophehurpeau/pob/commit/8e5b2746ef13db50a48d9a5a18af64179b993ffb))
* **deps:** update dependency eslint to v9.10.0 ([#2214](https://github.com/christophehurpeau/pob/issues/2214)) ([da9e539](https://github.com/christophehurpeau/pob/commit/da9e5396d3fa2f1a5d13726fa4cbfebc3081ddbc))
* **deps:** update dependency eslint to v9.11.0 ([#2243](https://github.com/christophehurpeau/pob/issues/2243)) ([521792a](https://github.com/christophehurpeau/pob/commit/521792a67cf787c5b59ffcf233c13d3195cf6de3))
* **deps:** update dependency mem-fs-editor to v11.1.1 ([#2178](https://github.com/christophehurpeau/pob/issues/2178)) ([5df57e4](https://github.com/christophehurpeau/pob/commit/5df57e4f1adb863eab0ccbd694620ec1350d4993))
* **deps:** update dependency validate-npm-package-name to v6 ([#2256](https://github.com/christophehurpeau/pob/issues/2256)) ([6ffd7d7](https://github.com/christophehurpeau/pob/commit/6ffd7d72f2d522498e3cd320883f330ed7f20b33))
* **deps:** update yarn monorepo ([#2232](https://github.com/christophehurpeau/pob/issues/2232)) ([1af03f3](https://github.com/christophehurpeau/pob/commit/1af03f3d7383061780b70f29dbb5119a80b863fc))

### Bug Fixes

* checkjs config file support composite ([414b144](https://github.com/christophehurpeau/pob/commit/414b1449146e4b1626f0338944bff8a27ebb1589))
* **deps:** update @pob/eslint-config to v58.0.1 ([#2191](https://github.com/christophehurpeau/pob/issues/2191)) ([5a574b5](https://github.com/christophehurpeau/pob/commit/5a574b573e0a90b267890df341fde2dcdfad7e14))
* **deps:** update @pob/eslint-config to v58.0.2 ([#2215](https://github.com/christophehurpeau/pob/issues/2215)) ([a6076ec](https://github.com/christophehurpeau/pob/commit/a6076ecacd2233d3c9a51a44b4ecff8388b119b5))
* **deps:** update dependency @yeoman/types to v1.2.1 ([#2192](https://github.com/christophehurpeau/pob/issues/2192)) ([3a237f8](https://github.com/christophehurpeau/pob/commit/3a237f8c3ccbec98f41081d2e537a52e1b0b4cba))
* **deps:** update dependency eslint to v9.11.1 ([#2248](https://github.com/christophehurpeau/pob/issues/2248)) ([8c904f5](https://github.com/christophehurpeau/pob/commit/8c904f54d698a8718acc63cd723a353e37642d26))
* **deps:** update dependency eslint to v9.9.1 ([#2187](https://github.com/christophehurpeau/pob/issues/2187)) ([b7b72fe](https://github.com/christophehurpeau/pob/commit/b7b72fe362688a457a10f8a4ed6cc506b9da1d24))
* **deps:** update yarn monorepo to v4.4.1 ([#2190](https://github.com/christophehurpeau/pob/issues/2190)) ([1ff2d31](https://github.com/christophehurpeau/pob/commit/1ff2d3164660814f3516f280827fe78f6b059773))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [23.2.1](https://github.com/christophehurpeau/pob/compare/pob@23.2.0...pob@23.2.1) (2024-08-15)

Version bump for dependency: yarn-workspace-utils


## [23.2.0](https://github.com/christophehurpeau/pob/compare/pob@23.1.0...pob@23.2.0) (2024-08-15)

### Features

* codecov fail_ci_if_error: true ([0dc2f0d](https://github.com/christophehurpeau/pob/commit/0dc2f0d6f87e1871c65fa36be7a33df2c9bf3dae))
* fail ci if codecov token is missing ([40725d6](https://github.com/christophehurpeau/pob/commit/40725d6dd9c82cfe666006b8d21f641617ca8d59))
* typescript check-only ([688fe59](https://github.com/christophehurpeau/pob/commit/688fe59d8a857e8b94a7af78349f909f7ed4d6e7))

### Bug Fixes

* disable ts test util config when no ts is used ([d5cf807](https://github.com/christophehurpeau/pob/commit/d5cf807fb7604cf1e0d4355ebe069323156ce0ef))
* fix coverage config ([3621c92](https://github.com/christophehurpeau/pob/commit/3621c9246d44219c6d64f34079b254074181d782))

Version bump for dependency: @pob/root


## [23.1.0](https://github.com/christophehurpeau/pob/compare/pob@23.0.1...pob@23.1.0) (2024-08-14)

### Features

* support commonjs eslint config ([d69b1c0](https://github.com/christophehurpeau/pob/commit/d69b1c09e397a576b19ab4e25784a90f855b87b2))
* update eslint 9 ([7542a8c](https://github.com/christophehurpeau/pob/commit/7542a8c009f65fbde196139e7e9e88ec2790e9f5))

### Bug Fixes

* eslint command for flat config ([0250f19](https://github.com/christophehurpeau/pob/commit/0250f19c252f47ba2523a98e8d1e20400743dc0c))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [23.0.1](https://github.com/christophehurpeau/pob/compare/pob@23.0.0...pob@23.0.1) (2024-08-12)

### Bug Fixes

* **pob:** use copyAndFormatTpl to auto format eslint.config.js ([06b0707](https://github.com/christophehurpeau/pob/commit/06b0707532223f4c55c070d116f839af5f9aaa45))
* update pob eslint config ([981c435](https://github.com/christophehurpeau/pob/commit/981c435c6741f672eb96651726c879ace6c1ec63))

Version bump for dependency: yarn-workspace-utils


## [23.0.0](https://github.com/christophehurpeau/pob/compare/pob@22.5.0...pob@23.0.0) (2024-08-11)

### ⚠ BREAKING CHANGES

* update to eslint flat config

### Features

* update to eslint flat config ([9e9b530](https://github.com/christophehurpeau/pob/commit/9e9b530e1c89ad4f0fafa1af8f4a13816544f16c))

Version bump for dependency: @pob/sort-eslint-config
Version bump for dependency: @pob/sort-object
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [22.5.0](https://github.com/christophehurpeau/pob/compare/pob@22.4.1...pob@22.5.0) (2024-08-11)

Version bump for dependency: @pob/root


## [22.4.1](https://github.com/christophehurpeau/pob/compare/pob@22.4.0...pob@22.4.1) (2024-08-04)

Version bump for dependency: @pob/root


## [22.4.0](https://github.com/christophehurpeau/pob/compare/pob@22.3.0...pob@22.4.0) (2024-08-04)

### Features

* add update for @vitest/coverage-v8 ([187f66e](https://github.com/christophehurpeau/pob/commit/187f66e3949df1f18beea70bbc7077f74e1bd1ae))
* **deps:** update yarn monorepo ([#2157](https://github.com/christophehurpeau/pob/issues/2157)) ([ea6e768](https://github.com/christophehurpeau/pob/commit/ea6e768cf14468abd740cd5bcfa586e8a5893a7e))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [22.3.0](https://github.com/christophehurpeau/pob/compare/pob@22.2.0...pob@22.3.0) (2024-07-30)

### Features

* **deps:** update @pob/eslint-config to v56.1.0 ([#2149](https://github.com/christophehurpeau/pob/issues/2149)) ([061b9d7](https://github.com/christophehurpeau/pob/commit/061b9d7d43bc1826e1d7fdbebd0c812f37d2c91b))
* **pob:** move more stuff from commonbabel to commontranspiler ([fad5d29](https://github.com/christophehurpeau/pob/commit/fad5d2902ea91370af3a4218b0624c34e691bad3))

### Bug Fixes

* **pob:** fix template ([035eff7](https://github.com/christophehurpeau/pob/commit/035eff78368cca1e3c60be4ddf44b16eae8b28c2))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [22.2.0](https://github.com/christophehurpeau/pob/compare/pob@22.1.1...pob@22.2.0) (2024-07-27)

### Features

* **deps:** update dependency yeoman-generator to v7.3.0 ([#2098](https://github.com/christophehurpeau/pob/issues/2098)) ([5e2295b](https://github.com/christophehurpeau/pob/commit/5e2295b2e983752f7eaf42c22d30cced22c5fce6))
* **deps:** update yarn monorepo ([#2087](https://github.com/christophehurpeau/pob/issues/2087)) ([fa9d77b](https://github.com/christophehurpeau/pob/commit/fa9d77bf2cfe11d736d288362ad5df9255533e65))

### Bug Fixes

* **deps:** update dependency prettier to v3.3.2 ([#2089](https://github.com/christophehurpeau/pob/issues/2089)) ([cc20ddd](https://github.com/christophehurpeau/pob/commit/cc20ddd10f743f57b0f13e3630b2945cdb1104a9))
* **deps:** update dependency prettier to v3.3.3 ([#2140](https://github.com/christophehurpeau/pob/issues/2140)) ([c44959e](https://github.com/christophehurpeau/pob/commit/c44959ed852e087419bf5b61f9460e6a3e02b789))
* **deps:** update dependency semver to v7.6.3 ([#2141](https://github.com/christophehurpeau/pob/issues/2141)) ([047d95c](https://github.com/christophehurpeau/pob/commit/047d95c38ce1e5b267be78579400620b99c7de64))
* **deps:** update dependency yeoman-generator to v7.3.1 ([#2099](https://github.com/christophehurpeau/pob/issues/2099)) ([a632c39](https://github.com/christophehurpeau/pob/commit/a632c39899b44a4222e9e48fe1f5c1b038b60824))
* **deps:** update dependency yeoman-generator to v7.3.2 ([#2118](https://github.com/christophehurpeau/pob/issues/2118)) ([f385316](https://github.com/christophehurpeau/pob/commit/f3853160b128a36843e14ef63a3d8d58d53dd08a))
* **deps:** update yarn monorepo ([#2111](https://github.com/christophehurpeau/pob/issues/2111)) ([7abc59d](https://github.com/christophehurpeau/pob/commit/7abc59d18cf9f3ea2ca9b763be4d4c9477253bcb))

Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [22.1.1](https://github.com/christophehurpeau/pob/compare/pob@22.1.0...pob@22.1.1) (2024-06-08)

Version bump for dependency: @pob/root


## [22.1.0](https://github.com/christophehurpeau/pob/compare/pob@22.0.0...pob@22.1.0) (2024-06-08)

### Features

* **pob:** add __mocks__ folder in eslint config ([0b1b337](https://github.com/christophehurpeau/pob/commit/0b1b3373cb9fbe6abf1f520f5a84bc4de26d7756))
* **pob:** add vitest dependency and very basic vite config ([ea23527](https://github.com/christophehurpeau/pob/commit/ea23527fa6c69b6e9c89a1f1287dd8aac696a3f3))

Version bump for dependency: @pob/root


## [22.0.0](https://github.com/christophehurpeau/pob/compare/pob@21.1.0...pob@22.0.0) (2024-06-07)

### Bug Fixes

* **pob:** yarn config delete compressionLevel if present ([719c86d](https://github.com/christophehurpeau/pob/commit/719c86d172323aac6c616f6d4d013ee683c217aa))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [21.1.0](https://github.com/christophehurpeau/pob/compare/pob@21.0.0...pob@21.1.0) (2024-06-07)

Version bump for dependency: @pob/root


## [21.0.0](https://github.com/christophehurpeau/pob/compare/pob@20.0.0...pob@21.0.0) (2024-06-07)

### ⚠ BREAKING CHANGES

* **deps:** use async prettier or prettier/sync 

### Features

* add package yarn-version ([e2e8be6](https://github.com/christophehurpeau/pob/commit/e2e8be65fd50f9084c519fd07503748a1d970509))
* **deps:** update @pob/eslint-config to v56 (major) ([#2036](https://github.com/christophehurpeau/pob/issues/2036)) ([b26302b](https://github.com/christophehurpeau/pob/commit/b26302bd6dbf9bf4da2e97238c59ae80282ad9a4))
* **deps:** update dependency @rollup/plugin-run to v3.1.0 ([#2079](https://github.com/christophehurpeau/pob/issues/2079)) ([c2ef4fa](https://github.com/christophehurpeau/pob/commit/c2ef4fa22322952dcb626a5d99bc16e141684cd0))
* **deps:** update dependency conventional-changelog-conventionalcommits to v8 ([#2033](https://github.com/christophehurpeau/pob/issues/2033)) ([e7a568e](https://github.com/christophehurpeau/pob/commit/e7a568e4fabea00955bc6f005d85088f947f58cb))
* **deps:** update dependency esbuild to v0.21.0 ([#2040](https://github.com/christophehurpeau/pob/issues/2040)) ([dc252dc](https://github.com/christophehurpeau/pob/commit/dc252dc815dd450e2687e3f5784c3604bcfbab3c))
* **deps:** update dependency glob to v10.4.0 ([#2061](https://github.com/christophehurpeau/pob/issues/2061)) ([05dd06f](https://github.com/christophehurpeau/pob/commit/05dd06f1fb51d3cff0b95d6457fb9060d5d2db29))
* **deps:** update dependency prettier to v3 ([#1698](https://github.com/christophehurpeau/pob/issues/1698)) ([a65e641](https://github.com/christophehurpeau/pob/commit/a65e6418d4b80680b753a773b02925603df8ea12))
* **deps:** update dependency prettier to v3.3.0 ([#2071](https://github.com/christophehurpeau/pob/issues/2071)) ([04f24c3](https://github.com/christophehurpeau/pob/commit/04f24c33fcab0472cc830675696c219ee5ba14f9))
* **deps:** update dependency yeoman-generator to v7.2.0 ([#2063](https://github.com/christophehurpeau/pob/issues/2063)) ([a5b8748](https://github.com/christophehurpeau/pob/commit/a5b8748fecedff6291475656672feb1766c60e5f))
* migrate pob.babelEnvs to pob.envs + pob.bundler ([6baa9bb](https://github.com/christophehurpeau/pob/commit/6baa9bb986a1321beefcf9de3de566c285e548d1))

### Bug Fixes

* commit build of yarn-version ([539f4b2](https://github.com/christophehurpeau/pob/commit/539f4b2e12d8df4dc5cec272a24343721f4d2bdb))
* **deps:** update dependency esbuild to v0.21.1 ([#2042](https://github.com/christophehurpeau/pob/issues/2042)) ([2c47629](https://github.com/christophehurpeau/pob/commit/2c476296d1ecabaf272461df0901786bcea07aab))
* **deps:** update dependency esbuild to v0.21.2 ([#2051](https://github.com/christophehurpeau/pob/issues/2051)) ([8e8596f](https://github.com/christophehurpeau/pob/commit/8e8596f11350ee7e152ebec5603295edea8e6da7))
* **deps:** update dependency esbuild to v0.21.3 ([#2055](https://github.com/christophehurpeau/pob/issues/2055)) ([f27179c](https://github.com/christophehurpeau/pob/commit/f27179c5d6f4259a2885ee9097cf857b73849cef))
* **deps:** update dependency esbuild to v0.21.4 ([#2065](https://github.com/christophehurpeau/pob/issues/2065)) ([984e479](https://github.com/christophehurpeau/pob/commit/984e479c1958c224bc584936c13908578563e29d))
* **deps:** update dependency glob to v10.3.14 ([#2047](https://github.com/christophehurpeau/pob/issues/2047)) ([201fff2](https://github.com/christophehurpeau/pob/commit/201fff2e3def4a8c7344af403464e7bf16eb44bc))
* **deps:** update dependency glob to v10.3.15 ([#2050](https://github.com/christophehurpeau/pob/issues/2050)) ([8142969](https://github.com/christophehurpeau/pob/commit/8142969c29cda5fb5f8cf924522fd719ac0278d7))
* **deps:** update dependency glob to v10.3.16 ([#2056](https://github.com/christophehurpeau/pob/issues/2056)) ([d5ce7c0](https://github.com/christophehurpeau/pob/commit/d5ce7c0922a93a188250eb5e6a5eb8b14ac76630))
* **deps:** update dependency glob to v10.4.1 ([#2062](https://github.com/christophehurpeau/pob/issues/2062)) ([c9eb614](https://github.com/christophehurpeau/pob/commit/c9eb614f8b0906bf4757bb21ed2bed570dbf55c4))
* **deps:** update dependency lint-staged to v15.2.4 ([#2057](https://github.com/christophehurpeau/pob/issues/2057)) ([3266770](https://github.com/christophehurpeau/pob/commit/3266770fc90c82ccc25cd0bce67106063cf38b51))
* **deps:** update dependency lint-staged to v15.2.5 ([#2066](https://github.com/christophehurpeau/pob/issues/2066)) ([0c5396b](https://github.com/christophehurpeau/pob/commit/0c5396b73c9a99e37964c9752f2f55b4079f888e))
* **deps:** update dependency mem-fs-editor to v11.0.1 ([#2060](https://github.com/christophehurpeau/pob/issues/2060)) ([a4824cb](https://github.com/christophehurpeau/pob/commit/a4824cb89b8d94846ac7eb4ca062a500cadcc606))
* **deps:** update dependency prettier to v3.3.1 ([#2078](https://github.com/christophehurpeau/pob/issues/2078)) ([57ecb30](https://github.com/christophehurpeau/pob/commit/57ecb301bc6dded8e9063c1e3afc9f6f04d023b1))
* **deps:** update dependency semver to v7.6.1 ([#2041](https://github.com/christophehurpeau/pob/issues/2041)) ([17b20a3](https://github.com/christophehurpeau/pob/commit/17b20a3a352e4fbcda88d2e43938a8dbafe0667c))
* **deps:** update dependency semver to v7.6.2 ([#2048](https://github.com/christophehurpeau/pob/issues/2048)) ([e4a50f3](https://github.com/christophehurpeau/pob/commit/e4a50f3c11b87306ed30ec0cbcdd8f6f23a4ac75))
* **deps:** update dependency yeoman-environment to v4.4.1 ([#2073](https://github.com/christophehurpeau/pob/issues/2073)) ([528734e](https://github.com/christophehurpeau/pob/commit/528734e27f1f0b59ab5f5d87ff98e95385168b72))
* **deps:** update yarn monorepo ([#2045](https://github.com/christophehurpeau/pob/issues/2045)) ([bfce168](https://github.com/christophehurpeau/pob/commit/bfce1680e6df15f6a57e83fefc39e1257bf8f6e3))
* fix for CommonTestingGenerator ([e7f93df](https://github.com/christophehurpeau/pob/commit/e7f93df65007fe8a6e5faac6fd3d796adf6d3233))
* fix yarn-version command ([87e25ca](https://github.com/christophehurpeau/pob/commit/87e25cae86d3730f14e50e6370efe69bd2e21814))
* **pob:** leave default compressionLevel config ([3d4c5d1](https://github.com/christophehurpeau/pob/commit/3d4c5d1e92ec1194dec99e768c2743e085c1fa94))
* **pob:** missing await ([f91682b](https://github.com/christophehurpeau/pob/commit/f91682b72016733065d7d505c6be5d4fddad25d8))
* update json5 ([4034c94](https://github.com/christophehurpeau/pob/commit/4034c947a1111021ee037144cefbee0cd39b9d33))
Version bump for dependency: @pob/sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: @pob/root


## [20.0.0](https://github.com/christophehurpeau/pob/compare/pob@19.2.0...pob@20.0.0) (2024-05-05)

Note: no notable changes

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [19.2.0](https://github.com/christophehurpeau/pob/compare/pob@19.1.1...pob@19.2.0) (2024-05-05)


### Features

* add tsconfig template for js ([237ad7a](https://github.com/christophehurpeau/pob/commit/237ad7a54abe14d8f49db8057adffe00d1b823cd))
* **deps:** update @pob/eslint-config to v55.3.0 ([#2035](https://github.com/christophehurpeau/pob/issues/2035)) ([0f05da8](https://github.com/christophehurpeau/pob/commit/0f05da803035953e8b32c87bab59649cdb448aa5))

Version bump for dependency: yarn-workspace-utils


## [19.1.1](https://github.com/christophehurpeau/pob/compare/pob@19.1.0...pob@19.1.1) (2024-05-05)


### Bug Fixes

* make sure .yarn/cache is deleted when disableYarnGitCache is enabled ([242c678](https://github.com/christophehurpeau/pob/commit/242c678a26b49b617d401b598c466cdeb88ad497))




## [19.1.0](https://github.com/christophehurpeau/pob/compare/pob@19.0.3...pob@19.1.0) (2024-05-05)


### Features

* support yarn nodeLinker pnpm ([340e5ab](https://github.com/christophehurpeau/pob/commit/340e5aba71f6943614445f50b20f1c3d3e68f01a))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [19.0.3](https://github.com/christophehurpeau/pob/compare/pob@19.0.2...pob@19.0.3) (2024-05-04)

Note: no notable changes




## [19.0.2](https://github.com/christophehurpeau/pob/compare/pob@19.0.1...pob@19.0.2) (2024-05-04)

Note: no notable changes




## [19.0.1](https://github.com/christophehurpeau/pob/compare/pob@19.0.0...pob@19.0.1) (2024-05-04)

Note: no notable changes




## [19.0.0](https://github.com/christophehurpeau/pob/compare/pob@18.4.2...pob@19.0.0) (2024-05-04)


### ⚠ BREAKING CHANGES

* enable "disableYarnGitCache" by default

### Features

* **deps:** update yarn monorepo ([#2032](https://github.com/christophehurpeau/pob/issues/2032)) ([d2b7b8a](https://github.com/christophehurpeau/pob/commit/d2b7b8adc11a13f4b4d96cdd08851ad66f3c83a0))
* enable "disableYarnGitCache" by default ([b7ce323](https://github.com/christophehurpeau/pob/commit/b7ce323c51e0e875228478d708f27511325b844c))
* **pob:** remove metro-health-check in gitignore as I dont use them ([dc09df0](https://github.com/christophehurpeau/pob/commit/dc09df0ae0600294ae4ecdc0fb571797f5cc7b43))
* use codecov-action v4 ([73174bd](https://github.com/christophehurpeau/pob/commit/73174bd93ce1b0b9f93e360a7ea29478d7550400))


### Bug Fixes

* **pob:** fix vitest coverage commands ([770f995](https://github.com/christophehurpeau/pob/commit/770f995a2f679e63771ca5b1d30a386a66fd2f05))
* run tsc with typescript and no babel ([96d1283](https://github.com/christophehurpeau/pob/commit/96d1283d2f79dfdeabc1c39ad57d299419ec44ed))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [18.4.2](https://github.com/christophehurpeau/pob/compare/pob@18.4.1...pob@18.4.2) (2024-04-24)

Note: no notable changes




## [18.4.1](https://github.com/christophehurpeau/pob/compare/pob@18.4.0...pob@18.4.1) (2024-04-22)

Note: no notable changes




## [18.4.0](https://github.com/christophehurpeau/pob/compare/pob@18.3.0...pob@18.4.0) (2024-04-21)


### Features

* add app untranspiled-library ([c702f3e](https://github.com/christophehurpeau/pob/commit/c702f3e8170809b8c7b9ac5fe6cad4f6f7e70779))
* add rollup-esbuild ([a1085db](https://github.com/christophehurpeau/pob/commit/a1085dbe6ea69767596dd46813044b96fbf713dd))
* add swc support and improve jest without babel ([e7b050d](https://github.com/christophehurpeau/pob/commit/e7b050d3b7ac5ab2ec68d98095bb9832fdbc88bb))
* add vitest support ([db3344c](https://github.com/christophehurpeau/pob/commit/db3344c45197f4b1bdfaa78df7dff25b37d291e2))
* better support next and add example ([a60ce83](https://github.com/christophehurpeau/pob/commit/a60ce83d8277efb0eef65c5b3372ff89570919fb))
* **deps:** update @pob/eslint-config to v55 (major) ([#2020](https://github.com/christophehurpeau/pob/issues/2020)) ([434d5b3](https://github.com/christophehurpeau/pob/commit/434d5b3dce53b1925091138444881a13e2a962d9))
* **deps:** update @pob/eslint-config to v55.2.1 ([#2021](https://github.com/christophehurpeau/pob/issues/2021)) ([cdfe421](https://github.com/christophehurpeau/pob/commit/cdfe42126842ac1cb46d233ca7203fd241863a81))
* **deps:** update dependency @yeoman/types to v1.2.0 ([#1962](https://github.com/christophehurpeau/pob/issues/1962)) ([3566bfd](https://github.com/christophehurpeau/pob/commit/3566bfdbc71ee07662d4b10ec76887c5407118e7))
* **deps:** update dependency eslint to v8.57.0 ([#1942](https://github.com/christophehurpeau/pob/issues/1942)) ([69753af](https://github.com/christophehurpeau/pob/commit/69753aff1bea9e5801bd4deaa22d6d4eefba8e62))
* **deps:** update dependency mem-fs to v4.1.0 ([#1945](https://github.com/christophehurpeau/pob/issues/1945)) ([c5c31cf](https://github.com/christophehurpeau/pob/commit/c5c31cfdf15018fbdfa9a4511d86fd6a9d72f277))
* **deps:** update dependency yeoman-environment to v4.4.0 ([#1963](https://github.com/christophehurpeau/pob/issues/1963)) ([1a7dbb8](https://github.com/christophehurpeau/pob/commit/1a7dbb8fde589f3ad9e6e870cc767b9821832170))
* **pob:** add tslib ([fb4ead7](https://github.com/christophehurpeau/pob/commit/fb4ead72f5ae31ae894b4f7e9f65fdc05c5e6be0))
* simple esbuild bundler ([80659fa](https://github.com/christophehurpeau/pob/commit/80659fadb42190463585ff54e865af09e31fdc0d))
* update peaceiris/actions-gh-pages to v4 ([a67c672](https://github.com/christophehurpeau/pob/commit/a67c672c539c2662650e7b1c00bbc95a4c53fca3))


### Bug Fixes

* **deps:** update @pob/eslint-config to v54.0.1 ([#1943](https://github.com/christophehurpeau/pob/issues/1943)) ([309437f](https://github.com/christophehurpeau/pob/commit/309437f195bfdfc9a6c00eec039fd74cba0a6ef8))
* **deps:** update @pob/eslint-config to v54.0.2 ([#2000](https://github.com/christophehurpeau/pob/issues/2000)) ([04366c3](https://github.com/christophehurpeau/pob/commit/04366c3fe1917595a4b52369837ba31868e84164))
* **deps:** update yarn monorepo to v4.1.1 ([#1955](https://github.com/christophehurpeau/pob/issues/1955)) ([872ccc1](https://github.com/christophehurpeau/pob/commit/872ccc1c51462a42edbce7b50c6d44dbf625647b))
* few fixes for monorepo migrate ([a36ab40](https://github.com/christophehurpeau/pob/commit/a36ab408456ced31d8512a1b30391273dffcbe73))
* fix previous commit ([cd870dc](https://github.com/christophehurpeau/pob/commit/cd870dccce1e4d80ed38e854915407084e8b0001))
* missing dependency alp-rollup-plugin-config ([9cdc4e4](https://github.com/christophehurpeau/pob/commit/9cdc4e40fb7fa9ee2140618da5eef978de0f5f31))
* **pob:** fix lint src directory with typescript and no babel ([b7d32a4](https://github.com/christophehurpeau/pob/commit/b7d32a4753ecf20742c8c4158f50f96e5d225e6d))
* properly determine node only with typescript and no babel ([3a8d958](https://github.com/christophehurpeau/pob/commit/3a8d9584ecb9c6810e577891f4c040b338364c10))
* tslib prefix ([b86d5e4](https://github.com/christophehurpeau/pob/commit/b86d5e47912fb16d0f58157d228772af43f00e80))

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [18.3.0](https://github.com/christophehurpeau/pob/compare/pob@18.2.0...pob@18.3.0) (2024-02-17)


### Features

* add directory in extraEntries for usage in files ([17839e6](https://github.com/christophehurpeau/pob/commit/17839e65d6a4f5c50e8f7e4e9da635fc3e0b7382))
* custom test folder ([f3214b9](https://github.com/christophehurpeau/pob/commit/f3214b9554dd2ce057786dad762a9eef07a25c41))
* **deps:** update dependency semver to v7.6.0 ([#1930](https://github.com/christophehurpeau/pob/issues/1930)) ([dfc8761](https://github.com/christophehurpeau/pob/commit/dfc8761b8123fbb5a9bdf25ba296a20043e25aae))
* **deps:** update dependency yeoman-environment to v4.2.1 ([#1901](https://github.com/christophehurpeau/pob/issues/1901)) ([e8bb372](https://github.com/christophehurpeau/pob/commit/e8bb372cd141cedc2736913b84e861768636f26e))
* **deps:** update dependency yeoman-environment to v4.3.0 ([#1917](https://github.com/christophehurpeau/pob/issues/1917)) ([453fdd9](https://github.com/christophehurpeau/pob/commit/453fdd96725e740306c9341595f1b9e1af15f3fc))
* **deps:** update yarn monorepo ([#1918](https://github.com/christophehurpeau/pob/issues/1918)) ([288ed84](https://github.com/christophehurpeau/pob/commit/288ed84945daa7813dcfb692ee459676a119b9bf))


### Bug Fixes

* fix export when omitVersionInFileName is set ([501367f](https://github.com/christophehurpeau/pob/commit/501367f0072f9ac41ace22312c0576afd7b1645a))
* fix jest enabled condition ([c10f8b1](https://github.com/christophehurpeau/pob/commit/c10f8b19139d41ef1565a5e7314dbdee5d67cdba))
* fix srcDirectory for app library ([7df6ba1](https://github.com/christophehurpeau/pob/commit/7df6ba14228326ee9b00b3fa2ec7af1204398860))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [18.2.0](https://github.com/christophehurpeau/pob/compare/pob@18.1.1...pob@18.2.0) (2023-12-31)


### Features

* initial work for monorepo node test runner ([c013532](https://github.com/christophehurpeau/pob/commit/c013532d6f204eb59861a95d946604f858cabe1a))


### Bug Fixes

* monorepo test runner ([d0d443f](https://github.com/christophehurpeau/pob/commit/d0d443ff95c03671378bb1f7a2c947075b982a04))
* **pob:** fix test override existing detection ([a030544](https://github.com/christophehurpeau/pob/commit/a03054400ded303aa8129f271a5abf1ee0701355))
* **pob:** fix test override existing detection ([4c54e86](https://github.com/christophehurpeau/pob/commit/4c54e86ba53e0cdad4ffa784ee8d89b96a139a4f))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [18.1.1](https://github.com/christophehurpeau/pob/compare/pob@18.1.0...pob@18.1.1) (2023-12-29)


### Bug Fixes

* fix definition path for app library ([4f0c265](https://github.com/christophehurpeau/pob/commit/4f0c2652a7fb498e541a1615aea15849e8cb0032))




## [18.1.0](https://github.com/christophehurpeau/pob/compare/pob@18.0.0...pob@18.1.0) (2023-12-29)


### Features

* enable typescript-eslint EXPERIMENTAL_useProjectService option ([4bccf68](https://github.com/christophehurpeau/pob/commit/4bccf68b4f743dba5211432ea1dba056e901bc93))


### Bug Fixes

* fix package.type for app library ([d5df9d7](https://github.com/christophehurpeau/pob/commit/d5df9d72f2325c042e3ff2d610a2d3d4c378c950))




## [18.0.0](https://github.com/christophehurpeau/pob/compare/pob@17.4.0...pob@18.0.0) (2023-12-29)


### Features

* improve tsconfigs ([9112fb1](https://github.com/christophehurpeau/pob/commit/9112fb13dd1ed9ab5191a39c92140a0d8653ff3a))


### Bug Fixes

* fix documentation lcov ([ff6166f](https://github.com/christophehurpeau/pob/commit/ff6166f77ad4faf6039d0dc69337ac6e20fa10af))
* fix experimental-test-coverage option ([d598efd](https://github.com/christophehurpeau/pob/commit/d598efd3818cd1e26dfb34f4f636bc2469400fe7))
* fix test override existing detection ([744d556](https://github.com/christophehurpeau/pob/commit/744d5569541d27c5c4beee84a620f0e40f369b29))
* **pob:** fix node test runner coverage ([e9ba7b1](https://github.com/christophehurpeau/pob/commit/e9ba7b1f035bb318fe9e20cddd93df295a4df1d1))
* **pob:** fix test override existing detection ([5916c16](https://github.com/christophehurpeau/pob/commit/5916c16162a28e333410315d8d82fbf3bea2f5cc))
* **pob:** update test runner ([29f7f0c](https://github.com/christophehurpeau/pob/commit/29f7f0c539401fcb9086fa913beb7935da7a8857))

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [17.4.0](https://github.com/christophehurpeau/pob/compare/pob@17.3.0...pob@17.4.0) (2023-12-28)


### Features

* **deps:** update @pob/eslint-config to v53 (major) ([#1886](https://github.com/christophehurpeau/pob/issues/1886)) ([de65f51](https://github.com/christophehurpeau/pob/commit/de65f51549afac0be03a124dba04dbb3a76f1b4e))
* **deps:** update dependency @pob/eslint-config-typescript to v53.1.0 ([#1887](https://github.com/christophehurpeau/pob/issues/1887)) ([cca20c4](https://github.com/christophehurpeau/pob/commit/cca20c4e44aafdf05ba7928e02b290d2445d00cb))
* keep configuring ts-node and typescript for ts without babel ([8483dc0](https://github.com/christophehurpeau/pob/commit/8483dc080170befe5a3be3e4dfc8fe7d8e74d0ae))

Version bump for dependency: yarn-workspace-utils


## [17.3.0](https://github.com/christophehurpeau/pob/compare/pob@17.2.1...pob@17.3.0) (2023-12-28)


### Features

* configure declarationDir ([338a4dc](https://github.com/christophehurpeau/pob/commit/338a4dc7a642e9f8c24f953d5368745467578a38))
* use ts-node if needed with rollup-typescript ([9aefca2](https://github.com/christophehurpeau/pob/commit/9aefca2f69ba7bf2ff6f142e5156937d1c9e47fe))


### Bug Fixes

* add srcdirectory for glob tests ([3902bbd](https://github.com/christophehurpeau/pob/commit/3902bbdc088293df17a328687661a3dcb0a0c2a3))
* add TS_NODE_PROJECT ([f67673b](https://github.com/christophehurpeau/pob/commit/f67673bd35a4ee84965de229266d5b944f8c49ef))

Version bump for dependency: root


## [17.2.1](https://github.com/christophehurpeau/pob/compare/pob@17.2.0...pob@17.2.1) (2023-12-27)


### Bug Fixes

* add tsimp cache in gitignore ([d598fa4](https://github.com/christophehurpeau/pob/commit/d598fa4dfc20556319f204ee43dbefaa5f96f026))

Version bump for dependency: root


## [17.2.0](https://github.com/christophehurpeau/pob/compare/pob@17.1.0...pob@17.2.0) (2023-12-27)


### Features

* improve experimental typescript compiler ([c46d8f2](https://github.com/christophehurpeau/pob/commit/c46d8f2ea003fd1721ba481cfb42bc35e22e7537))

Version bump for dependency: root


## [17.1.0](https://github.com/christophehurpeau/pob/compare/pob@17.0.0...pob@17.1.0) (2023-12-26)


### Bug Fixes

* delete config.supportedArchitectures if option disableYarnGitCache is true ([9905b3b](https://github.com/christophehurpeau/pob/commit/9905b3bef1feb10f6867d2f2625480aaee63b56f))
* fix tsconfig when presets is empty ([63ce876](https://github.com/christophehurpeau/pob/commit/63ce8762ac960d89cbdff9970dbc34670c0cd365))
* **pob:** correctly detects if build is required ([d3e13e6](https://github.com/christophehurpeau/pob/commit/d3e13e6d052ecaed070a93c3f45ca83622750643))

Version bump for dependency: root


## [17.0.0](https://github.com/christophehurpeau/pob/compare/pob@16.1.0...pob@17.0.0) (2023-12-25)


### ⚠ BREAKING CHANGES

* drop browser modern version

### Features

* drop browser modern version ([99ee1d3](https://github.com/christophehurpeau/pob/commit/99ee1d392fa035773a559c6a81515b1731f70e29))

Version bump for dependency: yarn-workspace-utils


## [16.1.0](https://github.com/christophehurpeau/pob/compare/pob@16.0.0...pob@16.1.0) (2023-12-25)


### Features

* **deps:** update dependency eslint to v8.56.0 ([#1883](https://github.com/christophehurpeau/pob/issues/1883)) ([8c81687](https://github.com/christophehurpeau/pob/commit/8c81687ffbc7bb3b0b3bcf277c0d2db853ff637c))
* update to yarn 4.0.2 ([57bb760](https://github.com/christophehurpeau/pob/commit/57bb7608ed2b18d3a7e125f12590d1df787df2db))


### Bug Fixes

* fix option e2eTesting false ([6411c73](https://github.com/christophehurpeau/pob/commit/6411c73e45c67ddc4bade92b19242c630fa5f972))
* **pob:** fix browser and jsx detection ([dfa0c81](https://github.com/christophehurpeau/pob/commit/dfa0c8133d36f0144d55c0f44f8a1d321468b26a))
* **pob:** use 20.x by default ([412eb85](https://github.com/christophehurpeau/pob/commit/412eb85c4670bc5744e34c5f831544a2b6bc7a90))

Version bump for dependency: yarn-workspace-utils


## [16.0.0](https://github.com/christophehurpeau/pob/compare/pob@15.4.1...pob@16.0.0) (2023-12-14)


### Bug Fixes

* **pob:** make sure packageManager is not defined for non-root package.json ([d6d716d](https://github.com/christophehurpeau/pob/commit/d6d716dfa9ce826fed2d589d60b304fc17fe20af))

Version bump for dependency: yarn-workspace-utils


## [15.4.1](https://github.com/christophehurpeau/pob/compare/pob@15.4.0...pob@15.4.1) (2023-12-14)


### Bug Fixes

* **deps:** update @pob/eslint-config to v51.2.2 ([#1881](https://github.com/christophehurpeau/pob/issues/1881)) ([49f8a1f](https://github.com/christophehurpeau/pob/commit/49f8a1f071387f2274ccfadc8b6304f874609d09))




## [15.4.0](https://github.com/christophehurpeau/pob/compare/pob@15.3.1...pob@15.4.0) (2023-12-14)


### Features

* update vscode settings for latest version ([062100a](https://github.com/christophehurpeau/pob/commit/062100afd89b9d72dcd14eb8582158c53953c3aa))


### Bug Fixes

* fix tsconfig jsx with presets ([0a3786b](https://github.com/christophehurpeau/pob/commit/0a3786be26174e68eb7b5ad43fd447672817f6d4))

Version bump for dependency: yarn-workspace-utils


## [15.3.1](https://github.com/christophehurpeau/pob/compare/pob@15.3.0...pob@15.3.1) (2023-12-10)

Note: no notable changes




## [15.3.0](https://github.com/christophehurpeau/pob/compare/pob@15.2.2...pob@15.3.0) (2023-12-10)

Note: no notable changes




## [15.2.2](https://github.com/christophehurpeau/pob/compare/pob@15.2.1...pob@15.2.2) (2023-12-10)


### Bug Fixes

* fix typescript devdep for pob eslint-config-monorepo ([d91a3b2](https://github.com/christophehurpeau/pob/commit/d91a3b22bbc41573eca496bd20efb3f5c276e181))




## [15.2.1](https://github.com/christophehurpeau/pob/compare/pob@15.2.0...pob@15.2.1) (2023-12-10)


### Bug Fixes

* add missing plugin-run ([15d3dac](https://github.com/christophehurpeau/pob/commit/15d3dac678cb3c0fa8021c14318257cd6792d5c2))




## [15.2.0](https://github.com/christophehurpeau/pob/compare/pob@15.1.0...pob@15.2.0) (2023-12-10)


### Features

* **deps:** update @pob/eslint-config ([#1878](https://github.com/christophehurpeau/pob/issues/1878)) ([f5c1f83](https://github.com/christophehurpeau/pob/commit/f5c1f835fcf98dc963213c7e4620ce02d325d8db))
* **deps:** update dependency eslint to v8.54.0 ([#1855](https://github.com/christophehurpeau/pob/issues/1855)) ([3baf9c6](https://github.com/christophehurpeau/pob/commit/3baf9c68b9b020f5d069021df8a501d97491250c))
* **deps:** update dependency eslint to v8.55.0 ([#1872](https://github.com/christophehurpeau/pob/issues/1872)) ([ebee64a](https://github.com/christophehurpeau/pob/commit/ebee64abd61d9e40bd7dd507cd97505861a2496a))
* **deps:** update dependency validate-npm-package-name to v5 ([#1844](https://github.com/christophehurpeau/pob/issues/1844)) ([6d66f31](https://github.com/christophehurpeau/pob/commit/6d66f317fb9ad82e6c41d190fb1c8dc35198ff3c))
* **deps:** update dependency yeoman-environment to v4.1.1 ([#1849](https://github.com/christophehurpeau/pob/issues/1849)) ([bf6b70e](https://github.com/christophehurpeau/pob/commit/bf6b70e2b8f345190c03469b5b11417a02a6acdd))
* experimental alternate ways to compile typescript without babel ([4391b03](https://github.com/christophehurpeau/pob/commit/4391b03c89d94ca00d2a54a4662d09a4b25c860d))
* make sure check-package-dependencies is up-to-date ([7493e27](https://github.com/christophehurpeau/pob/commit/7493e2709a0a1eae062e3223b3eb64d918db87af))
* support next ts plugin and latest next version ([095fcde](https://github.com/christophehurpeau/pob/commit/095fcde48d866ee146ac9550f04b8f3acea0e887))


### Bug Fixes

* add missing libc in supportedArchitectures ([514c66b](https://github.com/christophehurpeau/pob/commit/514c66bf11a36f503afb6df1a19198527328c6aa))
* **deps:** update dependency @yeoman/types to v1.1.2 ([#1847](https://github.com/christophehurpeau/pob/issues/1847)) ([7479fe6](https://github.com/christophehurpeau/pob/commit/7479fe6b0d8087dd7318c98918f63d95a4ce851d))
* **deps:** update dependency yeoman-environment to v4.1.2 ([#1850](https://github.com/christophehurpeau/pob/issues/1850)) ([02ed137](https://github.com/christophehurpeau/pob/commit/02ed13735fd697cfbbe1aee900396ec4b50d31f0))
* **deps:** update dependency yeoman-environment to v4.1.3 ([#1851](https://github.com/christophehurpeau/pob/issues/1851)) ([06f8cc2](https://github.com/christophehurpeau/pob/commit/06f8cc270be64899f55f99c3584a3b6519a99bbe))
* **deps:** update dependency yeoman-generator to v7.1.1 ([#1848](https://github.com/christophehurpeau/pob/issues/1848)) ([d176ea7](https://github.com/christophehurpeau/pob/commit/d176ea74f4ee6d885f7fd9c58664a7e2ef699932))
* **deps:** update yarn monorepo to v4.0.2 ([#1846](https://github.com/christophehurpeau/pob/issues/1846)) ([1a61fa5](https://github.com/christophehurpeau/pob/commit/1a61fa51058c3a320d3c9e603376b2e189271ddd))
* remove legacy lib inquirer-npm-name ([6aae255](https://github.com/christophehurpeau/pob/commit/6aae25583d5f88f61132144246f2031ccf001018))

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [15.1.0](https://github.com/christophehurpeau/pob/compare/pob@15.0.3...pob@15.1.0) (2023-11-11)


### Bug Fixes

* **deps:** update dependency @types/inquirer to v9.0.7 ([#1839](https://github.com/christophehurpeau/pob/issues/1839)) ([0f2bfb3](https://github.com/christophehurpeau/pob/commit/0f2bfb3b020287c49aa6a0ee37254a11ed3089cd))
* **deps:** update yeoman group ([#1810](https://github.com/christophehurpeau/pob/issues/1810)) ([cd69295](https://github.com/christophehurpeau/pob/commit/cd692950f15e4f64c8e392f282f6981c797773eb))
* **pob:** add missing async/await with composeWith ([4b679d5](https://github.com/christophehurpeau/pob/commit/4b679d521430af32fcd6bf8f0fe5dce53c1e68e6))

Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [15.0.3](https://github.com/christophehurpeau/pob/compare/pob@15.0.2...pob@15.0.3) (2023-11-05)


### Bug Fixes

* **pob:** ignore install plugin version for source package ([cf5312b](https://github.com/christophehurpeau/pob/commit/cf5312bbc94db00def686337c1e6e32822a584a7))
* srcDirectory for yarn plugin package ([97a0977](https://github.com/christophehurpeau/pob/commit/97a097721d6296d576bd78521b4313fcbbe28860))

Version bump for dependency: yarn-workspace-utils


## [15.0.2](https://github.com/christophehurpeau/pob/compare/pob@15.0.1...pob@15.0.2) (2023-11-05)

Note: no notable changes




## [15.0.1](https://github.com/christophehurpeau/pob/compare/pob@15.0.0...pob@15.0.1) (2023-11-05)


### Bug Fixes

* add missing fetch-tags option ([cc63655](https://github.com/christophehurpeau/pob/commit/cc636551513f03a2f418064e353b980f581c6faf))




## 15.0.0 (2023-11-05)


### ⚠ BREAKING CHANGES

* **lerna-light:** replace yarn lerna publish to yarn workpaces foreach --no-private npm publish --tolerate-republish

### Features

* add option omitVersionInFileName ([b599330](https://github.com/christophehurpeau/pob/commit/b599330cb8c077a9dd412066f6aa843b0e999f4e))
* add option to disable yarn cache ([761436f](https://github.com/christophehurpeau/pob/commit/761436fb7946c52a4d02b61b5c81ea122d64dc05))
* configure and use yarn 4 ([b272bd1](https://github.com/christophehurpeau/pob/commit/b272bd18df2291e30b5aa062af24547880b3bde0))
* **deps:** update @pob/eslint-config to v51.1.0 ([#1796](https://github.com/christophehurpeau/pob/issues/1796)) ([076afb2](https://github.com/christophehurpeau/pob/commit/076afb27c2225caa416d2160739dc408b6e0ca3a))
* **deps:** update dependency @yeoman/types to v1.1.1 ([#1811](https://github.com/christophehurpeau/pob/issues/1811)) ([e258f5e](https://github.com/christophehurpeau/pob/commit/e258f5e718d7a5b4723b90d2aa1c1017609489e0))
* **deps:** update dependency eslint to v8.47.0 ([#1732](https://github.com/christophehurpeau/pob/issues/1732)) ([333b820](https://github.com/christophehurpeau/pob/commit/333b820c07d500d6aba8f4af3e62125787ab8c22))
* **deps:** update dependency eslint to v8.48.0 ([#1753](https://github.com/christophehurpeau/pob/issues/1753)) ([24cf09f](https://github.com/christophehurpeau/pob/commit/24cf09fab37d5897e8e7f8e4b57da225bac2eca7))
* **deps:** update dependency eslint to v8.49.0 ([#1766](https://github.com/christophehurpeau/pob/issues/1766)) ([061b3df](https://github.com/christophehurpeau/pob/commit/061b3dfb1aeb30cae10776d9c21c675ddeec740e))
* **deps:** update dependency eslint to v8.50.0 ([#1778](https://github.com/christophehurpeau/pob/issues/1778)) ([9002346](https://github.com/christophehurpeau/pob/commit/9002346e6f50bf455a47e63141d2f4fdf8689f8e))
* **deps:** update dependency eslint to v8.51.0 ([#1802](https://github.com/christophehurpeau/pob/issues/1802)) ([a116098](https://github.com/christophehurpeau/pob/commit/a1160986eba0dd3be8f0b3ba2f08da2389156ba3))
* **deps:** update dependency eslint to v8.52.0 ([#1828](https://github.com/christophehurpeau/pob/issues/1828)) ([d331dda](https://github.com/christophehurpeau/pob/commit/d331ddaad56f5ed0e119c356842192964bf89641))
* **deps:** update dependency eslint to v8.53.0 ([#1836](https://github.com/christophehurpeau/pob/issues/1836)) ([71e2bcc](https://github.com/christophehurpeau/pob/commit/71e2bccf96bef05db3c4be3e415fd5d20db63a5c))
* **deps:** update yarn monorepo (major) ([#1830](https://github.com/christophehurpeau/pob/issues/1830)) ([d3bc3da](https://github.com/christophehurpeau/pob/commit/d3bc3dae88e724fbfb5666aa96a96d8d2bce1f34))
* improve jest config ([8243486](https://github.com/christophehurpeau/pob/commit/82434867b2ba54e1f6eb9faee0a56e38e218d4bf))
* improve monorepo detection ([c7e43ef](https://github.com/christophehurpeau/pob/commit/c7e43efd767e1cc7d786c22f47796fc5106be84b))
* **lerna-light:** remove publish command ([c838a68](https://github.com/christophehurpeau/pob/commit/c838a680fb03247b3254780e2850cfb4ae07e681))
* limit fetch-depth to 200 commits for faster release ([8685e91](https://github.com/christophehurpeau/pob/commit/8685e91fc79f12fc7ca38fee0fe1d82ce28ea861))
* **pob:** add name in publish job ([4a2bc0f](https://github.com/christophehurpeau/pob/commit/4a2bc0f44bd195425227bfe7e340b0a6169715f2))
* **pob:** add schema in renovate config ([56bfa78](https://github.com/christophehurpeau/pob/commit/56bfa7838cf862538ea765af5e69e06d9ba140cc))
* **pob:** ci plugin yarn version ([7ee583e](https://github.com/christophehurpeau/pob/commit/7ee583eba40a1a609c7c98e459f4e36b394d447e))
* **pob:** improve config for app node-library ([3812f31](https://github.com/christophehurpeau/pob/commit/3812f31bd9ed48467f7f31a2d7e29ce1daa04074))
* **pob:** split yarn workspaces and legacy lerna ; use yarn to build graph ([4f3f77a](https://github.com/christophehurpeau/pob/commit/4f3f77a60a4e755815a836f76d53624573edcff4))
* remove lerna by default ([8af4340](https://github.com/christophehurpeau/pob/commit/8af434081e42300f7b355dfa2ac9e98a44db3338))
* rename publish job to Release ([cc6b66b](https://github.com/christophehurpeau/pob/commit/cc6b66b05469720faa6cb0a05d0a29843dd676cb))
* support tamagui ([8a8e9d4](https://github.com/christophehurpeau/pob/commit/8a8e9d4b87ae5809120e42b04de10729c8a81d94))
* update actions/checkout ([f040a5d](https://github.com/christophehurpeau/pob/commit/f040a5d3a87d8e3f5b5ae890ec49db37e435d22b))
* update renovate config to use github repo ([0c21d38](https://github.com/christophehurpeau/pob/commit/0c21d38a4e70c8a97e22eddad1f41731fbb17e8c))
* update to latest lts ([f0f1ef2](https://github.com/christophehurpeau/pob/commit/f0f1ef26e74e39e6ac61bc916f2db672511e281c))
* use yarn plugin version in common release generator ([4d48101](https://github.com/christophehurpeau/pob/commit/4d48101292ca37e9ffe283453b3ef492f252ddcb))


### Bug Fixes

* add early return if token is missing ([afeff46](https://github.com/christophehurpeau/pob/commit/afeff4685a6031fbb1aeaecc4e8a551f1ea3938d))
* add missing options to disable yarn cache ([2138584](https://github.com/christophehurpeau/pob/commit/21385841d31755f44a5661a282d094dc994f7404))
* change tsBuildInfoFile ([3807a34](https://github.com/christophehurpeau/pob/commit/3807a34652fa4f3b6aa6f1e88d0ce323af5d8265))
* correctly identify if ci is used in monorepo generator for release generator ([f152998](https://github.com/christophehurpeau/pob/commit/f1529987dd026a91bd4fb337912ae8156b7ef451))
* correctly identify if version plugin should be removed ([e262c32](https://github.com/christophehurpeau/pob/commit/e262c323553721622fcb1c9b2abc50c5c299540d))
* **deps:** update @pob/eslint-config to v51.0.2 ([#1718](https://github.com/christophehurpeau/pob/issues/1718)) ([18a8330](https://github.com/christophehurpeau/pob/commit/18a8330c54729273d091cfbe49e387916fbde3ba))
* **deps:** update @pob/eslint-config to v51.1.2 ([#1825](https://github.com/christophehurpeau/pob/issues/1825)) ([cbbccb1](https://github.com/christophehurpeau/pob/commit/cbbccb1a784a0b56fbb3601ef1217a486094cc7a))
* **deps:** update dependency @types/inquirer to v9.0.4 ([#1806](https://github.com/christophehurpeau/pob/issues/1806)) ([c4df08f](https://github.com/christophehurpeau/pob/commit/c4df08fb1ba7d9ec35f19e01405d2535d4410454))
* **deps:** update dependency @types/inquirer to v9.0.5 ([#1821](https://github.com/christophehurpeau/pob/issues/1821)) ([6e6d1c0](https://github.com/christophehurpeau/pob/commit/6e6d1c0fea5e2e9fc059146ad5fb207dbfa5fe11))
* **deps:** update dependency @types/inquirer to v9.0.6 ([#1823](https://github.com/christophehurpeau/pob/issues/1823)) ([d7414f2](https://github.com/christophehurpeau/pob/commit/d7414f2407a5feb6e4727d228a414906b12902b2))
* **deps:** update dependency mem-fs-editor to v10.0.3 ([#1819](https://github.com/christophehurpeau/pob/issues/1819)) ([a7dfdfc](https://github.com/christophehurpeau/pob/commit/a7dfdfc962c73c7303f4fe89fe0fbc8c2f2a9639))
* **deps:** update dependency yeoman-environment to v4.0.0-beta.4 ([#1768](https://github.com/christophehurpeau/pob/issues/1768)) ([9798aef](https://github.com/christophehurpeau/pob/commit/9798aef1a5ccb2d7c752fd5f13253bf614ea1e5f))
* **deps:** update dependency yeoman-environment to v4.0.0-beta.5 ([#1785](https://github.com/christophehurpeau/pob/issues/1785)) ([deb0019](https://github.com/christophehurpeau/pob/commit/deb00197a177fdddb1037538969351ed8f2e1925))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.3 ([#1720](https://github.com/christophehurpeau/pob/issues/1720)) ([f397a89](https://github.com/christophehurpeau/pob/commit/f397a890efbe842d82721131f3812dfdc1ed22a3))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.4 ([#1737](https://github.com/christophehurpeau/pob/issues/1737)) ([ec4b155](https://github.com/christophehurpeau/pob/commit/ec4b155b948e4474fa740661c0fe496b56f44616))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.5 ([#1786](https://github.com/christophehurpeau/pob/issues/1786)) ([6ebbde9](https://github.com/christophehurpeau/pob/commit/6ebbde9db265b44e8807fd4a83526b49984e5d33))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.6 ([#1808](https://github.com/christophehurpeau/pob/issues/1808)) ([a044760](https://github.com/christophehurpeau/pob/commit/a044760f7ab299c009fdd41451620f0b8d79be08))
* **deps:** update yarn monorepo ([#1795](https://github.com/christophehurpeau/pob/issues/1795)) ([c893a31](https://github.com/christophehurpeau/pob/commit/c893a315a1e382e14c5270c4fdc3b3488ddefa30))
* enable isYarnVersionEnabled even without testing ([9a10396](https://github.com/christophehurpeau/pob/commit/9a10396c134ee16eddea164feb8ea25d05dde941))
* fix ignore paths for apps ([be6b9c1](https://github.com/christophehurpeau/pob/commit/be6b9c19792a973cce2b77525fecabb56192d53d))
* fix publish command for yarn 4 ([fab3b9f](https://github.com/christophehurpeau/pob/commit/fab3b9f46f5a46ab3b2c20fb2a9289cf868f52d5))
* fix yarn publish configuration ([997808f](https://github.com/christophehurpeau/pob/commit/997808fae5154309eacd39d6cc04ee37c1982262))
* fixes for publish workflow ([101ecdb](https://github.com/christophehurpeau/pob/commit/101ecdb32c60875f5b1bac9fa07cd2358485b42e))
* force update plugin if lifecycle script is missing ([1e29b9d](https://github.com/christophehurpeau/pob/commit/1e29b9d8a2eb4108299afba653f66004ed21e49b))
* intialize yarn before getting cached package.json ([ef595bc](https://github.com/christophehurpeau/pob/commit/ef595bc01296ee5b119ec93e64cd89e5e87cfcdc))
* only allow to configure bump-dependents-highest-as for independent monorepo ([e56d0eb](https://github.com/christophehurpeau/pob/commit/e56d0eb5ee0f090e35f6274d9d5f2184b53e545f))
* **pob-babel:** export root createRollupConfig ([3341835](https://github.com/christophehurpeau/pob/commit/3341835ef1ba334cc9b09e4fce69b4bf6961f8cd))
* **pob:** bring back npmignore ([3ac3841](https://github.com/christophehurpeau/pob/commit/3ac38415362e8a6ba3c23db41f404287a82356eb))
* **pob:** dont use yarn plugin for eslint-config as it is a monorepo with fixed version ([a93cb1f](https://github.com/christophehurpeau/pob/commit/a93cb1fbbed480280d83ffcd40d1ad2adbb17578))
* **pob:** export types for private package ([c0e78d1](https://github.com/christophehurpeau/pob/commit/c0e78d1d4c066d9c8e86c9d7aa8b7bfc613e15fc))
* **pob:** fix monorepo workspaces generator not called ([0baab7c](https://github.com/christophehurpeau/pob/commit/0baab7ccb430cc7f052b343b7d6989cb733a252c))
* **pob:** fix package generator not working in monorepo ([1c63705](https://github.com/christophehurpeau/pob/commit/1c63705cd809fde7813ef7ac5d2a85c92a53693f))
* **pob:** fix publish with yarn ([d683add](https://github.com/christophehurpeau/pob/commit/d683addfb20ba95751f84bdd94dfeda0380ddf13))
* **pob:** fix yarnrc dump options ([bf27b86](https://github.com/christophehurpeau/pob/commit/bf27b86ae1faccff12cbdefd26cdb05166b4b2f2))
* **pob:** fixes and enable yarn plugin version for eslint-configs ([396ffea](https://github.com/christophehurpeau/pob/commit/396ffea15749afe68be4de3d929d83327ff204ba))
* remove console.log ([5fb2c16](https://github.com/christophehurpeau/pob/commit/5fb2c1608cd5ddf7439d2eeb5bae65eb897361ad))
* run npm publish in parallel ([7f22704](https://github.com/christophehurpeau/pob/commit/7f22704e7f37c7f6d2907f620e21dcbf8b184fb4))

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [14.5.1](https://github.com/christophehurpeau/pob/compare/pob@14.5.0...pob@14.5.1) (2023-11-05)


### Bug Fixes

* force update plugin if lifecycle script is missing ([1e29b9d](https://github.com/christophehurpeau/pob/commit/1e29b9d8a2eb4108299afba653f66004ed21e49b))
* **pob:** fix yarnrc dump options ([bf27b86](https://github.com/christophehurpeau/pob/commit/bf27b86ae1faccff12cbdefd26cdb05166b4b2f2))




## [14.5.0](https://github.com/christophehurpeau/pob/compare/pob@14.4.2...pob@14.5.0) (2023-11-05)


### Features

* add option omitVersionInFileName ([b599330](https://github.com/christophehurpeau/pob/commit/b599330cb8c077a9dd412066f6aa843b0e999f4e))
* configure and use yarn 4 ([b272bd1](https://github.com/christophehurpeau/pob/commit/b272bd18df2291e30b5aa062af24547880b3bde0))
* **deps:** update dependency eslint to v8.52.0 ([#1828](https://github.com/christophehurpeau/pob/issues/1828)) ([d331dda](https://github.com/christophehurpeau/pob/commit/d331ddaad56f5ed0e119c356842192964bf89641))
* **deps:** update dependency eslint to v8.53.0 ([#1836](https://github.com/christophehurpeau/pob/issues/1836)) ([71e2bcc](https://github.com/christophehurpeau/pob/commit/71e2bccf96bef05db3c4be3e415fd5d20db63a5c))
* **deps:** update yarn monorepo (major) ([#1830](https://github.com/christophehurpeau/pob/issues/1830)) ([d3bc3da](https://github.com/christophehurpeau/pob/commit/d3bc3dae88e724fbfb5666aa96a96d8d2bce1f34))
* **pob:** add schema in renovate config ([56bfa78](https://github.com/christophehurpeau/pob/commit/56bfa7838cf862538ea765af5e69e06d9ba140cc))
* remove lerna by default ([8af4340](https://github.com/christophehurpeau/pob/commit/8af434081e42300f7b355dfa2ac9e98a44db3338))
* update renovate config to use github repo ([0c21d38](https://github.com/christophehurpeau/pob/commit/0c21d38a4e70c8a97e22eddad1f41731fbb17e8c))
* update to latest lts ([f0f1ef2](https://github.com/christophehurpeau/pob/commit/f0f1ef26e74e39e6ac61bc916f2db672511e281c))
* use yarn plugin version in common release generator ([4d48101](https://github.com/christophehurpeau/pob/commit/4d48101292ca37e9ffe283453b3ef492f252ddcb))


### Bug Fixes

* correctly identify if ci is used in monorepo generator for release generator ([f152998](https://github.com/christophehurpeau/pob/commit/f1529987dd026a91bd4fb337912ae8156b7ef451))
* correctly identify if version plugin should be removed ([e262c32](https://github.com/christophehurpeau/pob/commit/e262c323553721622fcb1c9b2abc50c5c299540d))
* **deps:** update @pob/eslint-config to v51.1.2 ([#1825](https://github.com/christophehurpeau/pob/issues/1825)) ([cbbccb1](https://github.com/christophehurpeau/pob/commit/cbbccb1a784a0b56fbb3601ef1217a486094cc7a))
* enable isYarnVersionEnabled even without testing ([9a10396](https://github.com/christophehurpeau/pob/commit/9a10396c134ee16eddea164feb8ea25d05dde941))
* fix publish command for yarn 4 ([fab3b9f](https://github.com/christophehurpeau/pob/commit/fab3b9f46f5a46ab3b2c20fb2a9289cf868f52d5))
* only allow to configure bump-dependents-highest-as for independent monorepo ([e56d0eb](https://github.com/christophehurpeau/pob/commit/e56d0eb5ee0f090e35f6274d9d5f2184b53e545f))
* remove console.log ([5fb2c16](https://github.com/christophehurpeau/pob/commit/5fb2c1608cd5ddf7439d2eeb5bae65eb897361ad))

Version bump for dependency: sort-eslint-config
Version bump for dependency: sort-object
Version bump for dependency: sort-pkg
Version bump for dependency: yarn-workspace-utils
Version bump for dependency: root


## [14.4.2](https://github.com/christophehurpeau/pob/compare/pob@14.4.1...pob@14.4.2) (2023-10-18)


### Bug Fixes

* **pob-babel:** export root createRollupConfig ([3341835](https://github.com/christophehurpeau/pob/commit/3341835ef1ba334cc9b09e4fce69b4bf6961f8cd))



## [14.4.1](https://github.com/christophehurpeau/pob/compare/pob@14.4.0...pob@14.4.1) (2023-10-18)

**Note:** Version bump only for package pob





## [14.4.0](https://github.com/christophehurpeau/pob/compare/pob@14.3.0...pob@14.4.0) (2023-10-18)


### Features

* **deps:** update @pob/eslint-config to v51.1.0 ([#1796](https://github.com/christophehurpeau/pob/issues/1796)) ([076afb2](https://github.com/christophehurpeau/pob/commit/076afb27c2225caa416d2160739dc408b6e0ca3a))
* **deps:** update dependency @yeoman/types to v1.1.1 ([#1811](https://github.com/christophehurpeau/pob/issues/1811)) ([e258f5e](https://github.com/christophehurpeau/pob/commit/e258f5e718d7a5b4723b90d2aa1c1017609489e0))
* **deps:** update dependency eslint to v8.51.0 ([#1802](https://github.com/christophehurpeau/pob/issues/1802)) ([a116098](https://github.com/christophehurpeau/pob/commit/a1160986eba0dd3be8f0b3ba2f08da2389156ba3))


### Bug Fixes

* change tsBuildInfoFile ([3807a34](https://github.com/christophehurpeau/pob/commit/3807a34652fa4f3b6aa6f1e88d0ce323af5d8265))
* **deps:** update dependency @types/inquirer to v9.0.4 ([#1806](https://github.com/christophehurpeau/pob/issues/1806)) ([c4df08f](https://github.com/christophehurpeau/pob/commit/c4df08fb1ba7d9ec35f19e01405d2535d4410454))
* **deps:** update dependency @types/inquirer to v9.0.5 ([#1821](https://github.com/christophehurpeau/pob/issues/1821)) ([6e6d1c0](https://github.com/christophehurpeau/pob/commit/6e6d1c0fea5e2e9fc059146ad5fb207dbfa5fe11))
* **deps:** update dependency @types/inquirer to v9.0.6 ([#1823](https://github.com/christophehurpeau/pob/issues/1823)) ([d7414f2](https://github.com/christophehurpeau/pob/commit/d7414f2407a5feb6e4727d228a414906b12902b2))
* **deps:** update dependency mem-fs-editor to v10.0.3 ([#1819](https://github.com/christophehurpeau/pob/issues/1819)) ([a7dfdfc](https://github.com/christophehurpeau/pob/commit/a7dfdfc962c73c7303f4fe89fe0fbc8c2f2a9639))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.6 ([#1808](https://github.com/christophehurpeau/pob/issues/1808)) ([a044760](https://github.com/christophehurpeau/pob/commit/a044760f7ab299c009fdd41451620f0b8d79be08))
* **deps:** update yarn monorepo ([#1795](https://github.com/christophehurpeau/pob/issues/1795)) ([c893a31](https://github.com/christophehurpeau/pob/commit/c893a315a1e382e14c5270c4fdc3b3488ddefa30))
* **pob:** bring back npmignore ([3ac3841](https://github.com/christophehurpeau/pob/commit/3ac38415362e8a6ba3c23db41f404287a82356eb))
* **pob:** fix monorepo workspaces generator not called ([0baab7c](https://github.com/christophehurpeau/pob/commit/0baab7ccb430cc7f052b343b7d6989cb733a252c))
* **pob:** fix package generator not working in monorepo ([1c63705](https://github.com/christophehurpeau/pob/commit/1c63705cd809fde7813ef7ac5d2a85c92a53693f))
* run npm publish in parallel ([7f22704](https://github.com/christophehurpeau/pob/commit/7f22704e7f37c7f6d2907f620e21dcbf8b184fb4))



## [14.3.0](https://github.com/christophehurpeau/pob/compare/pob@14.2.0...pob@14.3.0) (2023-10-02)


### Features

* rename publish job to Release ([cc6b66b](https://github.com/christophehurpeau/pob/commit/cc6b66b05469720faa6cb0a05d0a29843dd676cb))



## [14.2.0](https://github.com/christophehurpeau/pob/compare/pob@14.1.0...pob@14.2.0) (2023-09-30)


### Features

* improve monorepo detection ([c7e43ef](https://github.com/christophehurpeau/pob/commit/c7e43efd767e1cc7d786c22f47796fc5106be84b))
* **pob:** split yarn workspaces and legacy lerna ; use yarn to build graph ([4f3f77a](https://github.com/christophehurpeau/pob/commit/4f3f77a60a4e755815a836f76d53624573edcff4))


### Bug Fixes

* **deps:** update @pob/eslint-config to v51.0.2 ([#1718](https://github.com/christophehurpeau/pob/issues/1718)) ([18a8330](https://github.com/christophehurpeau/pob/commit/18a8330c54729273d091cfbe49e387916fbde3ba))
* **deps:** update dependency yeoman-environment to v4.0.0-beta.5 ([#1785](https://github.com/christophehurpeau/pob/issues/1785)) ([deb0019](https://github.com/christophehurpeau/pob/commit/deb00197a177fdddb1037538969351ed8f2e1925))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.5 ([#1786](https://github.com/christophehurpeau/pob/issues/1786)) ([6ebbde9](https://github.com/christophehurpeau/pob/commit/6ebbde9db265b44e8807fd4a83526b49984e5d33))



## [14.1.0](https://github.com/christophehurpeau/pob/compare/pob@14.0.1...pob@14.1.0) (2023-09-24)


### Features

* add option to disable yarn cache ([761436f](https://github.com/christophehurpeau/pob/commit/761436fb7946c52a4d02b61b5c81ea122d64dc05))
* **deps:** update dependency eslint to v8.50.0 ([#1778](https://github.com/christophehurpeau/pob/issues/1778)) ([9002346](https://github.com/christophehurpeau/pob/commit/9002346e6f50bf455a47e63141d2f4fdf8689f8e))
* update actions/checkout ([f040a5d](https://github.com/christophehurpeau/pob/commit/f040a5d3a87d8e3f5b5ae890ec49db37e435d22b))


### Bug Fixes

* add missing options to disable yarn cache ([2138584](https://github.com/christophehurpeau/pob/commit/21385841d31755f44a5661a282d094dc994f7404))



## [14.0.1](https://github.com/christophehurpeau/pob/compare/pob@14.0.0...pob@14.0.1) (2023-09-18)


### Bug Fixes

* fix yarn publish configuration ([997808f](https://github.com/christophehurpeau/pob/commit/997808fae5154309eacd39d6cc04ee37c1982262))



## [14.0.0](https://github.com/christophehurpeau/pob/compare/pob@13.5.0...pob@14.0.0) (2023-09-18)


### ⚠ BREAKING CHANGES

* **lerna-light:** replace yarn lerna publish to yarn workpaces foreach --no-private npm publish --tolerate-republish

### Features

* **lerna-light:** remove publish command ([c838a68](https://github.com/christophehurpeau/pob/commit/c838a680fb03247b3254780e2850cfb4ae07e681))



## [13.5.0](https://github.com/christophehurpeau/pob/compare/pob@13.4.0...pob@13.5.0) (2023-09-18)


### Features

* **deps:** update dependency eslint to v8.48.0 ([#1753](https://github.com/christophehurpeau/pob/issues/1753)) ([24cf09f](https://github.com/christophehurpeau/pob/commit/24cf09fab37d5897e8e7f8e4b57da225bac2eca7))
* **deps:** update dependency eslint to v8.49.0 ([#1766](https://github.com/christophehurpeau/pob/issues/1766)) ([061b3df](https://github.com/christophehurpeau/pob/commit/061b3dfb1aeb30cae10776d9c21c675ddeec740e))


### Bug Fixes

* **deps:** update dependency yeoman-environment to v4.0.0-beta.4 ([#1768](https://github.com/christophehurpeau/pob/issues/1768)) ([9798aef](https://github.com/christophehurpeau/pob/commit/9798aef1a5ccb2d7c752fd5f13253bf614ea1e5f))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.4 ([#1737](https://github.com/christophehurpeau/pob/issues/1737)) ([ec4b155](https://github.com/christophehurpeau/pob/commit/ec4b155b948e4474fa740661c0fe496b56f44616))



## [13.4.0](https://github.com/christophehurpeau/pob/compare/pob@13.3.0...pob@13.4.0) (2023-08-14)


### Features

* **deps:** update dependency eslint to v8.45.0 ([#1708](https://github.com/christophehurpeau/pob/issues/1708)) ([9113ab1](https://github.com/christophehurpeau/pob/commit/9113ab18fe809614382d9e2fbb8180892f31962e))
* **deps:** update dependency eslint to v8.46.0 ([#1717](https://github.com/christophehurpeau/pob/issues/1717)) ([e40f88b](https://github.com/christophehurpeau/pob/commit/e40f88b7db84e544e9a5992f654f79bfd0d1aaf8))
* **deps:** update dependency eslint to v8.47.0 ([#1732](https://github.com/christophehurpeau/pob/issues/1732)) ([333b820](https://github.com/christophehurpeau/pob/commit/333b820c07d500d6aba8f4af3e62125787ab8c22))
* improve jest config ([8243486](https://github.com/christophehurpeau/pob/commit/82434867b2ba54e1f6eb9faee0a56e38e218d4bf))
* **pob:** add name in publish job ([4a2bc0f](https://github.com/christophehurpeau/pob/commit/4a2bc0f44bd195425227bfe7e340b0a6169715f2))
* **pob:** ci plugin yarn version ([7ee583e](https://github.com/christophehurpeau/pob/commit/7ee583eba40a1a609c7c98e459f4e36b394d447e))
* **pob:** configure types in extraEntries ([10548e2](https://github.com/christophehurpeau/pob/commit/10548e2a55a51f1541412ce8149587c58391a9e7))
* **pob:** disable tsc cache for apps ([f7b3c46](https://github.com/christophehurpeau/pob/commit/f7b3c46640e68719cbf6c1c08d5b43393d6102f1))
* **pob:** improve config for app node-library ([3812f31](https://github.com/christophehurpeau/pob/commit/3812f31bd9ed48467f7f31a2d7e29ce1daa04074))
* **pob:** support esbuild ([a0ece75](https://github.com/christophehurpeau/pob/commit/a0ece756603ca84bcdf2f0c45dde3123ca9b90f7))
* support tamagui ([8a8e9d4](https://github.com/christophehurpeau/pob/commit/8a8e9d4b87ae5809120e42b04de10729c8a81d94))


### Bug Fixes

* add early return if token is missing ([afeff46](https://github.com/christophehurpeau/pob/commit/afeff4685a6031fbb1aeaecc4e8a551f1ea3938d))
* configure types in exports for non babel libraries ([e1ed4cf](https://github.com/christophehurpeau/pob/commit/e1ed4cf8634daa5ecb69f64baf97af8bec8a7311))
* **deps:** update dependency semver to v7.5.4 ([#1703](https://github.com/christophehurpeau/pob/issues/1703)) ([0656af8](https://github.com/christophehurpeau/pob/commit/0656af8a33c72353bc94596478620cec1fff373d))
* **deps:** update dependency yeoman-generator to v6.0.0-rc.3 ([#1720](https://github.com/christophehurpeau/pob/issues/1720)) ([f397a89](https://github.com/christophehurpeau/pob/commit/f397a890efbe842d82721131f3812dfdc1ed22a3))
* fix ignore paths for apps ([be6b9c1](https://github.com/christophehurpeau/pob/commit/be6b9c19792a973cce2b77525fecabb56192d53d))
* fixes for publish workflow ([101ecdb](https://github.com/christophehurpeau/pob/commit/101ecdb32c60875f5b1bac9fa07cd2358485b42e))
* intialize yarn before getting cached package.json ([ef595bc](https://github.com/christophehurpeau/pob/commit/ef595bc01296ee5b119ec93e64cd89e5e87cfcdc))
* keep @babel/preset-react for rollup plugins ([f44881e](https://github.com/christophehurpeau/pob/commit/f44881e676afc4a23d7df19e798d293c7a476e98))
* **pob:** dont use yarn plugin for eslint-config as it is a monorepo with fixed version ([a93cb1f](https://github.com/christophehurpeau/pob/commit/a93cb1fbbed480280d83ffcd40d1ad2adbb17578))
* **pob:** export types for private package ([c0e78d1](https://github.com/christophehurpeau/pob/commit/c0e78d1d4c066d9c8e86c9d7aa8b7bfc613e15fc))
* **pob:** fix alp-dev check in dependencies ([4ebc6bb](https://github.com/christophehurpeau/pob/commit/4ebc6bb3eed9aaee8273e02022957824284d39c7))
* **pob:** fix publish with yarn ([d683add](https://github.com/christophehurpeau/pob/commit/d683addfb20ba95751f84bdd94dfeda0380ddf13))
* **pob:** fixes and enable yarn plugin version for eslint-configs ([396ffea](https://github.com/christophehurpeau/pob/commit/396ffea15749afe68be4de3d929d83327ff204ba))
* **pob:** keep incremental true even when cacheEnabled is false ([3e95d46](https://github.com/christophehurpeau/pob/commit/3e95d4664f90b087dcd42fbabea799e67a0d771d))
* **pob:** node 20 is not yet lts ([0cd5460](https://github.com/christophehurpeau/pob/commit/0cd54609acb348bc88edd985466bbf5b7b13cfce))
* **pob:** only enable incremental if cache is enabled ([f7c9d2a](https://github.com/christophehurpeau/pob/commit/f7c9d2af5dbc67a61261184410678546f26881e8))
* **pob:** remove noEmitOnError when noEmit is enabled ([7d9dfa2](https://github.com/christophehurpeau/pob/commit/7d9dfa2d6666577af4e93f96943ebfdb355fe2a5))



## [13.3.0](https://github.com/christophehurpeau/pob/compare/pob@13.2.3...pob@13.3.0) (2023-07-05)


### Features

* **deps:** update dependency eslint to v8.44.0 ([#1694](https://github.com/christophehurpeau/pob/issues/1694)) ([1b75923](https://github.com/christophehurpeau/pob/commit/1b75923242c12b624c7c74585d3484c191c913ec))
* **pob:** add config for yarn-plugin app ([c18d783](https://github.com/christophehurpeau/pob/commit/c18d783621291bd22ea367bf6ca77b7cd84ec661))



## [13.2.3](https://github.com/christophehurpeau/pob/compare/pob@13.2.2...pob@13.2.3) (2023-06-30)


### Bug Fixes

* **pob:** typo types ([b6ea037](https://github.com/christophehurpeau/pob/commit/b6ea03718be51aa32d76fbe281db3a040412e799))



## [13.2.2](https://github.com/christophehurpeau/pob/compare/pob@13.2.1...pob@13.2.2) (2023-06-30)


### Bug Fixes

* fix template for tsdoc monorepo ([a48e98d](https://github.com/christophehurpeau/pob/commit/a48e98d2fd309a1b8415f0a1ba41c927ce5f5a10))



## [13.2.1](https://github.com/christophehurpeau/pob/compare/pob@13.2.0...pob@13.2.1) (2023-06-30)


### Bug Fixes

* update template with node: prefix ([00514a7](https://github.com/christophehurpeau/pob/commit/00514a7b30c213b70bad5b77ef9145fcad85b09e))



## [13.2.0](https://github.com/christophehurpeau/pob/compare/pob@13.1.0...pob@13.2.0) (2023-06-30)


### Features

* **deps:** update @pob/eslint-config to v51 (major) ([#1686](https://github.com/christophehurpeau/pob/issues/1686)) ([108057c](https://github.com/christophehurpeau/pob/commit/108057c620330ca0c86ffe4af49a25cddb571acf))
* **deps:** update dependency eslint to v8.43.0 ([#1667](https://github.com/christophehurpeau/pob/issues/1667)) ([3b134d6](https://github.com/christophehurpeau/pob/commit/3b134d6a26ac43e55c05688eddc94dd32ba8feaf))
* **deps:** update yeoman-generator ([#1609](https://github.com/christophehurpeau/pob/issues/1609)) ([18aedb1](https://github.com/christophehurpeau/pob/commit/18aedb1c3185b8410952fc382570df06d686bc80))


### Bug Fixes

* allow @babel/preset-env for rollup plugins ([272766e](https://github.com/christophehurpeau/pob/commit/272766e0d2083e6dc638bc630cd5e73e88a47095))
* requires first node 18 lts version, 18.12 ([70c105a](https://github.com/christophehurpeau/pob/commit/70c105a72a328498dd20804ade6f1622b4430835))



## [13.1.0](https://github.com/christophehurpeau/pob/compare/pob@13.0.2...pob@13.1.0) (2023-06-27)


### Features

* **pob:** fix check-package-dependencies template ([6a2f6ed](https://github.com/christophehurpeau/pob/commit/6a2f6ed50f5d04811d59a4b90f25cba0f6b72505))
* **pob:** improve github repo config ([bfe8c29](https://github.com/christophehurpeau/pob/commit/bfe8c2992987a501f2bfe44bae26f9049002427a))


### Bug Fixes

* update to first node 18 lts version ([139fe7d](https://github.com/christophehurpeau/pob/commit/139fe7d1ac70aaae2144f1263a1a3c6c22dd26ab))



## [13.0.2](https://github.com/christophehurpeau/pob/compare/pob@13.0.1...pob@13.0.2) (2023-06-26)


### Bug Fixes

* fix yarn call in ci lerna publish ([55d5dd2](https://github.com/christophehurpeau/pob/commit/55d5dd29bcf9d96d732d60f08e1ea1d780acd946))



## [13.0.1](https://github.com/christophehurpeau/pob/compare/pob@13.0.0...pob@13.0.1) (2023-06-26)


### Bug Fixes

* **pob:** fix json formatter for lerna.json ([11f2df0](https://github.com/christophehurpeau/pob/commit/11f2df062abdc4336e7bed588573ba6edd22034c))



## [13.0.0](https://github.com/christophehurpeau/pob/compare/pob@12.0.0...pob@13.0.0) (2023-06-26)


### ⚠ BREAKING CHANGES

* requires node 18

### Features

* **deps:** update dependency eslint to v8.39.0 ([#1617](https://github.com/christophehurpeau/pob/issues/1617)) ([b42979d](https://github.com/christophehurpeau/pob/commit/b42979d8586e55afee60b1280059916293879711))
* **deps:** update dependency eslint to v8.40.0 ([#1627](https://github.com/christophehurpeau/pob/issues/1627)) ([6d5dfe6](https://github.com/christophehurpeau/pob/commit/6d5dfe6a3576c53b9da773605e35729dcd8e5610))
* **deps:** update dependency eslint to v8.41.0 ([#1646](https://github.com/christophehurpeau/pob/issues/1646)) ([11c8395](https://github.com/christophehurpeau/pob/commit/11c8395a08bd281c8960b6ba62999f67b21334aa))
* **deps:** update dependency yeoman-environment to v3.16.1 ([#1630](https://github.com/christophehurpeau/pob/issues/1630)) ([5ca9ad5](https://github.com/christophehurpeau/pob/commit/5ca9ad515ead63c31c10dccac40c5942974f5760))
* **deps:** update dependency yeoman-environment to v3.17.0 ([#1638](https://github.com/christophehurpeau/pob/issues/1638)) ([3d1a154](https://github.com/christophehurpeau/pob/commit/3d1a1546d088b4020873eca0ae566ae3ac41a45d))
* **deps:** update dependency yeoman-environment to v3.18.1 ([#1643](https://github.com/christophehurpeau/pob/issues/1643)) ([e1144ed](https://github.com/christophehurpeau/pob/commit/e1144ed11f476729f90634b7e6c7530af1f959f4))
* **deps:** update dependency yeoman-environment to v3.19.0 ([#1656](https://github.com/christophehurpeau/pob/issues/1656)) ([82b613f](https://github.com/christophehurpeau/pob/commit/82b613f2ada3ecef8c47b247d32b677a88b596e9))
* remove legacy code-workspace ([c5bcdc7](https://github.com/christophehurpeau/pob/commit/c5bcdc7735dfda0b369a3045ecc618f8ea11794d))
* requires node 18 ([bd35158](https://github.com/christophehurpeau/pob/commit/bd351582c2c3977d8d22c15b831e277acc97a00e))
* update ci to node 18 ([1e4cf82](https://github.com/christophehurpeau/pob/commit/1e4cf828521d24c7142544de3dc3b1dbd62dc9a8))


### Bug Fixes

* **deps:** update @pob/eslint-config to v50.0.5 ([#1629](https://github.com/christophehurpeau/pob/issues/1629)) ([c7065bc](https://github.com/christophehurpeau/pob/commit/c7065bc1757c12fadb848ddd8333c0684b8880e4))
* **deps:** update dependency prettier to v2.8.8 ([#1619](https://github.com/christophehurpeau/pob/issues/1619)) ([40f1313](https://github.com/christophehurpeau/pob/commit/40f13138243c0b53c52293314111458e6c8d2d6a))
* **deps:** update dependency semver to v7.5.1 ([#1636](https://github.com/christophehurpeau/pob/issues/1636)) ([9556202](https://github.com/christophehurpeau/pob/commit/95562027a2cdb674b7081c614235e4a07bbc1a22))
* **deps:** update dependency semver to v7.5.2 ([#1680](https://github.com/christophehurpeau/pob/issues/1680)) ([312c2b2](https://github.com/christophehurpeau/pob/commit/312c2b2c2e2149dbd6a99203fdbe579ffddff98e))
* **deps:** update dependency semver to v7.5.3 ([#1682](https://github.com/christophehurpeau/pob/issues/1682)) ([8e8b2ef](https://github.com/christophehurpeau/pob/commit/8e8b2efa7ad39077299c5bcdb2c55941038e989a))
* **deps:** update dependency yeoman-environment to v3.16.2 ([#1632](https://github.com/christophehurpeau/pob/issues/1632)) ([feb4f3a](https://github.com/christophehurpeau/pob/commit/feb4f3a1a819a67444261d1731d39e1fcb62b77d))
* **deps:** update dependency yeoman-environment to v3.18.2 ([#1644](https://github.com/christophehurpeau/pob/issues/1644)) ([a64dede](https://github.com/christophehurpeau/pob/commit/a64dede35c0b698409644061539bd6f40a0f3c09))
* **deps:** update dependency yeoman-environment to v3.18.4 ([#1649](https://github.com/christophehurpeau/pob/issues/1649)) ([51059b6](https://github.com/christophehurpeau/pob/commit/51059b64357b32f32f0dc85735111dff3f980fd4))
* **deps:** update dependency yeoman-environment to v3.19.1 ([#1658](https://github.com/christophehurpeau/pob/issues/1658)) ([0d9ccf7](https://github.com/christophehurpeau/pob/commit/0d9ccf777d0b1216ea9db2bb27c3fec19f0317e2))
* **deps:** update dependency yeoman-environment to v3.19.2 ([#1659](https://github.com/christophehurpeau/pob/issues/1659)) ([94d5b8b](https://github.com/christophehurpeau/pob/commit/94d5b8be10fd16e07cb7fd56d28393276814a92e))
* **deps:** update dependency yeoman-environment to v3.19.3 ([#1660](https://github.com/christophehurpeau/pob/issues/1660)) ([9e0452e](https://github.com/christophehurpeau/pob/commit/9e0452e04fc6eab054d949b7954b02eb39c33e8f))
* **deps:** update yeoman group ([#1645](https://github.com/christophehurpeau/pob/issues/1645)) ([1686097](https://github.com/christophehurpeau/pob/commit/1686097cfb644bbb5ae78a647b1cd9cc07e1f440))
* dont enable gh-pages with node testing runner ([f1d0fe5](https://github.com/christophehurpeau/pob/commit/f1d0fe512bf4f1d014d2fa7959bb1fbadac48025))
* fix tsconfig paths ([5aaa499](https://github.com/christophehurpeau/pob/commit/5aaa499fc5fb3a69e33705e1a72e49dbb69739db))
* sort supportedArchitectures in yarn.yml alpha ([045c7a6](https://github.com/christophehurpeau/pob/commit/045c7a6d9e3697f68debe68a47300bbf239df58e))
* update github ci required ([fd5afbf](https://github.com/christophehurpeau/pob/commit/fd5afbf935095fb0613f85496d1d2eb2e81ed8ea))



## [12.0.0](https://github.com/christophehurpeau/pob/compare/pob@11.9.0...pob@12.0.0) (2023-04-18)


### ⚠ BREAKING CHANGES

* require node 18 for pob and monorepo

### Features

* **deps:** update dependency eslint to v8.38.0 ([#1596](https://github.com/christophehurpeau/pob/issues/1596)) ([6e0c03b](https://github.com/christophehurpeau/pob/commit/6e0c03b39fe040e9af465fa1e29ec757af3a9311))
* **deps:** update dependency semver to v7.4.0 ([#1599](https://github.com/christophehurpeau/pob/issues/1599)) ([d71ada7](https://github.com/christophehurpeau/pob/commit/d71ada7ca259ccf83b3226221fb6288e5cf42fcc))
* **deps:** update dependency semver to v7.5.0 ([#1608](https://github.com/christophehurpeau/pob/issues/1608)) ([1dda98b](https://github.com/christophehurpeau/pob/commit/1dda98b556f670f1316fea18b31a9ce806dd114e))
* **pob:** add node runner as testing option ([c96f6d8](https://github.com/christophehurpeau/pob/commit/c96f6d888a3cc62a5cba50f069e1c51124acb0d9))
* require node 18 for pob and monorepo ([5953695](https://github.com/christophehurpeau/pob/commit/5953695fc2a7a440bfaebc8abce8533b05a68f65))


### Bug Fixes

* fix rootIgnorePatterns for monorepo ([6731118](https://github.com/christophehurpeau/pob/commit/673111827a0c378febae87f7fefa9917cd8354c3))



## [11.9.0](https://github.com/christophehurpeau/pob/compare/pob@11.8.1...pob@11.9.0) (2023-04-03)


### Features

* add expo app ([5b48a8e](https://github.com/christophehurpeau/pob/commit/5b48a8e03b14a414d2e758dbe348be67afc15710))
* **deps:** update dependency eslint to v8.37.0 ([#1589](https://github.com/christophehurpeau/pob/issues/1589)) ([e9be11e](https://github.com/christophehurpeau/pob/commit/e9be11eefc8f15e591327f7bf12397f30a4f6a4e))
* **pob:** add supportedArchitectures in .yarnrc.yml ([21c48f5](https://github.com/christophehurpeau/pob/commit/21c48f50ae3867d9ce69e190b1f6a4437a05970a))
* update tsconfig moduleResolution to bundler with ts 5 ([9f08112](https://github.com/christophehurpeau/pob/commit/9f08112a50c68fc38d119a5ac44cae94f264227f))


### Bug Fixes

* **deps:** update @pob/eslint-config to v50.0.4 ([#1576](https://github.com/christophehurpeau/pob/issues/1576)) ([570f4fb](https://github.com/christophehurpeau/pob/commit/570f4fb25410db55d11b29453eecef23950d19ef))
* **deps:** update dependency prettier to v2.8.5 ([#1578](https://github.com/christophehurpeau/pob/issues/1578)) ([07d8197](https://github.com/christophehurpeau/pob/commit/07d81974a850e43792811622845182d8b36ec4ce))
* **deps:** update dependency prettier to v2.8.6 ([#1580](https://github.com/christophehurpeau/pob/issues/1580)) ([d351ea0](https://github.com/christophehurpeau/pob/commit/d351ea01238a4899eb69cb4c54274ace45249aed))
* **deps:** update dependency prettier to v2.8.7 ([#1585](https://github.com/christophehurpeau/pob/issues/1585)) ([742de64](https://github.com/christophehurpeau/pob/commit/742de64a8ccaeb94cea5f2edf9c6003158844934))
* disable baseUrl for expo for now ([fbbe531](https://github.com/christophehurpeau/pob/commit/fbbe531ee6d2d51c4f4cf43a4142122e02dca7ff))
* prevent removing eslint-config dev deps ([dec1360](https://github.com/christophehurpeau/pob/commit/dec1360e4814a216b0db50e1bcbe7dbd4c677c26))



## [11.8.1](https://github.com/christophehurpeau/pob/compare/pob@11.8.0...pob@11.8.1) (2023-03-19)


### Bug Fixes

* configure target in preset to make sure it is applied ([ad4071d](https://github.com/christophehurpeau/pob/commit/ad4071da757291f6eaa63ade4cfc7ea783eeff57))



## [11.8.0](https://github.com/christophehurpeau/pob/compare/pob@11.7.0...pob@11.8.0) (2023-03-19)


### Features

* add command to help migrate to monorepo ([5274068](https://github.com/christophehurpeau/pob/commit/52740680f63a0949a622831f38268d6d10007a07))
* drop webpack 4 legacy aliases ([e714540](https://github.com/christophehurpeau/pob/commit/e7145401e52dfe3cc6eff40f2f220b4b81bce561))
* **pob:** app add "node-library" ([bef77f5](https://github.com/christophehurpeau/pob/commit/bef77f5caee0b89aee5540c82146fea962acf6ff))


### Bug Fixes

* fix "pob add" use monorepoArg ([92d4ca5](https://github.com/christophehurpeau/pob/commit/92d4ca5faf27fc1c054fd6c28cb5b8e8256d9f87))
* fix vscode config jestCommandLine ([434d7ad](https://github.com/christophehurpeau/pob/commit/434d7adfb4e73ba3021d516a149bcd1fb287a479))



## [11.7.0](https://github.com/christophehurpeau/pob/compare/pob@11.6.0...pob@11.7.0) (2023-03-13)


### Features

* configure conventional-changelog-conventionalcommits for lerna ([77e7a22](https://github.com/christophehurpeau/pob/commit/77e7a223646b067ee554cdec42c1d9a309faced9))
* **deps:** update dependency eslint to v8.34.0 ([#1536](https://github.com/christophehurpeau/pob/issues/1536)) ([98769e9](https://github.com/christophehurpeau/pob/commit/98769e96ae30b00495b9fb3dd1310591daec84ae))
* **deps:** update dependency eslint to v8.35.0 ([#1552](https://github.com/christophehurpeau/pob/issues/1552)) ([c621a8b](https://github.com/christophehurpeau/pob/commit/c621a8b396978845ddef2cb058abb1eababde5b1))
* **deps:** update dependency eslint to v8.36.0 ([#1562](https://github.com/christophehurpeau/pob/issues/1562)) ([1bf4bee](https://github.com/christophehurpeau/pob/commit/1bf4beee1d330002052399a625c10f971c4f3b16))
* **deps:** update dependency mem-fs to v2.3.0 ([#1542](https://github.com/christophehurpeau/pob/issues/1542)) ([7b549fa](https://github.com/christophehurpeau/pob/commit/7b549fa07ac95bfe1c7d65a5768226d6b7f34e03))
* **deps:** update dependency mem-fs-editor to v9.7.0 ([#1554](https://github.com/christophehurpeau/pob/issues/1554)) ([afc1687](https://github.com/christophehurpeau/pob/commit/afc16876a6ffc8fbc10600a345e2f255e5486085))
* **deps:** update dependency yeoman-environment to v3.14.0 ([#1533](https://github.com/christophehurpeau/pob/issues/1533)) ([8426153](https://github.com/christophehurpeau/pob/commit/842615332b19b49d9a16560b4d018a2b01acb5a6))
* **deps:** update dependency yeoman-environment to v3.15.0 ([#1543](https://github.com/christophehurpeau/pob/issues/1543)) ([f2a186c](https://github.com/christophehurpeau/pob/commit/f2a186c40d090dac4a1c99b724d473131d68a835))
* **deps:** update dependency yeoman-generator to v5.8.0 ([#1541](https://github.com/christophehurpeau/pob/issues/1541)) ([664efed](https://github.com/christophehurpeau/pob/commit/664efed2802036b48c50bcd15e92c8ffc429cec3))
* **pob:** split ci for medium-sized monorepo ([bb0bdde](https://github.com/christophehurpeau/pob/commit/bb0bdde501c3da052653b5937b44a1c2a1fda3f0))
* support .d.ts in extraEntries ([ff348f1](https://github.com/christophehurpeau/pob/commit/ff348f1317947fb66ecb7162e20b4f45d4d79b2e))


### Bug Fixes

* **deps:** update dependency minimist to v1.2.8 ([#1532](https://github.com/christophehurpeau/pob/issues/1532)) ([e0eddbe](https://github.com/christophehurpeau/pob/commit/e0eddbe2f0466242278fa3ab208998852ce47115))
* **deps:** update dependency node-fetch to v3.3.1 ([#1563](https://github.com/christophehurpeau/pob/issues/1563)) ([a86cf2e](https://github.com/christophehurpeau/pob/commit/a86cf2eaf232542910cc477f76cb78250cbaab8e))
* **deps:** update dependency prettier to v2.8.4 ([#1531](https://github.com/christophehurpeau/pob/issues/1531)) ([a25a94d](https://github.com/christophehurpeau/pob/commit/a25a94d7b144626493275dcc465d6dc2076469b5))
* **deps:** update dependency yeoman-environment to v3.14.1 ([#1535](https://github.com/christophehurpeau/pob/issues/1535)) ([f317e72](https://github.com/christophehurpeau/pob/commit/f317e7267e99c02314de5e9ea1a129dc6d0d6692))
* **deps:** update dependency yeoman-environment to v3.15.1 ([#1544](https://github.com/christophehurpeau/pob/issues/1544)) ([adb372c](https://github.com/christophehurpeau/pob/commit/adb372c72556a73543adc03258b5f4b2c312902f))
* **deps:** update dependency yeoman-generator to v5.7.1 ([#1538](https://github.com/christophehurpeau/pob/issues/1538)) ([a69b624](https://github.com/christophehurpeau/pob/commit/a69b62484ff3a1569b6642d8a3302d28e7f9c833))
* pass onlyLatestLTS option to testing generator ([c705998](https://github.com/christophehurpeau/pob/commit/c7059984913fa3b0b82b7b7813bc08c7ef525640))
* **pob:** dont delete prettier for pob monorepo ([7c0cbf7](https://github.com/christophehurpeau/pob/commit/7c0cbf753cbd53266d54fe78533d65753bfc1ebd))
* **pob:** fix baseUrl for libraries ([dfa705f](https://github.com/christophehurpeau/pob/commit/dfa705fd49d0bdc650719ec22ff25567d0a8a1d6))



# [11.6.0](https://github.com/christophehurpeau/pob/compare/pob@11.5.0...pob@11.6.0) (2023-01-31)


### Bug Fixes

* **deps:** update dependency prettier to v2.8.2 ([#1501](https://github.com/christophehurpeau/pob/issues/1501)) ([2333652](https://github.com/christophehurpeau/pob/commit/2333652411e30def97d3ca6064af7e1fc880c5df))
* **deps:** update dependency prettier to v2.8.3 ([#1507](https://github.com/christophehurpeau/pob/issues/1507)) ([862c85a](https://github.com/christophehurpeau/pob/commit/862c85a4127ab6c2de8ad1c410f2f9003f011ef2))
* **pob:** monorepo eslint max_old_space_size for more than 15 packages ([413eda5](https://github.com/christophehurpeau/pob/commit/413eda53dbf574cab80946bbfb69abf271a549d6))
* **pob:** node app remove ts baseUrl ([b07f2d9](https://github.com/christophehurpeau/pob/commit/b07f2d9f7679683e0903fe0e4826c7a26af7bdb7))


### Features

* **deps:** update dependency eslint to v8.31.0 ([#1497](https://github.com/christophehurpeau/pob/issues/1497)) ([99c2edd](https://github.com/christophehurpeau/pob/commit/99c2edd1da7247c150344b15371ab3518fd432fc))
* **deps:** update dependency eslint to v8.32.0 ([#1508](https://github.com/christophehurpeau/pob/issues/1508)) ([4549d2f](https://github.com/christophehurpeau/pob/commit/4549d2fd93092e80d2719d11ced34b3d418d77e3))
* **deps:** update dependency eslint to v8.33.0 ([#1518](https://github.com/christophehurpeau/pob/issues/1518)) ([c8cba58](https://github.com/christophehurpeau/pob/commit/c8cba58bd99201cf368fd1c1d4fc2c6cee12fd06))
* **deps:** update dependency mem-fs-editor to v9.6.0 ([#1510](https://github.com/christophehurpeau/pob/issues/1510)) ([94a18cb](https://github.com/christophehurpeau/pob/commit/94a18cb51f2f3170d974aaf79b78fc74ab84e881))





# [11.5.0](https://github.com/christophehurpeau/pob/compare/pob@11.4.3...pob@11.5.0) (2022-12-30)


### Bug Fixes

* add fixes for windows ([930c09e](https://github.com/christophehurpeau/pob/commit/930c09ead7e8757a1a37e7ed92c251917c3d1571))
* **deps:** update dependency prettier to v2.8.1 ([#1476](https://github.com/christophehurpeau/pob/issues/1476)) ([d9b8ef2](https://github.com/christophehurpeau/pob/commit/d9b8ef2e75c5c9a5e1d0a573a6c2fa81857f3f8e))
* downgrade lerna and make sure nx is not installed ([45523f1](https://github.com/christophehurpeau/pob/commit/45523f167467bcab9d9435d9089eccc46ae5947d))
* fixes in jest configs for windows ([b66306f](https://github.com/christophehurpeau/pob/commit/b66306f3e9cdd64b7ed8503ddab6da3947014a3f))
* remove jest.nodeEnv as yarn test is used by default ([b96d6d6](https://github.com/christophehurpeau/pob/commit/b96d6d6b7fa090b838242728e7d5277ef87b17bd))
* update json5 ([808e9a5](https://github.com/christophehurpeau/pob/commit/808e9a5f7be5b7460945b9748fd950ed3ddc1e9a))


### Features

* **deps:** update @pob/eslint-config to v50 (major) ([#1459](https://github.com/christophehurpeau/pob/issues/1459)) ([8180c9b](https://github.com/christophehurpeau/pob/commit/8180c9bbfc09a9101862d2568808d2ea1ad7e72f))
* **deps:** update dependency eslint to v8.29.0 ([#1472](https://github.com/christophehurpeau/pob/issues/1472)) ([a77364c](https://github.com/christophehurpeau/pob/commit/a77364cd6805b945b2964e1bd1071f390c2408e7))
* **deps:** update dependency eslint to v8.30.0 ([#1484](https://github.com/christophehurpeau/pob/issues/1484)) ([4e7a2b0](https://github.com/christophehurpeau/pob/commit/4e7a2b0e5adb299c409367490f353d000c475d75))
* **deps:** update dependency prettier to v2.8.0 ([#1461](https://github.com/christophehurpeau/pob/issues/1461)) ([2ca692d](https://github.com/christophehurpeau/pob/commit/2ca692d78f53a99a3ef43af1a01df626e5bb5d70))
* **deps:** update dependency yeoman-environment to v3.13.0 ([#1469](https://github.com/christophehurpeau/pob/issues/1469)) ([371b679](https://github.com/christophehurpeau/pob/commit/371b679f6c099497316ca51f00452596216b32a5))





## [11.4.3](https://github.com/christophehurpeau/pob/compare/pob@11.4.2...pob@11.4.3) (2022-11-19)


### Bug Fixes

* fix config babel with pob-babel preset esm ([ffb94f0](https://github.com/christophehurpeau/pob/commit/ffb94f09a7014edbb82106db66fff4379d17d2d9))





## [11.4.2](https://github.com/christophehurpeau/pob/compare/pob@11.4.1...pob@11.4.2) (2022-11-19)


### Bug Fixes

* tsc and non composite ([bdfb6a3](https://github.com/christophehurpeau/pob/commit/bdfb6a373cdcab7f0e0f981c0743debab82e31fd))





## [11.4.1](https://github.com/christophehurpeau/pob/compare/pob@11.4.0...pob@11.4.1) (2022-11-18)


### Bug Fixes

* **pob:** fix clean:build script ([263cc50](https://github.com/christophehurpeau/pob/commit/263cc50f3695e1e20cf73d90a87cef7a087600cc))





# [11.4.0](https://github.com/christophehurpeau/pob/compare/pob@11.3.0...pob@11.4.0) (2022-11-18)


### Bug Fixes

* fix clean:build script in workspace ([990dbb9](https://github.com/christophehurpeau/pob/commit/990dbb9815d550fb154d25deb7540e175a58f409))
* **pob:** fix removed @pob/root ([79f2b1f](https://github.com/christophehurpeau/pob/commit/79f2b1f1ea8e20a60f7ccecf796e1cd8d8fdb706))
* **pob:** packageUtils ([ce3df65](https://github.com/christophehurpeau/pob/commit/ce3df6583c415b5e59fafdc8ea300730237bdbef))


### Features

* **deps:** update dependency eslint to v8.28.0 ([#1458](https://github.com/christophehurpeau/pob/issues/1458)) ([dab9337](https://github.com/christophehurpeau/pob/commit/dab93371c4e8ff4e424e97c6ffad8232ac2e68aa))
* simplify tsconfig ([83e1ad1](https://github.com/christophehurpeau/pob/commit/83e1ad11dac522c93821fb91dc1b2ccdebd0be16))





# [11.3.0](https://github.com/christophehurpeau/pob/compare/pob@11.2.0...pob@11.3.0) (2022-11-15)


### Bug Fixes

* **pob:** fix in babel generator when formats is not defined ([8f975c8](https://github.com/christophehurpeau/pob/commit/8f975c84a9ef48475fbd70979b8a86ede5d8f3e6))
* **pob:** fix in babel generator when formats is not defined ([3a0fe7d](https://github.com/christophehurpeau/pob/commit/3a0fe7d8a5b937b8bdf31486e0d9cd86aa06acee))


### Features

* **pob:** improve lint:eslint and add test scripts in monorepo ([3d6c9d5](https://github.com/christophehurpeau/pob/commit/3d6c9d5f462bf11e57683b2fa1fe198503eb4f71))
* **pob:** remove formats when cjs not in it ([e86d3f4](https://github.com/christophehurpeau/pob/commit/e86d3f4589ea19d32614ba1198018122229b1a45))





# [11.2.0](https://github.com/christophehurpeau/pob/compare/pob@11.1.0...pob@11.2.0) (2022-11-15)


### Features

* make formats optional ([ca8a235](https://github.com/christophehurpeau/pob/commit/ca8a23593732a6380f2eb89006914dbe34149e35))





# [11.1.0](https://github.com/christophehurpeau/pob/compare/pob@11.0.0...pob@11.1.0) (2022-11-15)


### Features

* lint-staged config esm ([9a2fc45](https://github.com/christophehurpeau/pob/commit/9a2fc45740eb4374171d1f0de2d73f99df90e243))





# [11.0.0](https://github.com/christophehurpeau/pob/compare/pob@10.21.0...pob@11.0.0) (2022-11-13)


### Bug Fixes

* onlyLatestLTS option ([09dc340](https://github.com/christophehurpeau/pob/commit/09dc34022ec86ba2a432306d4eebb60fdaa938b0))
* **pob:** fix tsconfig for nextjs ([3fb68ad](https://github.com/christophehurpeau/pob/commit/3fb68ad3e6170e020aaaff22ea45147c791b8439))
* **pob:** writeAndFormat yml singleQuote config ([d5e8ffd](https://github.com/christophehurpeau/pob/commit/d5e8ffd2cdf28ac7ac63eb242e9f1cb11e825247))
* **true:** dont default to true new options in typescript generator ([76e6a95](https://github.com/christophehurpeau/pob/commit/76e6a95dc58f24465e68dc52bf636c7ca6a5c814))


### Features

* **deps:** update dependency eslint to v8.26.0 ([#1443](https://github.com/christophehurpeau/pob/issues/1443)) ([1c85a56](https://github.com/christophehurpeau/pob/commit/1c85a56de76fe98a33ab120b10af635f5576c091))
* **deps:** update dependency eslint to v8.27.0 ([#1451](https://github.com/christophehurpeau/pob/issues/1451)) ([27f6965](https://github.com/christophehurpeau/pob/commit/27f6965e3575b06576b08a3d1cca4697e1b9f6c0))
* **pob:** publish update to node 16 ([389acd1](https://github.com/christophehurpeau/pob/commit/389acd1c247dbd7a83ed285b4a56592effeec7b3))
* update to node 16 and ESM ([fcdc84f](https://github.com/christophehurpeau/pob/commit/fcdc84f423ac27fd6324b673b9da340b0d22a738))


### BREAKING CHANGES

* drop node 14





# [10.21.0](https://github.com/christophehurpeau/pob/compare/pob@10.20.0...pob@10.21.0) (2022-10-19)


### Bug Fixes

* **deps:** update dependency minimist to v1.2.7 ([#1429](https://github.com/christophehurpeau/pob/issues/1429)) ([273c62d](https://github.com/christophehurpeau/pob/commit/273c62dddc85d92be1dbdb1d304ca15da0af2362))
* **deps:** update dependency yeoman-environment to v3.12.1 ([#1430](https://github.com/christophehurpeau/pob/issues/1430)) ([b188b91](https://github.com/christophehurpeau/pob/commit/b188b9130527a570e39efa95f79e1769fb72ee69))
* **pob:** fix config app eslint ([dbec241](https://github.com/christophehurpeau/pob/commit/dbec2410e2c339f2a25860968d32345b272f9b9f))


### Features

* **deps:** update dependency eslint to v8.25.0 ([#1421](https://github.com/christophehurpeau/pob/issues/1421)) ([a517b35](https://github.com/christophehurpeau/pob/commit/a517b35bfd3bd8c966538774b45eebf2199bb08c))
* improve generator for react-native-web monorepo ([49f0cd0](https://github.com/christophehurpeau/pob/commit/49f0cd0c55b842a9d5781cf062923dfc62d91e9e))
* **pob:** add support for cjs in extraEntries ([d46794a](https://github.com/christophehurpeau/pob/commit/d46794ac20555e3d54536f063f3b1edb5281d854))
* **pob:** improve config for apps ([50dbce0](https://github.com/christophehurpeau/pob/commit/50dbce05a34a04da9a216260a92e5286b8010a18))





# [10.20.0](https://github.com/christophehurpeau/pob/compare/pob@10.19.0...pob@10.20.0) (2022-10-05)


### Bug Fixes

* **deps:** update dependency eslint to v8.23.1 ([#1395](https://github.com/christophehurpeau/pob/issues/1395)) ([3a80c50](https://github.com/christophehurpeau/pob/commit/3a80c501ee492bf248304529488e71feb8154ff4))
* **deps:** update dependency semver to v7.3.8 ([#1417](https://github.com/christophehurpeau/pob/issues/1417)) ([b9d4913](https://github.com/christophehurpeau/pob/commit/b9d4913b70e930d02a59c5ae753688fd08954f12))
* **deps:** update dependency yeoman-environment to v3.11.1 ([#1405](https://github.com/christophehurpeau/pob/issues/1405)) ([bea37d3](https://github.com/christophehurpeau/pob/commit/bea37d39d2707b4eff73b1bc99b3750d35c35e23))
* disable husky when commiting release ([8239cea](https://github.com/christophehurpeau/pob/commit/8239cea55adf2b624fe6f957ac8511245d3d9710))
* typedoc ci fix cache tsc ([5954146](https://github.com/christophehurpeau/pob/commit/5954146ab24942f792ca6deb11f00da58daa1605))
* use fileURLToPath ([94e5c56](https://github.com/christophehurpeau/pob/commit/94e5c56d91689205a938cb9c35d4a34eb03d3893))


### Features

* better prettier config ([329d560](https://github.com/christophehurpeau/pob/commit/329d560594cade521e35a6f3237888db49f67b87))
* **deps:** update @pob/eslint-config to v49.4.0 ([#1390](https://github.com/christophehurpeau/pob/issues/1390)) ([a7db8f0](https://github.com/christophehurpeau/pob/commit/a7db8f09a0bee265458ce0f0fa2518fd46adcfbb))
* **deps:** update dependency eslint to v8.24.0 ([#1403](https://github.com/christophehurpeau/pob/issues/1403)) ([1c0d9e4](https://github.com/christophehurpeau/pob/commit/1c0d9e495292610235b9c6fbcb726f5e4cea586f))
* **deps:** update dependency yeoman-environment to v3.11.0 ([#1404](https://github.com/christophehurpeau/pob/issues/1404)) ([4f78cd4](https://github.com/christophehurpeau/pob/commit/4f78cd4f829aa88252e7f7617e5bfcf866c4842b))
* **deps:** update dependency yeoman-environment to v3.12.0 ([#1416](https://github.com/christophehurpeau/pob/issues/1416)) ([8256499](https://github.com/christophehurpeau/pob/commit/8256499ce99b7e6b2cb954a12580c6718cef9d10))





# [10.19.0](https://github.com/christophehurpeau/pob/compare/pob@10.18.0...pob@10.19.0) (2022-09-04)


### Features

* add pob-babel-clean-out for better windows support ([1503de8](https://github.com/christophehurpeau/pob/commit/1503de8d31c7f6a288013860ba87ce047fa85456))
* **deps:** update dependency eslint to v8.22.0 ([#1367](https://github.com/christophehurpeau/pob/issues/1367)) ([3b540b5](https://github.com/christophehurpeau/pob/commit/3b540b56c5db66d510c6015bbff36fa2ac230357))
* **deps:** update dependency eslint to v8.23.0 ([#1379](https://github.com/christophehurpeau/pob/issues/1379)) ([839ad12](https://github.com/christophehurpeau/pob/commit/839ad12628057e03af53b0b787768574f781ecc2))





# [10.18.0](https://github.com/christophehurpeau/pob/compare/pob@10.17.0...pob@10.18.0) (2022-08-12)


### Features

* **deps:** update dependency mem-fs-editor to v9.5.0 ([#1363](https://github.com/christophehurpeau/pob/issues/1363)) ([bc1d1bf](https://github.com/christophehurpeau/pob/commit/bc1d1bfcdb093d75b3be4d07ede463f2a37a5491))





# [10.17.0](https://github.com/christophehurpeau/pob/compare/pob@10.16.0...pob@10.17.0) (2022-08-01)


### Bug Fixes

* **deps:** update dependency prettier to v2.7.1 ([#1322](https://github.com/christophehurpeau/pob/issues/1322)) ([ba6b521](https://github.com/christophehurpeau/pob/commit/ba6b521ccada49f36eb013a02f5eea13613ed593))
* move pob/root in devdep of pob to avoid dep cycle ([ce9152a](https://github.com/christophehurpeau/pob/commit/ce9152a83106b330a090f1a4d1bce570ec47c90d))
* **pob:** better support windows in rollup config ([b8a266b](https://github.com/christophehurpeau/pob/commit/b8a266b0a0b5515fda1bce6be8ddf9158c66a408))
* update check-package-dependencies ([79a6e7f](https://github.com/christophehurpeau/pob/commit/79a6e7f32240efbaff7e3f3eb831f5d1a0fd8174))
* update check-packages template ([9e498db](https://github.com/christophehurpeau/pob/commit/9e498db17ffc0078f5a0e04c28a14ff5831bf8a9))


### Features

* configure newLine in tsconfig.build.json for windows compat ([e5f9710](https://github.com/christophehurpeau/pob/commit/e5f97101e19c6184cc9a3c95ee8bf565df2900ac))
* **deps:** update @pob/eslint-config ([#1341](https://github.com/christophehurpeau/pob/issues/1341)) ([55dc6ea](https://github.com/christophehurpeau/pob/commit/55dc6ea6425c3baa977b6c4224ad71f7b5e69ba4))
* **deps:** update dependency eslint to v8.17.0 ([#1311](https://github.com/christophehurpeau/pob/issues/1311)) ([b050c31](https://github.com/christophehurpeau/pob/commit/b050c318ee4a7518e60cde4d07f6ceb9738e5123))
* **deps:** update dependency eslint to v8.18.0 ([#1324](https://github.com/christophehurpeau/pob/issues/1324)) ([eed6d70](https://github.com/christophehurpeau/pob/commit/eed6d700a7ef5861a99d568b00216a1d2fea4bf7))
* **deps:** update dependency eslint to v8.19.0 ([#1336](https://github.com/christophehurpeau/pob/issues/1336)) ([47fe9d6](https://github.com/christophehurpeau/pob/commit/47fe9d6180fb27dd6d1acb00dc412f8b6f7e19b4))
* **deps:** update dependency eslint to v8.20.0 ([#1349](https://github.com/christophehurpeau/pob/issues/1349)) ([de37cf8](https://github.com/christophehurpeau/pob/commit/de37cf8d7cc90ffcee040e4dac872bade940497b))
* **deps:** update dependency eslint to v8.21.0 ([#1361](https://github.com/christophehurpeau/pob/issues/1361)) ([04ff2df](https://github.com/christophehurpeau/pob/commit/04ff2dfb7074a31de75015bf22ffd3d0983b9f39))
* **deps:** update dependency prettier to v2.7.0 ([#1318](https://github.com/christophehurpeau/pob/issues/1318)) ([ee2d9f3](https://github.com/christophehurpeau/pob/commit/ee2d9f313d0be390dd68e83112998960f7517792))
* **deps:** update yeoman group ([#1358](https://github.com/christophehurpeau/pob/issues/1358)) ([fdc8bfb](https://github.com/christophehurpeau/pob/commit/fdc8bfb88c84312bf9597003f30cbd528359551e))
* **pob:** add missing stuff in npmignore ([1748198](https://github.com/christophehurpeau/pob/commit/1748198e70ebae2f9825ad5a4e02ade7e1973eb8))
* remove lerna-light in pob-monorepo-test-repository ([7e5c34c](https://github.com/christophehurpeau/pob/commit/7e5c34c3c865b70c4c9330d2f466231c80a329ac))
* remove standard-version ([9ced070](https://github.com/christophehurpeau/pob/commit/9ced070767e6b9ab04f61cd80496a76b6de1d594))





# [10.16.0](https://github.com/christophehurpeau/pob/compare/pob@10.15.0...pob@10.16.0) (2022-05-31)


### Features

* **deps:** update dependency eslint to v8.15.0 ([#1277](https://github.com/christophehurpeau/pob/issues/1277)) ([245b369](https://github.com/christophehurpeau/pob/commit/245b36992ca45f7f10ebcdb039badafc2740a6fe))
* **deps:** update dependency eslint to v8.16.0 ([#1290](https://github.com/christophehurpeau/pob/issues/1290)) ([e62d102](https://github.com/christophehurpeau/pob/commit/e62d102178e494d2009d225a365f4e62c692da4c))
* **deps:** update lerna monorepo to v5 (major) ([#1292](https://github.com/christophehurpeau/pob/issues/1292)) ([049f8c9](https://github.com/christophehurpeau/pob/commit/049f8c936d6b621077f7da932cf6b271bf93026b))





# [10.15.0](https://github.com/christophehurpeau/pob/compare/pob@10.14.0...pob@10.15.0) (2022-04-30)


### Bug Fixes

* **pob:** fix ejs workflow for npm publish ([42ddb67](https://github.com/christophehurpeau/pob/commit/42ddb6791e97cfa06d9b6651c165fa717bfac9b2))


### Features

* **pob:** improve readme with more badges ([b766c11](https://github.com/christophehurpeau/pob/commit/b766c11709bb0349beb1492b8f1860b65d87e73f))





# [10.14.0](https://github.com/christophehurpeau/pob/compare/pob@10.13.1...pob@10.14.0) (2022-04-30)


### Bug Fixes

* **pob:** fix readme repository parser ([0aed381](https://github.com/christophehurpeau/pob/commit/0aed3812e753c9affe6b1db4ca3c70812c6182a6))


### Features

* **pob:** add rootIgnorePatterns option in format-lint generator ([8baecc3](https://github.com/christophehurpeau/pob/commit/8baecc30735a576b8e60006bbe265aed076d9435))
* **pob:** initial config for release-please in monorepo ([72f4fc5](https://github.com/christophehurpeau/pob/commit/72f4fc50446a6f455e851f0fda4a351d9921fa74))
* remove useless dependencies cache ([f84c525](https://github.com/christophehurpeau/pob/commit/f84c52577e90a03ef3adb87b02ee1772b8acc74f))





## [10.13.1](https://github.com/christophehurpeau/pob/compare/pob@10.13.0...pob@10.13.1) (2022-04-30)

**Note:** Version bump only for package pob





# [10.13.0](https://github.com/christophehurpeau/pob/compare/pob@10.12.0...pob@10.13.0) (2022-04-30)


### Features

* update dependencies ([38b561f](https://github.com/christophehurpeau/pob/commit/38b561f674dc54f51359c08daa22a64609f70b66))





# [10.12.0](https://github.com/christophehurpeau/pob/compare/pob@10.11.1...pob@10.12.0) (2022-04-30)


### Bug Fixes

* **pob:** use pob-root-prettier ([608b618](https://github.com/christophehurpeau/pob/commit/608b618843607681b8686315b0ecb9e0d8b41f2a))


### Features

* add .env.local for nextjs paths ([cd1a4e4](https://github.com/christophehurpeau/pob/commit/cd1a4e40139a75fb3f183bb9dd93fe1877455ec0))
* **deps:** update @pob/eslint-config ([#1269](https://github.com/christophehurpeau/pob/issues/1269)) ([4f0874f](https://github.com/christophehurpeau/pob/commit/4f0874f0956d2f90a01d5270a482aa62cd02a5e7))
* **deps:** update dependency eslint to v8.14.0 ([#1262](https://github.com/christophehurpeau/pob/issues/1262)) ([09e27a8](https://github.com/christophehurpeau/pob/commit/09e27a8482b7d11ff47679bbd31f30fd6378b57f))
* **deps:** update yeoman group ([#1260](https://github.com/christophehurpeau/pob/issues/1260)) ([ecad294](https://github.com/christophehurpeau/pob/commit/ecad2943f63204d537b7de4cba86be260123e69d))





## [10.11.1](https://github.com/christophehurpeau/pob/compare/pob@10.11.0...pob@10.11.1) (2022-04-18)


### Bug Fixes

* update codecov-action@v3 ([957ddce](https://github.com/christophehurpeau/pob/commit/957ddce5ea0e162739f752a04e96de9b5237a58d))
* update semver ([11a8763](https://github.com/christophehurpeau/pob/commit/11a8763b942e0e9fb348249b126ed4c15d20f2cb))





# [10.11.0](https://github.com/christophehurpeau/pob/compare/pob@10.10.0...pob@10.11.0) (2022-04-09)


### Features

* update actions/cache to v3 ([f30c138](https://github.com/christophehurpeau/pob/commit/f30c13878d869bdcc9c5f52603d8154f2ba08524))





# [10.10.0](https://github.com/christophehurpeau/pob/compare/pob@10.9.0...pob@10.10.0) (2022-04-09)


### Features

* **deps:** update @pob/eslint-config ([#1236](https://github.com/christophehurpeau/pob/issues/1236)) ([e3cc1ad](https://github.com/christophehurpeau/pob/commit/e3cc1ad732f162391cdf4df87bc5f65e9c61e347))
* **deps:** update dependency eslint to v8.13.0 ([#1253](https://github.com/christophehurpeau/pob/issues/1253)) ([8dcb07c](https://github.com/christophehurpeau/pob/commit/8dcb07c46858dd94fc812cc0cd4c45db41bbdf6c))
* **pob:** remove dev dependency prettier now it is reexported from @pob/root ([83caec0](https://github.com/christophehurpeau/pob/commit/83caec02203d3afd2e28c5efac4ff73c169803eb))





# [10.9.0](https://github.com/christophehurpeau/pob/compare/pob@10.8.0...pob@10.9.0) (2022-04-03)


### Bug Fixes

* **deps:** update dependency prettier to v2.6.1 ([#1246](https://github.com/christophehurpeau/pob/issues/1246)) ([5eeeee8](https://github.com/christophehurpeau/pob/commit/5eeeee8f08df70077bf38172242365a797732c33))
* **deps:** update dependency prettier to v2.6.2 ([#1249](https://github.com/christophehurpeau/pob/issues/1249)) ([42f4d13](https://github.com/christophehurpeau/pob/commit/42f4d135b5275185a5f5907f5336a40ebc3148b3))


### Features

* **deps:** update dependency eslint to v8.12.0 ([#1247](https://github.com/christophehurpeau/pob/issues/1247)) ([326ee2a](https://github.com/christophehurpeau/pob/commit/326ee2a708ece9249fbeeefd8e8e3a382698d49b))





# [10.8.0](https://github.com/christophehurpeau/pob/compare/pob@10.7.0...pob@10.8.0) (2022-03-24)


### Features

* **deps:** update dependency prettier to v2.6.0 ([#1240](https://github.com/christophehurpeau/pob/issues/1240)) ([acfaca1](https://github.com/christophehurpeau/pob/commit/acfaca1645a0eeb5e842aa55ae37970da98310ff))





# [10.7.0](https://github.com/christophehurpeau/pob/compare/pob@10.6.0...pob@10.7.0) (2022-03-13)


### Bug Fixes

* **pob:** update option in monorepo ([ddb2129](https://github.com/christophehurpeau/pob/commit/ddb21299e99ae7e1044cbb9f480a94f94a6bcd7d))


### Features

* **deps:** update dependency eslint to v8.11.0 ([#1234](https://github.com/christophehurpeau/pob/issues/1234)) ([4f41e09](https://github.com/christophehurpeau/pob/commit/4f41e094c9f9e3cade7c72347a50477617b220d4))





# [10.6.0](https://github.com/christophehurpeau/pob/compare/pob@10.5.0...pob@10.6.0) (2022-03-09)


### Bug Fixes

* autodetect monorepo ([6057838](https://github.com/christophehurpeau/pob/commit/60578383b053635808473aa165234b13747be4bf))
* remove inNpmLerna ([154ba42](https://github.com/christophehurpeau/pob/commit/154ba4248c1f59c0d37967dee8b5aa3df91928d1))
* when projectPkg doesnt exists ([12598fe](https://github.com/christophehurpeau/pob/commit/12598fe8079ab5f577bf1299ae12ef29c57f6036))


### Features

* add remix app ([104756a](https://github.com/christophehurpeau/pob/commit/104756a3dce93e23b1fc48825425903d9763e550))





# [10.5.0](https://github.com/christophehurpeau/pob/compare/pob@10.4.1...pob@10.5.0) (2022-03-05)


### Features

* update actions/setup-node@v3 ([2ab3475](https://github.com/christophehurpeau/pob/commit/2ab3475da500ae3aaee0d9969eb7bb9bc207a8d0))





## [10.4.1](https://github.com/christophehurpeau/pob/compare/pob@10.4.0...pob@10.4.1) (2022-03-05)


### Bug Fixes

* alp-rollup-plugin-config in devDependencies ([40e6a09](https://github.com/christophehurpeau/pob/commit/40e6a09a8bb9a78412a75834635c813bf377f756))





# [10.4.0](https://github.com/christophehurpeau/pob/compare/pob@10.3.1...pob@10.4.0) (2022-03-05)


### Bug Fixes

* **deps:** update dependency @yarnpkg/parsers to v2.5.0 ([#1216](https://github.com/christophehurpeau/pob/issues/1216)) ([87cfb68](https://github.com/christophehurpeau/pob/commit/87cfb68046d184a30c0e5ede696dd4d74a7c7382))


### Features

* **deps:** update dependency eslint to v8.10.0 ([#1223](https://github.com/christophehurpeau/pob/issues/1223)) ([a0bec26](https://github.com/christophehurpeau/pob/commit/a0bec26c62a46771458e061add0f008dcd5e2681))
* update actions/checkout ([b8abb40](https://github.com/christophehurpeau/pob/commit/b8abb40cfecaeceda0998246be17c7ef35f05d32))





## [10.3.1](https://github.com/christophehurpeau/pob/compare/pob@10.3.0...pob@10.3.1) (2022-02-20)


### Bug Fixes

* **pob:** fix app import/resolver config ([5179b36](https://github.com/christophehurpeau/pob/commit/5179b364d1b72f0ed3a3b7df577e46d49e23d69a))





# [10.3.0](https://github.com/christophehurpeau/pob/compare/pob@10.2.1...pob@10.3.0) (2022-02-20)


### Bug Fixes

* alllow "allow-unsafe" in extends in eslint configs ([e1c0d69](https://github.com/christophehurpeau/pob/commit/e1c0d695feaba044c8a80d430254481854861dec))
* **pob:** fix tsconfig references for apps ([ea5e185](https://github.com/christophehurpeau/pob/commit/ea5e185ae67ded3ea55f5d4bc992e9526ba98c0a))
* use buid directory option in babel generator ([03a6754](https://github.com/christophehurpeau/pob/commit/03a6754a5356ed97dd39dc4e9292126f0696a44e))


### Features

* experimental vscode tasks generator ([d7a727f](https://github.com/christophehurpeau/pob/commit/d7a727fa1f8aec1e0f6f56b8219ea781b0759240))





## [10.2.1](https://github.com/christophehurpeau/pob/compare/pob@10.2.0...pob@10.2.1) (2022-02-19)


### Bug Fixes

* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.14 ([#1213](https://github.com/christophehurpeau/pob/issues/1213)) ([82319b2](https://github.com/christophehurpeau/pob/commit/82319b27f6091cbb19851573d650620cfa361519))
* only enable incremental for composite tsconfigs ([b73a16a](https://github.com/christophehurpeau/pob/commit/b73a16a15a09f68cde3ad22d01331418c3a5d92c))
* **pob:** clean script ([6f2646e](https://github.com/christophehurpeau/pob/commit/6f2646e150e5ca4c889f5657811273a44eb68549))





# [10.2.0](https://github.com/christophehurpeau/pob/compare/pob@10.1.0...pob@10.2.0) (2022-02-13)


### Bug Fixes

* **deps:** update dependency @pob/eslint-config-typescript-react to v49.0.1 ([#1204](https://github.com/christophehurpeau/pob/issues/1204)) ([5fc0b39](https://github.com/christophehurpeau/pob/commit/5fc0b39970645a99188f8a74fb473535a6d38461))
* **pob:** create eslint specific tsconfig ([fb80eac](https://github.com/christophehurpeau/pob/commit/fb80eaccce5c48dfe4af98c411ef3839c11f3be8))


### Features

* build directory for apps and alp-rollup-plugin-config ([0d57816](https://github.com/christophehurpeau/pob/commit/0d57816fbe0ac0a86d0bf7204aed42c3313366df))





# [10.1.0](https://github.com/christophehurpeau/pob/compare/pob@10.0.0...pob@10.1.0) (2022-02-12)


### Features

* **deps:** update @pob/eslint-config to v49 (major) ([#1203](https://github.com/christophehurpeau/pob/issues/1203)) ([c063b55](https://github.com/christophehurpeau/pob/commit/c063b553eb15e3d3422f149b89ac1f9f12958e43))





# [10.0.0](https://github.com/christophehurpeau/pob/compare/pob@9.16.2...pob@10.0.0) (2022-02-12)


### Bug Fixes

* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.12 ([#1195](https://github.com/christophehurpeau/pob/issues/1195)) ([90c432e](https://github.com/christophehurpeau/pob/commit/90c432e9c714db95901bec29f3899d4ac8f24bd8))
* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.13 ([#1200](https://github.com/christophehurpeau/pob/issues/1200)) ([8351d60](https://github.com/christophehurpeau/pob/commit/8351d60fee9b6629fbba5876eaf142af3a3bc544))
* **pob:** nextjs generator ([5f814dd](https://github.com/christophehurpeau/pob/commit/5f814dd9243c46d5b96fdc8b01adadaa044f2734))


### Features

* **deps:** update dependency eslint to v8.9.0 ([#1202](https://github.com/christophehurpeau/pob/issues/1202)) ([0c59870](https://github.com/christophehurpeau/pob/commit/0c59870f0cb4e9c7bf5a478446164de297c44ea8))
* **pob:** add watch in monorepo with rollup ([eba1e69](https://github.com/christophehurpeau/pob/commit/eba1e693149807b5a139eda1036b8d131e7a7228))
* **pob:** improve nextjs config ([17c4daf](https://github.com/christophehurpeau/pob/commit/17c4dafd3af2f982e0e0b260b7d5352f1e9f8c36))
* use react jsx-runtime ([5c8bd2b](https://github.com/christophehurpeau/pob/commit/5c8bd2ba8fc1153537a26e3439852fab4c7878de))


### BREAKING CHANGES

* requires react with jsx-supported runtime





## [9.16.2](https://github.com/christophehurpeau/pob/compare/pob@9.16.1...pob@9.16.2) (2022-02-06)


### Bug Fixes

* add missing cwd in apps to work in monorepo ([d8357bc](https://github.com/christophehurpeau/pob/commit/d8357bceb325cb14b90a86bf0a89168aad58565b))
* **deps:** update @pob/eslint-config to v48.1.1 ([#1193](https://github.com/christophehurpeau/pob/issues/1193)) ([bc8b133](https://github.com/christophehurpeau/pob/commit/bc8b1336982c6461e17645cef40d719cd1a8ac1c))
* **pob:** add missing @babel/core in monorepo with pob-babel ([4595747](https://github.com/christophehurpeau/pob/commit/45957478be9d01e56ffcffc8d2f9bec3a9899b9a))





## [9.16.1](https://github.com/christophehurpeau/pob/compare/pob@9.16.0...pob@9.16.1) (2022-02-06)


### Bug Fixes

* dont add rollup.config.mjs for non typescript monorepos ([848e578](https://github.com/christophehurpeau/pob/commit/848e57843d03eeb6fd9d5544eff085248110c711))
* **pob:** always add engines ([7095ad3](https://github.com/christophehurpeau/pob/commit/7095ad3388d503f4a752403530c2e7c24b385248))





# [9.16.0](https://github.com/christophehurpeau/pob/compare/pob@9.15.1...pob@9.16.0) (2022-02-05)


### Bug Fixes

* **pob:** add monorpeo generaterd rollup config file to ignored paths ([c08328b](https://github.com/christophehurpeau/pob/commit/c08328b9f4970b3488bcd0bfe9f23bcc282144f7))
* dont delete vscode directory inside monorepo ([837bfe5](https://github.com/christophehurpeau/pob/commit/837bfe577cbf5c892fab95f0f19ff19c9e971f1e))
* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.11 ([#1187](https://github.com/christophehurpeau/pob/issues/1187)) ([70d8a9a](https://github.com/christophehurpeau/pob/commit/70d8a9acfa0325349d465a0ee0539937535026d8))
* **pob:** ci tsc before eslint to build cache ([92d60de](https://github.com/christophehurpeau/pob/commit/92d60de3d616ed712d7ee4ba42d4d702670afd41))
* **pob:** generate vscode config for eslint in monorepo workspace ([ebdb9cc](https://github.com/christophehurpeau/pob/commit/ebdb9cc1f8c5b4e5ac325e37fa44c20616779a6a))
* **pob:** make sure build-state.yml doesnt exists ([322d582](https://github.com/christophehurpeau/pob/commit/322d5826627ba74a188f381e37a1365fe390baa2))
* dont set isolatedModules to false now that composite is supported with isolatedModules ([5d0816d](https://github.com/christophehurpeau/pob/commit/5d0816d9da90765aba168bd694d2a8e7f696ec46))


### Features

* better composite tsc config ([edef88e](https://github.com/christophehurpeau/pob/commit/edef88ef046c18498f6909c3dbeef2289cb418f9))
* much faster monorepo build with only one rollup command ([c4bafc3](https://github.com/christophehurpeau/pob/commit/c4bafc3be0c06a0a2446d37d176a043835693752))
* support linaria in jest config ([2e26479](https://github.com/christophehurpeau/pob/commit/2e26479be7016a383c74ee14669aa3a19d3a5a75))
* **deps:** update @pob/eslint-config to v48.1.0 ([#1188](https://github.com/christophehurpeau/pob/issues/1188)) ([75dd637](https://github.com/christophehurpeau/pob/commit/75dd6373d04359e12beb3b48f54ae2a541af4765))





## [9.15.1](https://github.com/christophehurpeau/pob/compare/pob@9.15.0...pob@9.15.1) (2022-01-29)

**Note:** Version bump only for package pob





# [9.15.0](https://github.com/christophehurpeau/pob/compare/pob@9.14.1...pob@9.15.0) (2022-01-29)


### Bug Fixes

* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.10 ([#1182](https://github.com/christophehurpeau/pob/issues/1182)) ([4d3c5b4](https://github.com/christophehurpeau/pob/commit/4d3c5b4ef731cb1cb059f81494b4e0eda3778f80))


### Features

* **pob:** update exported cjs extension ([47e7031](https://github.com/christophehurpeau/pob/commit/47e7031af4e83db775f2da607a299c5b896da89b))
* support codecov for apps ([741380b](https://github.com/christophehurpeau/pob/commit/741380b0fd9acfcb0b21e4c98fd4111cff692cbf))
* **deps:** update dependency eslint to v8.8.0 ([#1186](https://github.com/christophehurpeau/pob/issues/1186)) ([14f9e44](https://github.com/christophehurpeau/pob/commit/14f9e4460257392979383b264af4499a4ae24dc5))





## [9.14.1](https://github.com/christophehurpeau/pob/compare/pob@9.14.0...pob@9.14.1) (2022-01-22)


### Bug Fixes

* **pob:** vscode generator monorepo option ([cb589e8](https://github.com/christophehurpeau/pob/commit/cb589e80168eaf114a5b22bc4e454ec59d449097))
* **pob:** vscode generator tsdk path for monorepo ([fc92541](https://github.com/christophehurpeau/pob/commit/fc92541f5926a6892186c086940c966420e4ef83))





# [9.14.0](https://github.com/christophehurpeau/pob/compare/pob@9.13.2...pob@9.14.0) (2022-01-20)


### Bug Fixes

* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.9 ([#1165](https://github.com/christophehurpeau/pob/issues/1165)) ([bdb496f](https://github.com/christophehurpeau/pob/commit/bdb496febb6ec534a0ca0ac24cb32fe16b639e79))
* full vscode workspace config ([f3aa63d](https://github.com/christophehurpeau/pob/commit/f3aa63de6cc2b597c3114eb34757e94347cf5f3f))
* remove tasks from workspace config ([cc4b1a7](https://github.com/christophehurpeau/pob/commit/cc4b1a7efe39e2d7f13ac3079a32c58d3cd86c75))


### Features

* **deps:** update dependency eslint to v8.7.0 ([#1164](https://github.com/christophehurpeau/pob/issues/1164)) ([9ec0c31](https://github.com/christophehurpeau/pob/commit/9ec0c3156cf5ed5d1f9e3e4ce4636b77da826850))
* **pob:** generate vscode monorepo workspace ([23ceaae](https://github.com/christophehurpeau/pob/commit/23ceaae63bc1abc58061366d90f8cd5c397bf232))





## [9.13.2](https://github.com/christophehurpeau/pob/compare/pob@9.13.1...pob@9.13.2) (2022-01-15)


### Bug Fixes

* **@pob/root:** fix use default github token for gh-pages workflow ([784ce66](https://github.com/christophehurpeau/pob/commit/784ce6633d5d5d14cdcf63aeb5a83ed036434673))





## [9.13.1](https://github.com/christophehurpeau/pob/compare/pob@9.13.0...pob@9.13.1) (2022-01-15)


### Bug Fixes

* **pob:** multiple newlines in gitignore template ([f00c5be](https://github.com/christophehurpeau/pob/commit/f00c5bed9a6200d3ded4737ffcdab175eb56b2c5))





# [9.13.0](https://github.com/christophehurpeau/pob/compare/pob@9.12.3...pob@9.13.0) (2022-01-15)


### Bug Fixes

* disable gh-pages for apps ([0f935ff](https://github.com/christophehurpeau/pob/commit/0f935ff24207ebe782bb7f0a2f75372ab87ac240))
* **deps:** update dependency @pob/eslint-config-typescript-react to v48.0.7 ([#1153](https://github.com/christophehurpeau/pob/issues/1153)) ([b96b1c4](https://github.com/christophehurpeau/pob/commit/b96b1c4497529772b58e18c04b6b19020bb4931f))
* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.8 ([#1155](https://github.com/christophehurpeau/pob/issues/1155)) ([4a01d49](https://github.com/christophehurpeau/pob/commit/4a01d4929b0b6ae0d19494e478357a6d7bf4acb6))
* **pob:** add @babel/core when pkg has peer dependency ([acd04cb](https://github.com/christophehurpeau/pob/commit/acd04cbc77c914af56db8b83734d187cc926f4e4))
* **pob:** extraEntries for pkg.type === "module" ([2fae75c](https://github.com/christophehurpeau/pob/commit/2fae75cdf6ee5678f436d11a15f02bd22f1a9c66))
* **pob:** remove /private_key in gitignore ([368d819](https://github.com/christophehurpeau/pob/commit/368d8193d638ec41a7caa7a46e9cbcd6607dcaf2))


### Features

* generate documentation and coverage on gh-pages ([32e4801](https://github.com/christophehurpeau/pob/commit/32e4801e8a4d1ff221a7fe63d42c6fe52d46f796))





## [9.12.3](https://github.com/christophehurpeau/pob/compare/pob@9.12.2...pob@9.12.3) (2022-01-02)


### Bug Fixes

* remove legacy .yarn/build-state.yml ([b625bab](https://github.com/christophehurpeau/pob/commit/b625bab16caa53342fdcbf1961b73446cdfd2541))





## [9.12.2](https://github.com/christophehurpeau/pob/compare/pob@9.12.1...pob@9.12.2) (2022-01-02)


### Bug Fixes

* **pob:** stop ci testing on node 14 on app projects ([c775697](https://github.com/christophehurpeau/pob/commit/c77569741136dc3feefcdc61f666092751be944c))





## [9.12.1](https://github.com/christophehurpeau/pob/compare/pob@9.12.0...pob@9.12.1) (2022-01-02)


### Bug Fixes

* set globalEslint default to true ([8d7d3d5](https://github.com/christophehurpeau/pob/commit/8d7d3d5917b340b901b565a23356b21939059cb8))
* use cjs for default main for jest which doesnt supports exports yet ([f97c897](https://github.com/christophehurpeau/pob/commit/f97c8972b35032078f4603d788b4a3e637d61637))





# [9.12.0](https://github.com/christophehurpeau/pob/compare/pob@9.11.0...pob@9.12.0) (2022-01-01)


### Features

* **pob:** update release-please version ([8091222](https://github.com/christophehurpeau/pob/commit/80912226fedb9eb5e25936f2c9f4a719bf9605e9))





# [9.11.0](https://github.com/christophehurpeau/pob/compare/pob@9.10.0...pob@9.11.0) (2022-01-01)


### Bug Fixes

* **pob:** legacy pkg.main cjs ([04dc5e2](https://github.com/christophehurpeau/pob/commit/04dc5e22e77b7383660b3bc62516d884670cf25a))
* force package type module when lerna and root is module ([c8e89a8](https://github.com/christophehurpeau/pob/commit/c8e89a8d04936ea7035d86a646437ba74e54146b))
* **deps:** update dependency @yarnpkg/parsers to v2.5.0-rc.7 ([#1148](https://github.com/christophehurpeau/pob/issues/1148)) ([8da56d4](https://github.com/christophehurpeau/pob/commit/8da56d4c1576908570c16da89caebad87a50c473))
* **pob:** monorepo react testing detection ([3f95cbf](https://github.com/christophehurpeau/pob/commit/3f95cbf667f624301aab82a88080c526507fe662))
* **pob:** test babel config with react ([726b954](https://github.com/christophehurpeau/pob/commit/726b95400eeef042bb22cafd1f4cdec23e0008df))
* package main when only esm is used ([b02684f](https://github.com/christophehurpeau/pob/commit/b02684f03a7bdf5875ac4919aa69df6b4993532f))


### Features

* **deps:** update dependency eslint to v8.6.0 ([#1152](https://github.com/christophehurpeau/pob/issues/1152)) ([004bf4f](https://github.com/christophehurpeau/pob/commit/004bf4f78e200606813498ee4f211ed06fec659f))





# [9.10.0](https://github.com/christophehurpeau/pob/compare/pob@9.9.1...pob@9.10.0) (2021-12-26)


### Features

* **deps:** update dependency mem-fs-editor to v9.4.0 ([#992](https://github.com/christophehurpeau/pob/issues/992)) ([692888b](https://github.com/christophehurpeau/pob/commit/692888bfb3546028f6cf86c58bd8cf2efecfbf71))





## [9.9.1](https://github.com/christophehurpeau/pob/compare/pob@9.9.0...pob@9.9.1) (2021-12-19)


### Bug Fixes

* **pob:** add missing workspaces plugin when needed ([f3759c3](https://github.com/christophehurpeau/pob/commit/f3759c3f9bc34f30a7f72580df85b352fb67fbad))
* **pob:** exports for browser only ([0ede342](https://github.com/christophehurpeau/pob/commit/0ede342c71aefbcad6b037c3bd6ea1ac4eec2a61))
* **pob:** watch command ([e026f52](https://github.com/christophehurpeau/pob/commit/e026f5209d5bc0eb81ce766bbc8b7e5f62abe4b7))





# [9.9.0](https://github.com/christophehurpeau/pob/compare/pob@9.8.0...pob@9.9.0) (2021-12-18)


### Bug Fixes

* update mem-fs ([8fdf8f7](https://github.com/christophehurpeau/pob/commit/8fdf8f79768ac0ca6e0326e629834657e2992c71))
* **pob:** ci testing check fix ([c8eb2cd](https://github.com/christophehurpeau/pob/commit/c8eb2cdf000766699e5590aebcc55e1c23d15700))
* coverage is a documentation ([cfde873](https://github.com/christophehurpeau/pob/commit/cfde8733ef340dd097143acb66e9acd87e69fbbe))
* defaults for readJSON5 method ([2a213b5](https://github.com/christophehurpeau/pob/commit/2a213b545be5e653b4f0a279983ea4cfeaacaa11))
* update legacy yarn2 to node-modules ([d543e5e](https://github.com/christophehurpeau/pob/commit/d543e5ede8273f16fb0416424671c2d1d7c60c73))


### Features

* always use yarn workspaces commands ([83945e0](https://github.com/christophehurpeau/pob/commit/83945e0a2ee07c52ecd1a105e1e7b9749f91b712))
* **deps:** update dependency eslint to v8.5.0 ([#1069](https://github.com/christophehurpeau/pob/issues/1069)) ([46d8538](https://github.com/christophehurpeau/pob/commit/46d85381f97fbd55e424ca8b6f1fc0138900ff7f))





# [9.8.0](https://github.com/christophehurpeau/pob/compare/pob@9.7.4...pob@9.8.0) (2021-12-12)


### Bug Fixes

* **pob:** dont try release-please if release is disabled ([86d6edf](https://github.com/christophehurpeau/pob/commit/86d6edf3e84cf98c0605044e09fb994fb036a3cc))
* sort package after running yarn version update ([b9773f0](https://github.com/christophehurpeau/pob/commit/b9773f0ac08c857b87836cbb2a665557f652bffd))
* **deps:** update @pob/eslint-config to v48.0.6 ([#1137](https://github.com/christophehurpeau/pob/issues/1137)) ([999b411](https://github.com/christophehurpeau/pob/commit/999b411e0e4a1c0a47e3c8f23ca20694ca8f2451))


### Features

* **pob:** add env in app gitignore ([148a02a](https://github.com/christophehurpeau/pob/commit/148a02a9437b638051b384c7bd61ce1195cae8aa))
* allow to configure resolveJsonModule and fix baseUrl in tsconfig for apps ([d68393f](https://github.com/christophehurpeau/pob/commit/d68393f9bf02598aa3638e21d2dc407b9b282d1b))
* **pob:** allow release-please in apps ([6d567c6](https://github.com/christophehurpeau/pob/commit/6d567c6ee49f4faa26d7ab23f042615134681158))
* **pob:** suggest to enable release-please ([f62e46c](https://github.com/christophehurpeau/pob/commit/f62e46c8fd9e5936b10790288b14f516e9d8e6d6))
* conditional publish in release workflow ([162c83e](https://github.com/christophehurpeau/pob/commit/162c83ed7875d7caeaef43169742eef8742825f5))





## [9.7.4](https://github.com/christophehurpeau/pob/compare/pob@9.7.3...pob@9.7.4) (2021-12-12)


### Bug Fixes

* no process.env.POB_GITHUB_TOKEN in ci ([8248c48](https://github.com/christophehurpeau/pob/commit/8248c48441d4c6cfea86367166159444f4711bb8))





## [9.7.3](https://github.com/christophehurpeau/pob/compare/pob@9.7.2...pob@9.7.3) (2021-12-12)

**Note:** Version bump only for package pob





## [9.7.2](https://github.com/christophehurpeau/pob/compare/pob@9.7.1...pob@9.7.2) (2021-12-12)


### Bug Fixes

* **pob:** testing babel condition ([a468640](https://github.com/christophehurpeau/pob/commit/a4686400a2844d8930a77a201dea3d7f5f302384))





## [9.7.1](https://github.com/christophehurpeau/pob/compare/pob@9.7.0...pob@9.7.1) (2021-12-12)


### Bug Fixes

* **pob:** add @ornikar/eslint-configs in dependencies ([0163505](https://github.com/christophehurpeau/pob/commit/0163505eecd7ca39c07dfe6a969184806e3d2630))





# [9.7.0](https://github.com/christophehurpeau/pob/compare/pob@9.6.1...pob@9.7.0) (2021-12-12)


### Bug Fixes

* remove dependency generator-license ([f087175](https://github.com/christophehurpeau/pob/commit/f0871751cbd883b4a7e64f56853da73d1c2daef0))
* remove resolutions in pob ([04940d3](https://github.com/christophehurpeau/pob/commit/04940d36da39cc3771b241ff695b2ad54f28c5d3))
* update generator-license ([ef71b4d](https://github.com/christophehurpeau/pob/commit/ef71b4d2e0cb47736436945e4865df4e8eccd890))
* use lerna version with exact param ([9dd6a5c](https://github.com/christophehurpeau/pob/commit/9dd6a5c8d965cd4af40db3d93e022e6824baf97a))


### Features

* support workspace:* in dependencies ([258a5e8](https://github.com/christophehurpeau/pob/commit/258a5e88ad890f0e2f429d63f8011e8d01c3ebe3))
* update @yarnpkg/parsers ([f778458](https://github.com/christophehurpeau/pob/commit/f778458f8e49f610f52e1111846d9465f54576a6))





## [9.6.1](https://github.com/christophehurpeau/pob/compare/pob@9.6.0...pob@9.6.1) (2021-12-12)


### Bug Fixes

* vscode settings for eslint 8 ([841b0ff](https://github.com/christophehurpeau/pob/commit/841b0ff3cf18b1aed9a070445508128806572680))





# [9.6.0](https://github.com/christophehurpeau/pob/compare/pob@9.5.0...pob@9.6.0) (2021-12-12)


### Bug Fixes

* **pob:** move babel config generator to testing generator and configure for monorepo ([1d2a4e6](https://github.com/christophehurpeau/pob/commit/1d2a4e6f97adae84b8e4e045e36aa10c47913e5f))
* package locations in mongorepo generator ([63e7f62](https://github.com/christophehurpeau/pob/commit/63e7f62e934e6703066ac16ddb4fff7975811295))
* **pob:** dont remove preversion script for pob-dependencies ([f62355d](https://github.com/christophehurpeau/pob/commit/f62355d35ab186a9c680fee4836e4aaa5293d77b))
* **pob:** only add test-setup in ignored build tsconfig when package is not in a monorepo ([dba09fd](https://github.com/christophehurpeau/pob/commit/dba09fdec9a15617274ffe7acdb39c627ba84ab6))
* add missing clean script in apps ([a871c2c](https://github.com/christophehurpeau/pob/commit/a871c2c74386d9af0febf62ae09962ba092f6a29))
* add src/test-setup.ts in build exclude ([118efc9](https://github.com/christophehurpeau/pob/commit/118efc90130d07c1689db1f58ccab7762eefe0dd))
* allow extendable renovate config ([5d9a053](https://github.com/christophehurpeau/pob/commit/5d9a053f0485fa66586fb237b7770f450799c045))
* allow to extends renovate config ([e61b0b7](https://github.com/christophehurpeau/pob/commit/e61b0b792f63e9e938a9172a102089ff9eb3aa2f))
* doesJsCheckPackagesExists should be let ([6aac69f](https://github.com/christophehurpeau/pob/commit/6aac69f1a2eb6df4e98d4289da2e4b245a278e94))
* dont create and delete check-package script in workspace packages ([3398ef5](https://github.com/christophehurpeau/pob/commit/3398ef56a97933149eaea02cea58949cadfc61b2))
* dont delete plugin dependencies in eslint-config-pob ([31fe081](https://github.com/christophehurpeau/pob/commit/31fe08106647624317f277d2e31f820911445532))
* get eslint dependency versions from @pob/eslint-config ([4100cc5](https://github.com/christophehurpeau/pob/commit/4100cc5a342b1cc970f614de99692600f9ec89f9))
* order pob-babel/plugin-run.cjs ([57d6c8b](https://github.com/christophehurpeau/pob/commit/57d6c8bfbcfd756a23f96b436614db8991cf1ed2))
* read vscode tasks file ([436c480](https://github.com/christophehurpeau/pob/commit/436c480d4538b68893b3521573ab50199d63a23e))
* **pob:** esm condition for babel.config.cjs ([6aeb96f](https://github.com/christophehurpeau/pob/commit/6aeb96fd7648484755c595310008b0dff20fa6a4))
* **pob:** global testing config ([fc56a6d](https://github.com/christophehurpeau/pob/commit/fc56a6d28413a8ae2c7a45235f853b5123005c84))


### Features

* configure pob-lcov-reporter for pob monorepo ([e7f40c4](https://github.com/christophehurpeau/pob/commit/e7f40c4dc9a2400e48a1497ac4ea0bdc5f842a15))
* **pob:** add default check-package-dependencies script if it doesnt exists and package type is module ([7e54041](https://github.com/christophehurpeau/pob/commit/7e540417e34d908f06f6263d668f9cbb4d9c7990))
* update eslint 8 and eslint-config-pob ([f881f05](https://github.com/christophehurpeau/pob/commit/f881f05852e00c22a35178979e1425445413ce70))





# [9.5.0](https://github.com/christophehurpeau/pob/compare/pob@9.4.0...pob@9.5.0) (2021-12-11)


### Features

* **pob-babel:** include plugin-run as export ([9a4515d](https://github.com/christophehurpeau/pob/commit/9a4515d26d816df6f257a90647046c7da5d83a16))
* enable global testing in monorepo ([178775b](https://github.com/christophehurpeau/pob/commit/178775bb7fc971bc6a9712b105623508f739ba7b))





# [9.4.0](https://github.com/christophehurpeau/pob/compare/pob@9.3.1...pob@9.4.0) (2021-12-11)


### Features

* monorepo testing generator ([b444042](https://github.com/christophehurpeau/pob/commit/b444042aa5203e4ac7a56a3d93f5a3b98c0fce11))





## [9.3.1](https://github.com/christophehurpeau/pob/compare/pob@9.3.0...pob@9.3.1) (2021-12-11)

**Note:** Version bump only for package pob





# [9.3.0](https://github.com/christophehurpeau/pob/compare/pob@9.2.1...pob@9.3.0) (2021-12-11)


### Bug Fixes

* **pob:** newline in ci workflow ([78652a1](https://github.com/christophehurpeau/pob/commit/78652a1a412e04ab63fdb5ca7139e86f6e6a3dad))


### Features

* **pob:** ci build ([1d1e76b](https://github.com/christophehurpeau/pob/commit/1d1e76b64e81fb08f3c1ea4de26363d162c9a15f))
* **pob:** typescript dom condition ([eecb027](https://github.com/christophehurpeau/pob/commit/eecb027d4415a20dfcc5612082d9b6ee3ad6a205))





## [9.2.1](https://github.com/christophehurpeau/pob/compare/pob@9.2.0...pob@9.2.1) (2021-12-11)


### Bug Fixes

* bring back @babel/core as dev dependency ([9aa52ec](https://github.com/christophehurpeau/pob/commit/9aa52ecf895ac28d216e4957028bb8366c278f00))





# [9.2.0](https://github.com/christophehurpeau/pob/compare/pob@9.1.0...pob@9.2.0) (2021-12-11)


### Features

* **pob:** force global eslint and fix remove plugins on non monorepo ([9c04867](https://github.com/christophehurpeau/pob/commit/9c0486700355e27981f0e1a73d05663a6c1bb16b))





# [9.1.0](https://github.com/christophehurpeau/pob/compare/pob@9.0.0...pob@9.1.0) (2021-12-11)


### Bug Fixes

* **pob:** replace devPlugins by plugins ([ddd0681](https://github.com/christophehurpeau/pob/commit/ddd0681284b5f5e9f851737beb2ec76bd69f01be))


### Features

* move @babel/core to pob-babel dependencies ([3d42287](https://github.com/christophehurpeau/pob/commit/3d422877476b443a2ea6789e0656ce676963451d))
* set rollup as dependencies ([8a3a87b](https://github.com/christophehurpeau/pob/commit/8a3a87bd7c541d92ce63bcf33043fedb2df98d01))





# [9.0.0](https://github.com/christophehurpeau/pob/compare/pob@8.10.1...pob@9.0.0) (2021-12-11)


### Bug Fixes

* **pob:** add try/catch arround build and generate:docs commands ([561f87f](https://github.com/christophehurpeau/pob/commit/561f87f75f2ec90480403432ea4a70090d9962ce))
* **pob:** dont add postinstallDev scripts in monorepo packages ([f993c13](https://github.com/christophehurpeau/pob/commit/f993c13670b6c1a537b2e5731987b407a25c4eb6))
* **pob:** missing clean script when using monorepo ([4a4ac95](https://github.com/christophehurpeau/pob/commit/4a4ac9527af1681606d80e2bf963364ecccb4e81))
* **pob:** use fs.exists before fs.delete ([b2640d1](https://github.com/christophehurpeau/pob/commit/b2640d1545411ffecb90bacd2ad400e19ea815f0))


### Features

* drop node 12 ([2f32308](https://github.com/christophehurpeau/pob/commit/2f32308b06ca74d0deb3355707e3082fa73e25dc))
* **pob:** configure jest to enable esm by default and remove direct dependency to babel-jest ([a789916](https://github.com/christophehurpeau/pob/commit/a78991696c6f7716cb1198ff8a6c36cc1acfa1a9))
* **pob-babel:** stop build dev specific and drop node 12 ([9cb8975](https://github.com/christophehurpeau/pob/commit/9cb897538df6b9c0e3ad3750abacb6ab96113862))


### BREAKING CHANGES

* requires node 14
* **pob-babel:** requires to delete dev exports and requires node 14





## [8.10.1](https://github.com/christophehurpeau/pob/compare/pob@8.10.0...pob@8.10.1) (2021-12-05)


### Bug Fixes

* **pob:** only install release workflow if ci is enabled ([8e2fc45](https://github.com/christophehurpeau/pob/commit/8e2fc45ec5435a149b4580b09ae4636e3dbc0fdf))
* **pob:** start script for apps ([623cfb5](https://github.com/christophehurpeau/pob/commit/623cfb5e5a9af9978b5533962ec7fb3b85035a3b))
* init new monorepo ([7a212de](https://github.com/christophehurpeau/pob/commit/7a212deb2feb480c19b5243a201f31a7b2ce45c3))
* monorepo add ([3ae8bfb](https://github.com/christophehurpeau/pob/commit/3ae8bfb487b8a88b62ad8692789ecdddf01ec376))
* **deps:** update dependency prettier to v2.5.1 ([#1122](https://github.com/christophehurpeau/pob/issues/1122)) ([ba903e3](https://github.com/christophehurpeau/pob/commit/ba903e3c63ff90eab7938d5aecbd9d37fac68293))





# [8.10.0](https://github.com/christophehurpeau/pob/compare/pob@8.9.0...pob@8.10.0) (2021-11-28)


### Bug Fixes

* **pob:** also remove react eslint plugins ([77dc9c5](https://github.com/christophehurpeau/pob/commit/77dc9c564bf8d2622956f23973b5258fa97aed2d))
* **pob:** monorepo typedoc enable tsc skipLibCheck ([87b8e88](https://github.com/christophehurpeau/pob/commit/87b8e88656308cea49994335f1aafcb3eb49121a))
* **pob:** node options when lots of packages ([4829f93](https://github.com/christophehurpeau/pob/commit/4829f9386504c5de4ccc488544c10cf194b0f0f0))
* **pob:** remove deprecated dependency xunit-file ([62d4602](https://github.com/christophehurpeau/pob/commit/62d460276709d6a5630ba3759984910d36a506cc))
* postinstall script for non lerna private packages ([8a3f3a4](https://github.com/christophehurpeau/pob/commit/8a3f3a4143f2595391503d51c31dd9b8157ccc97))


### Features

* **deps:** update dependency prettier to v2.5.0 ([#1114](https://github.com/christophehurpeau/pob/issues/1114)) ([50d4b98](https://github.com/christophehurpeau/pob/commit/50d4b98f8ec76ee8a44e3f01eea882089b1a89e5))





# [8.9.0](https://github.com/christophehurpeau/pob/compare/pob@8.8.2...pob@8.9.0) (2021-11-16)


### Bug Fixes

* **pob:** fixes for @pob/eslint-config ([e84152c](https://github.com/christophehurpeau/pob/commit/e84152c8e2b2c8421d51c9883426646afad49134))
* **pob:** startsWith of undefined ([b0ebc73](https://github.com/christophehurpeau/pob/commit/b0ebc73bb74f4a2c98221b917ec8e159fd5a7c22))


### Features

* **deps:** update @pob/eslint-config to v47 (major) ([#1101](https://github.com/christophehurpeau/pob/issues/1101)) ([e726bf5](https://github.com/christophehurpeau/pob/commit/e726bf5a5baa8631933a5f69dbd3c48f9bf25ca5))





## [8.8.2](https://github.com/christophehurpeau/pob/compare/pob@8.8.1...pob@8.8.2) (2021-11-14)

**Note:** Version bump only for package pob





## [8.8.1](https://github.com/christophehurpeau/pob/compare/pob@8.8.0...pob@8.8.1) (2021-11-14)

**Note:** Version bump only for package pob





# [8.8.0](https://github.com/christophehurpeau/pob/compare/pob@8.7.1...pob@8.8.0) (2021-11-14)


### Features

* release libs using github ([3c09271](https://github.com/christophehurpeau/pob/commit/3c0927168a7bd755311470212a8699a560a52174))





## [8.7.1](https://github.com/christophehurpeau/pob/compare/pob@8.7.0...pob@8.7.1) (2021-11-11)

**Note:** Version bump only for package pob





# [8.7.0](https://github.com/christophehurpeau/pob/compare/pob@8.6.0...pob@8.7.0) (2021-11-11)


### Bug Fixes

* **pob:** add dist and test ignore in lib package ([b38fa8f](https://github.com/christophehurpeau/pob/commit/b38fa8fef42761c765b4af439dc1f7eaebab0fcb))
* **pob:** dont add postinstallscripts in monorepo subpackages ([26fea8a](https://github.com/christophehurpeau/pob/commit/26fea8a7ad464c1a17b2147900a006b5e2cf5ce2))
* **pob:** fix issue when circleci directory doesnt exists ([f75e991](https://github.com/christophehurpeau/pob/commit/f75e991980e474f8b4513cebb0e12eed880ee8e7))
* **pob:** fix update yarn before changing yarnrc config file ([31365e0](https://github.com/christophehurpeau/pob/commit/31365e046e6cc320b76e792d0b7e3ed5c6bdefe4))
* **pob:** sort package also after on end, because yarn changes package file ([d18f904](https://github.com/christophehurpeau/pob/commit/d18f90426b7336a068ac3c979a9cf9666c65235d))
* **pob:** yarnrc.yml diffs due to yarn install modifiying after first load by fs ([aecd272](https://github.com/christophehurpeau/pob/commit/aecd272eb0dbb7caac1465578ae2e628f9e164f1))
* install postinstallDev plugin if necessary ([588a142](https://github.com/christophehurpeau/pob/commit/588a1422bb5effce1bf51e0459df8dee13f21075))
* remove eslint root dependencies when node linker is node-modules ([4e081da](https://github.com/christophehurpeau/pob/commit/4e081da3fdf0e7acf0d23def66ddb85002932666))


### Features

* **deps:** update dependency findup-sync to v5 ([#1086](https://github.com/christophehurpeau/pob/issues/1086)) ([b04a452](https://github.com/christophehurpeau/pob/commit/b04a4524a3ccf3ed750d5c9e23999d8ee56ddc75))
* improve npmignore ([b47706a](https://github.com/christophehurpeau/pob/commit/b47706af4f9be4f8103ec1306879bbd0a6989e6b))
* **pob:** use --parallel --topological-dev with build command and yarn workspaces ([6bc6f33](https://github.com/christophehurpeau/pob/commit/6bc6f33dbd981801eb0eb4f2cfd6963074f7ed9c))





# [8.6.0](https://github.com/christophehurpeau/pob/compare/pob@8.5.0...pob@8.6.0) (2021-10-25)


### Bug Fixes

* **pob:** delete yarn2 in config even if value is false ([f6393fe](https://github.com/christophehurpeau/pob/commit/f6393fee76538d20dd7ac418416fa965bba4cbc0))
* **pob:** dont add any script as main, only "." ([93293e0](https://github.com/christophehurpeau/pob/commit/93293e0916cfbd5a6cf868716a8ff3f74297ef37))
* **pob:** fixes when creating ([9fb72f1](https://github.com/christophehurpeau/pob/commit/9fb72f1e781dffd56dd8d2cc7994c64b44601620))


### Features

* **pob:** set enableMessageName to false in yarn config ([f5d76af](https://github.com/christophehurpeau/pob/commit/f5d76af0ddad1d1831e56c1489d3a3825af5c0c3))





# [8.5.0](https://github.com/christophehurpeau/pob/compare/pob@8.4.3...pob@8.5.0) (2021-09-25)


### Bug Fixes

* **deps:** update dependency prettier to v2.4.1 ([#1044](https://github.com/christophehurpeau/pob/issues/1044)) ([3f827ab](https://github.com/christophehurpeau/pob/commit/3f827abf1972baaaf08a654761fd3e9a9334fef6))


### Features

* **deps:** update @pob/eslint-config to v45.1.0 ([#1031](https://github.com/christophehurpeau/pob/issues/1031)) ([6f00a19](https://github.com/christophehurpeau/pob/commit/6f00a1973943c0c4676726ceae4bbf10da901df0))
* **deps:** update dependency prettier to v2.4.0 ([#1033](https://github.com/christophehurpeau/pob/issues/1033)) ([962a5bb](https://github.com/christophehurpeau/pob/commit/962a5bbd5fc1b6b5b36cf39b8e3265a113e79d92))





## [8.4.3](https://github.com/christophehurpeau/pob/compare/pob@8.4.2...pob@8.4.3) (2021-09-05)


### Bug Fixes

* remove @pob/root in non root packages ([2d1e3c1](https://github.com/christophehurpeau/pob/commit/2d1e3c12aff9ab95aea08bc3860530055d891b58))
* **pob:** add try/catch when running preversion script ([28b5f11](https://github.com/christophehurpeau/pob/commit/28b5f11b6d94d1dfb9056f155902fc5539bd6797))
* **pob:** remove console.log in git generator ([89eb0ef](https://github.com/christophehurpeau/pob/commit/89eb0efd4169c6f49070741913840357f58e4ef8))





## [8.4.2](https://github.com/christophehurpeau/pob/compare/pob@8.4.1...pob@8.4.2) (2021-09-05)

**Note:** Version bump only for package pob





## [8.4.1](https://github.com/christophehurpeau/pob/compare/pob@8.4.0...pob@8.4.1) (2021-09-05)

**Note:** Version bump only for package pob





# [8.4.0](https://github.com/christophehurpeau/pob/compare/pob@8.3.1...pob@8.4.0) (2021-09-05)


### Bug Fixes

* **pob:** also lint cjs and mjs files with eslint ([d9db76c](https://github.com/christophehurpeau/pob/commit/d9db76c29bf1f5aed477c8d0003b8b721afb851d))
* **pob:** define typescript.tsdk even on non pnp yarn ([bebf2d9](https://github.com/christophehurpeau/pob/commit/bebf2d9fb8c24b1a6361c3f82cc7cd26b3c29978))
* **pob:** delete .yarn/sdks when pnp is disabled ([e81a5f6](https://github.com/christophehurpeau/pob/commit/e81a5f630b1fa3b869673d093edf8ead1e090b0b))
* **pob:** only recommend zipfs extension if pnp is enabled ([08ddf19](https://github.com/christophehurpeau/pob/commit/08ddf191169d8c12155ef424330301f9b568cd02))
* **pob:** remove pnp sdks when pnp is disabled ([19a1ffd](https://github.com/christophehurpeau/pob/commit/19a1ffdd957e54e63d9217eafc6507a47455a621))
* **pob:** run prettier after yarn install ([a8a1204](https://github.com/christophehurpeau/pob/commit/a8a1204bae1a083341512962f58037ebf4934ea8))


### Features

* **pob:** update codecov-action to v2 ([f184b51](https://github.com/christophehurpeau/pob/commit/f184b51fd4265164bc9ecf47f97fe4b7da181c7d))





## [8.3.1](https://github.com/christophehurpeau/pob/compare/pob@8.3.0...pob@8.3.1) (2021-09-05)


### Bug Fixes

* **pob:** handle install task manually ([31a350b](https://github.com/christophehurpeau/pob/commit/31a350bbf8310404c32035ccc25565021e45ff86))
* **pob:** rootPackageManager ([5ab38f5](https://github.com/christophehurpeau/pob/commit/5ab38f568de914459d1b277e82a76d7d13b59b3e))
* **pob:** use cd instead of yarn cwd legacy argument ([de7833f](https://github.com/christophehurpeau/pob/commit/de7833f1bbaf7e6de9c37676a1194b1588420c9d))
* **pob:** yarn install and pnp sdk in CoreYarn generator ([8959cea](https://github.com/christophehurpeau/pob/commit/8959cea42f71dfed9b32485c28224cec117e7eb1))
* dont need to install eslint plugins on each package when node linker is node-modules ([af2cdc8](https://github.com/christophehurpeau/pob/commit/af2cdc8cf275bff7f1d5c6c002fbee591a0e0aa4))





# [8.3.0](https://github.com/christophehurpeau/pob/compare/pob@8.2.4...pob@8.3.0) (2021-09-05)


### Bug Fixes

* missing space before args ([4919594](https://github.com/christophehurpeau/pob/commit/4919594b69e79352b32eeb0e651b2bf84b875d55))


### Features

* also enable yarn workspaces command in nightingale-monorepo ([4d7df91](https://github.com/christophehurpeau/pob/commit/4d7df916c75f2e7924c0b0fe21b433dbc98207c2))





## [8.2.4](https://github.com/christophehurpeau/pob/compare/pob@8.2.3...pob@8.2.4) (2021-09-05)


### Bug Fixes

* **pob:** dont delete pob root postinstall script ([ab88179](https://github.com/christophehurpeau/pob/commit/ab88179c88225dbbf5f0ef0ac6461e1ae0577958))
* **pob:** eslint config path in pob eslint monorepo ([240d427](https://github.com/christophehurpeau/pob/commit/240d4277e7d2b55aa03248233fa31fadc6d06788))
* **pob:** eslint install for yarn ([c09afb5](https://github.com/christophehurpeau/pob/commit/c09afb5aac4c121aa6ddde2a6b67584695690b22))
* **pob:** ignore .pnp.* to cover js and cjs ([595a986](https://github.com/christophehurpeau/pob/commit/595a986b47091a810b3767d699f72d3f390395c0))
* **pob:** missing pkg.main when esm is enabled ([af36f58](https://github.com/christophehurpeau/pob/commit/af36f583b315c43cdac3d1214a8d93a1cdf0e892))
* **pob:** monorepo postinstall script ([b714003](https://github.com/christophehurpeau/pob/commit/b714003d18f86091c291b6ebfb4d0504971cb9a3))
* add --immutable-cache when running yarn install on ci or hooks and add fallback to prevent hooks from failing ([1f3f296](https://github.com/christophehurpeau/pob/commit/1f3f2969bb7f551996200c8f04371ded0b779d1e))
* **pob:** type of packageManager option ([d91a23b](https://github.com/christophehurpeau/pob/commit/d91a23ba5beb1f501e2e5eca0644b8d54280fb81))





## [8.2.3](https://github.com/christophehurpeau/pob/compare/pob@8.2.2...pob@8.2.3) (2021-08-10)

**Note:** Version bump only for package pob





## [8.2.2](https://github.com/christophehurpeau/pob/compare/pob@8.2.1...pob@8.2.2) (2021-08-10)

**Note:** Version bump only for package pob





## [8.2.1](https://github.com/christophehurpeau/pob/compare/pob@8.2.0...pob@8.2.1) (2021-08-10)

**Note:** Version bump only for package pob





# [8.2.0](https://github.com/christophehurpeau/pob/compare/pob@8.1.1...pob@8.2.0) (2021-08-10)


### Features

* **deps:** update dependency prettier to v2.3.2 ([#924](https://github.com/christophehurpeau/pob/issues/924)) ([498cdc2](https://github.com/christophehurpeau/pob/commit/498cdc2dac582b3d6582990627cb92f7f1fb24ac))





## [8.1.1](https://github.com/christophehurpeau/pob/compare/pob@8.1.0...pob@8.1.1) (2021-07-11)

**Note:** Version bump only for package pob





# [8.1.0](https://github.com/christophehurpeau/pob/compare/pob@8.0.3...pob@8.1.0) (2021-07-11)


### Bug Fixes

* **pob:** keep setting main field for eslint ([d359bb1](https://github.com/christophehurpeau/pob/commit/d359bb15c68bc7dba9ad4bd9a07d0516d01384b5))


### Features

* use yarn berry by default, add nodeLinker option ([dd69f07](https://github.com/christophehurpeau/pob/commit/dd69f07bea029aff1c3a5f1d22f5981cbbee3539))





## [8.0.3](https://github.com/christophehurpeau/pob/compare/pob@8.0.2...pob@8.0.3) (2021-07-11)


### Bug Fixes

* config for @pob/eslint-config-typescript/node ([8f57ac1](https://github.com/christophehurpeau/pob/commit/8f57ac1099d7b1f1fc25c3f582fb2b7f3926e1ca))





## [8.0.2](https://github.com/christophehurpeau/pob/compare/pob@8.0.1...pob@8.0.2) (2021-07-11)

**Note:** Version bump only for package pob





## [8.0.1](https://github.com/christophehurpeau/pob/compare/pob@8.0.0...pob@8.0.1) (2021-07-11)


### Bug Fixes

* update github required status checks ([be1312e](https://github.com/christophehurpeau/pob/commit/be1312e5e708af0ea6b5f9fd17fd5cfd3704f402))





# [8.0.0](https://github.com/christophehurpeau/pob/compare/pob@7.14.2...pob@8.0.0) (2021-07-11)


### Bug Fixes

* **pob:** better babel config ([4f8a65c](https://github.com/christophehurpeau/pob/commit/4f8a65c41521f7631d2a4ab610fb487dbb14f58a))
* **pob:** move babel.config.js to babel.config.cjs ([e092f74](https://github.com/christophehurpeau/pob/commit/e092f74a39d27c359a53436895bc4009737ba515))
* **pob:** move lint-staged.config.js to lint-staged.config.cjs ([4d6a410](https://github.com/christophehurpeau/pob/commit/4d6a410a525ca15ece8e46a483f1c29b02358506))
* mem-fs dependency ([d9b0862](https://github.com/christophehurpeau/pob/commit/d9b086257a8ecde6fd5bcbc0101d2daa810b240d))
* pob-babel createRollupConfig export ([d3c3ee7](https://github.com/christophehurpeau/pob/commit/d3c3ee797f7ec333e1074b690e2e380c51c78606))
* support no es export ([acbeaa8](https://github.com/christophehurpeau/pob/commit/acbeaa8358125f29a5d334400aa00401e5d0931d))
* **pob:** clean non root package for root stuff ([d8f3f10](https://github.com/christophehurpeau/pob/commit/d8f3f1049d4d84f3ad32724ca75c83196ae151e1))
* **pob:** import lerna-light in pob-monorepo ([24f821c](https://github.com/christophehurpeau/pob/commit/24f821ca415f40bb0d2b57ba8a7d471579d2ac22))


### Features

* adapt for esm modules ([1a61dca](https://github.com/christophehurpeau/pob/commit/1a61dcafefd4f00e4ea98b75fce0404bf2fa6460))
* **pob:** ci matrix use node 16 instead of 15 ([2f44999](https://github.com/christophehurpeau/pob/commit/2f44999bc258e9678e52c7bc95bf00fa89797a43))
* **pob:** support explicit commonjs config for eslint ([cb3d693](https://github.com/christophehurpeau/pob/commit/cb3d69356e5773e42e66cba53d677e42073a7be4))
* change min node supported to ESM supported versions ([9db0319](https://github.com/christophehurpeau/pob/commit/9db031908e73eb08863685f428043dc17b3f08c2))
* **pob:** update min node version to supported ESM ([df73d6b](https://github.com/christophehurpeau/pob/commit/df73d6b38b8533153aa09ddfedbf7c8ffcebe79c))
* **pob:** with eslint 7 no need to specify ext ([68a3d6c](https://github.com/christophehurpeau/pob/commit/68a3d6c619d6ebd36b985888b368923e36fc8d77))
* exports package.json by default ([3549e29](https://github.com/christophehurpeau/pob/commit/3549e29c381ba8381ad1009c01bd363c689d7cf2))


### BREAKING CHANGES

* esm support changes
* modified node engines: ^12.20.0 || ^14.13.1 || >=16.0.0

see https://github.com/sindresorhus/meta/discussions/15





## [7.14.2](https://github.com/christophehurpeau/pob/compare/pob@7.14.1...pob@7.14.2) (2021-07-05)

**Note:** Version bump only for package pob





## [7.14.1](https://github.com/christophehurpeau/pob/compare/pob@7.14.0...pob@7.14.1) (2021-06-29)

**Note:** Version bump only for package pob





# [7.14.0](https://github.com/christophehurpeau/pob/compare/pob@7.13.0...pob@7.14.0) (2021-06-27)


### Bug Fixes

* inLerna ([4bc7be4](https://github.com/christophehurpeau/pob/commit/4bc7be44a90490ce0e10355703ab6a858e2178fc))
* remove husky.config.js template ([1b1ebeb](https://github.com/christophehurpeau/pob/commit/1b1ebeb544c5d4cc25e9e9b54b95a82d435d86b0))


### Features

* simplify browserlist ([74bfe82](https://github.com/christophehurpeau/pob/commit/74bfe82034dafb9044a370cce81b7f854a075eb9))





# [7.13.0](https://github.com/christophehurpeau/pob/compare/pob@7.12.0...pob@7.13.0) (2021-06-27)


### Bug Fixes

* remove husky dev dependency ([e29e189](https://github.com/christophehurpeau/pob/commit/e29e189bc186a5727f0d473657a0763e3dccf1e7))


### Features

* update browserslist config to drop safari 8 ([0c0ca02](https://github.com/christophehurpeau/pob/commit/0c0ca0201ad0ea1e5336b3d2fba549f124b2f6a1))





# [7.12.0](https://github.com/christophehurpeau/pob/compare/pob@7.11.0...pob@7.12.0) (2021-06-24)


### Bug Fixes

* check pkg.scripts exists before deleting scripts ([5b9d377](https://github.com/christophehurpeau/pob/commit/5b9d377e58e14cff4ee2e861f7ffc27d93ac1769))
* **pob:** monorepo without typescript ([d48a4df](https://github.com/christophehurpeau/pob/commit/d48a4df11de2faa25f872a1fd274576b5fba497a))
* run build and docs if preversion script doesnt exists ([a93150c](https://github.com/christophehurpeau/pob/commit/a93150cb9a161e37c592c1f624ed620f401fe23c))


### Features

* add eslint-plugin-typescript in legacy dependencies ([2b289f6](https://github.com/christophehurpeau/pob/commit/2b289f65f41db385d89b0d05398a81f440f880c7))
* change browserlist query ([75a531c](https://github.com/christophehurpeau/pob/commit/75a531cd8caa8cda2a680cedce693b7f04de5bb7))
* update pob eslint-config ([464f35a](https://github.com/christophehurpeau/pob/commit/464f35adef8c6afdde70dd95f41f64332ec836e9))
* **pob:** add scripts/check-package.js for non monorepo ([a9093a1](https://github.com/christophehurpeau/pob/commit/a9093a1678e8b6535659f8b18ca64d585e2ab1ee))
* **pob:** when release-please used, remove manual release scripts ([67aeac7](https://github.com/christophehurpeau/pob/commit/67aeac77ac9b70337fd29fa78c9c192f65207cab))





# [7.11.0](https://github.com/christophehurpeau/pob/compare/pob@7.10.1...pob@7.11.0) (2021-03-14)


### Bug Fixes

* delete engines.yarn ([defaa37](https://github.com/christophehurpeau/pob/commit/defaa3724480c056ea8ae690c6169932a55682ae))
* **pob:** only fixAll eslint in vscode settings ([ba6abe9](https://github.com/christophehurpeau/pob/commit/ba6abe938c09a8d05eca57ba0ad618de661cae50))


### Features

* **deps:** update dependency inquirer-npm-name to v4 ([#851](https://github.com/christophehurpeau/pob/issues/851)) ([aa3ab20](https://github.com/christophehurpeau/pob/commit/aa3ab208f59f1539f4aef582318eb83952858029))





## [7.10.1](https://github.com/christophehurpeau/pob/compare/pob@7.10.0...pob@7.10.1) (2021-03-13)


### Bug Fixes

* **pob:** lerna 4 ([e26946c](https://github.com/christophehurpeau/pob/commit/e26946cdcf01058674afcaeb33e38764cb60e8cb))





# [7.10.0](https://github.com/christophehurpeau/pob/compare/pob@7.9.0...pob@7.10.0) (2021-03-13)


### Bug Fixes

* **check-package-dependencies:** better duplicate message error and fix reportError pkgPath ([fede23a](https://github.com/christophehurpeau/pob/commit/fede23a9e417b4e5cadc5dc81baae85569a6c6ae))


### Features

* check-package-dependencies ([#849](https://github.com/christophehurpeau/pob/issues/849)) ([213969e](https://github.com/christophehurpeau/pob/commit/213969ed1ee4bc99ce431186a9d590a42d507d5e))





# [7.9.0](https://github.com/christophehurpeau/pob/compare/pob@7.8.1...pob@7.9.0) (2021-02-14)


### Features

* **deps:** update lerna monorepo to v4 (major) ([#819](https://github.com/christophehurpeau/pob/issues/819)) ([40e6fc4](https://github.com/christophehurpeau/pob/commit/40e6fc440aabfec3fc9102a44924e8f8c176cfb7))





## [7.8.1](https://github.com/christophehurpeau/pob/compare/pob@7.8.0...pob@7.8.1) (2021-02-08)

**Note:** Version bump only for package pob





# [7.8.0](https://github.com/christophehurpeau/pob/compare/pob@7.7.0...pob@7.8.0) (2021-02-08)


### Bug Fixes

* bring back browser entry point for react-native ([ad239a3](https://github.com/christophehurpeau/pob/commit/ad239a399a70756213efbb24d766b23a761cded4))
* lint script with yarn 2 ([51698f9](https://github.com/christophehurpeau/pob/commit/51698f91bfaf259e17b13b54fb75060582213709))
* reignore .d.ts ([c132612](https://github.com/christophehurpeau/pob/commit/c132612a7844cab55b6a5aaf3b67149317df967e))


### Features

* add @pob/sort-eslint-config and @pob/pretty-eslint-config ([c2984a7](https://github.com/christophehurpeau/pob/commit/c2984a7da51aaf13b4667053337fc8c9e65da060))
* improve docs with ts references ([2267a25](https://github.com/christophehurpeau/pob/commit/2267a2515fcb57a53ae5cda5c5067574f629e3a4))
* improve typedoc config with lerna ([e6eedcc](https://github.com/christophehurpeau/pob/commit/e6eedccbd1e82bbfc7ae27a8a85f1a7e983406e4))
* support custom readme in lerna configs ([7ba21ec](https://github.com/christophehurpeau/pob/commit/7ba21ec9983db0c6d2f528acc22704a3521e0acc))





# [7.7.0](https://github.com/christophehurpeau/pob/compare/pob@7.6.0...pob@7.7.0) (2021-01-18)


### Bug Fixes

* config for typedoc 0.20 ([65ef9ef](https://github.com/christophehurpeau/pob/commit/65ef9efaef95d1158956d421fe7df27e14f9f151))
* fixes ([d74ba8f](https://github.com/christophehurpeau/pob/commit/d74ba8f453d717834979b36f9e1e8372c1bf60fe))
* ignorePaths ([5e7afe6](https://github.com/christophehurpeau/pob/commit/5e7afe6623279866e5c1939f3a10e7585ad4b548))
* missing dist prettierignore monorepo with lib ([408ef69](https://github.com/christophehurpeau/pob/commit/408ef69c6c65141b8d11d8513c34c9d2795fd67b))
* use since when possible ([9bea5c1](https://github.com/christophehurpeau/pob/commit/9bea5c149aa64c8c75ba298b06bdfcef968e61ca))


### Features

* dedupe also for non yarn 2 projects ([3d70a29](https://github.com/christophehurpeau/pob/commit/3d70a29ca1ac844035bc28b9255163e15f8c384d))
* extraEntries and update eslint to support mjs ([b662d8b](https://github.com/christophehurpeau/pob/commit/b662d8b5fd1840499c17f6a7b30d1b44269a2185))
* improve tsconfig ([11cea8d](https://github.com/christophehurpeau/pob/commit/11cea8d6fed56ad4405044e10f906d08e8ca3c02))
* improve tsdoc config ([02cae60](https://github.com/christophehurpeau/pob/commit/02cae6058ea68ab742a81a1eafc64631f9ef1ae5))
* run yarn dedupe ([c4b8711](https://github.com/christophehurpeau/pob/commit/c4b8711c3839e3e022657d6f0865da2be3b28d3d))
* **deps:** update dependency github-username to v6 ([#753](https://github.com/christophehurpeau/pob/issues/753)) ([16d9bf1](https://github.com/christophehurpeau/pob/commit/16d9bf1cf6ca6112e17bec6c472ab759f97f7425))
* **deps:** update pob eslint config ([#756](https://github.com/christophehurpeau/pob/issues/756)) ([d93e29b](https://github.com/christophehurpeau/pob/commit/d93e29b4d77cd77c1567e90c130fa2467a5c57bf))





# [7.6.0](https://github.com/christophehurpeau/pob/compare/pob@7.5.1...pob@7.6.0) (2020-12-19)


### Bug Fixes

* lerna detect children testing ([fec42e8](https://github.com/christophehurpeau/pob/commit/fec42e8538f6214d2afe935f12dc2ab1302e52d3))
* missing new line ([13e99f5](https://github.com/christophehurpeau/pob/commit/13e99f5b5921170cfbda3a65857cf1b4473b202c))
* missing write pkg ([fb0eabd](https://github.com/christophehurpeau/pob/commit/fb0eabdb5adac08f641fa43c6b2f815d35fc8539))
* remove console.log ([76c3fc5](https://github.com/christophehurpeau/pob/commit/76c3fc569337093507b18d2a56deeca051800f03))
* style rollup config app ([fd3d4ee](https://github.com/christophehurpeau/pob/commit/fd3d4ee4b9ac4455aae45355a019b7827f8ec3d9))


### Features

* imrpove ignore paths ([8572c8c](https://github.com/christophehurpeau/pob/commit/8572c8c66bdf23bb403541e3e0c5a8fd05ab0297))
* simplify pob-lib-config pob-app-config ([b3325d4](https://github.com/christophehurpeau/pob/commit/b3325d45e4a22c018caa07b4810ae8e4b102f021))





## [7.5.1](https://github.com/christophehurpeau/pob/compare/pob@7.5.0...pob@7.5.1) (2020-12-19)


### Bug Fixes

* **pob:** only run in watch mode ([8b60c46](https://github.com/christophehurpeau/pob/commit/8b60c46abfb90265007f164aa5467dff84b7edf0))
* remove pob-version ([b076e5d](https://github.com/christophehurpeau/pob/commit/b076e5dc478fd75523596890f99d467970b70687))





# [7.5.0](https://github.com/christophehurpeau/pob/compare/pob@7.4.0...pob@7.5.0) (2020-12-19)


### Features

* rollup config for node app ([ee088c7](https://github.com/christophehurpeau/pob/commit/ee088c7726b4c6f4f250950ee8824c25fbdadaf3))





# [7.4.0](https://github.com/christophehurpeau/pob/compare/pob@7.3.1...pob@7.4.0) (2020-12-19)


### Bug Fixes

* add  --skipLibCheck to check .d.ts ([e2b31be](https://github.com/christophehurpeau/pob/commit/e2b31be542a1fc70846b888865328bc73483cc3d))
* call preversion before standard-version ([d6ad259](https://github.com/christophehurpeau/pob/commit/d6ad259130ce684bc9f917216b0ddbc6cb3a0790))


### Features

* add removeDevAndNotDevDependencies ([707f840](https://github.com/christophehurpeau/pob/commit/707f84061c92a8a86e79104ffecb2d8870305565))
* add typescript.tsdk in vscode settings for yarn 1 ([60c2c3f](https://github.com/christophehurpeau/pob/commit/60c2c3f2179e2b67c6356bb6e7803270682c05f4))
* improve app and enable testing for apps ([5302b21](https://github.com/christophehurpeau/pob/commit/5302b2144ef37f108a274c6938acf1030bdb949c))
* use @pob/eslint-config-typescript/test in tests ([d19f360](https://github.com/christophehurpeau/pob/commit/d19f360a781c5671d071818ca2ccab3cdd196ab9))
* use actions/setup-node@v2 ([0269a70](https://github.com/christophehurpeau/pob/commit/0269a704531b8d9a573266815446b27398c67259))





## [7.3.1](https://github.com/christophehurpeau/pob/compare/pob@7.3.0...pob@7.3.1) (2020-12-12)

**Note:** Version bump only for package pob





# [7.3.0](https://github.com/christophehurpeau/pob/compare/pob@7.2.0...pob@7.3.0) (2020-12-05)


### Bug Fixes

* allow packages to be empty in initial repo creation ([4563a37](https://github.com/christophehurpeau/pob/commit/4563a3768fb19e48bb32530f3cd79b1da438d004))
* legacy lerna config in pkg ([13f1350](https://github.com/christophehurpeau/pob/commit/13f135062292415eb3a54a6ab70aaeff321ecd57))
* **deps:** update dependency prettier to v2.2.1 ([#712](https://github.com/christophehurpeau/pob/issues/712)) ([42821c1](https://github.com/christophehurpeau/pob/commit/42821c12bd9691096a081045d7288977e9715f18))


### Features

* default monorepo eslint ([b133b29](https://github.com/christophehurpeau/pob/commit/b133b2969ff27100531bec1b70a1aa013a0bfb7d))


### Reverts

* Revert "chore: configure lerna in package instead of lerna.json" ([4b397eb](https://github.com/christophehurpeau/pob/commit/4b397eb9b883e023c220f42c6bdbb9802ee948ea))





# [7.2.0](https://github.com/christophehurpeau/pob/compare/pob@7.1.1...pob@7.2.0) (2020-11-19)


### Bug Fixes

* lint for non lerna projects ([61548e5](https://github.com/christophehurpeau/pob/commit/61548e51a29651ffb6fab55a9ee30bc56e87fa42))
* root prettier ignore ([9e1187f](https://github.com/christophehurpeau/pob/commit/9e1187ffa0227993d3f80ef0899208e6dd1bb96d))


### Features

* force vscode config to not be ignored ([284f65a](https://github.com/christophehurpeau/pob/commit/284f65a12f790ace9bc8a781b8cb8defa1e5c55b))
* improve ignore paths ([ac90c3c](https://github.com/christophehurpeau/pob/commit/ac90c3c90c2250ba69ccfc5384ba568166e72ef8))





## [7.1.1](https://github.com/christophehurpeau/pob/compare/pob@7.1.0...pob@7.1.1) (2020-11-16)

**Note:** Version bump only for package pob





# [7.1.0](https://github.com/christophehurpeau/pob/compare/pob@7.0.0...pob@7.1.0) (2020-11-15)


### Bug Fixes

* add eslint in devdep to prevent having peer dep warnings ([b95390c](https://github.com/christophehurpeau/pob/commit/b95390c7080abdd59dc65ee710abc6e037459b11))
* babelEnvs should be fixed in babel generator ([78cff70](https://github.com/christophehurpeau/pob/commit/78cff70a23ab264b0a0e3b03bcae94e84b6a6d78))
* format lerna.json ([086789b](https://github.com/christophehurpeau/pob/commit/086789bc6c776076adea37f45a6b4f712a4e08d1))
* format push workflow ([449a8db](https://github.com/christophehurpeau/pob/commit/449a8dba897455783a1d563e1c330be4e4e0e1fc))
* go back to using lerna for running commands ([364900a](https://github.com/christophehurpeau/pob/commit/364900abd7400e51da1b986dc108f8c8fe0d2a74))
* missing first arg in ci generator ([94a9748](https://github.com/christophehurpeau/pob/commit/94a97489636d09aa76b7641f56379d0e8acf0798))
* remove postbuild script and use only build ([2f9b660](https://github.com/christophehurpeau/pob/commit/2f9b660565e35f928a475213787f7b88c3f60c44))
* rollup config template ([3ff67c4](https://github.com/christophehurpeau/pob/commit/3ff67c479c4242c230a78f899c8090cfa24cf82a))


### Features

* improve docs and support with yarn 2 ([e0b80b4](https://github.com/christophehurpeau/pob/commit/e0b80b45ff6981b5ca308c032fd3a73236146340))





# [7.0.0](https://github.com/christophehurpeau/pob/compare/pob@6.4.0...pob@7.0.0) (2020-11-13)


### Bug Fixes

* babel select empty ([38de46c](https://github.com/christophehurpeau/pob/commit/38de46c3a8b6540b64feb0ff405e3eeb178e89c1))
* dont add prettierignore inside lerna ([3d44669](https://github.com/christophehurpeau/pob/commit/3d446695abde0fae2c722edd869ad64254afd33c))
* ensure most of files are prettiered before writing ([c61aecc](https://github.com/christophehurpeau/pob/commit/c61aeccb6eaeac6c921523e40716a3b38408edaa))
* ignore .d.ts ([80b5d75](https://github.com/christophehurpeau/pob/commit/80b5d7548dab283f0775dcff19578fe292afabef))
* missing dependencies for yarn berry ([78bf6f2](https://github.com/christophehurpeau/pob/commit/78bf6f2eefdf4c34d78c866698042fb75df3802d))
* package repository url ([e84a7ad](https://github.com/christophehurpeau/pob/commit/e84a7ada3108f4377edf55760e77f76d545f35fa))
* update update-notifier and generator-license ([c6af91a](https://github.com/christophehurpeau/pob/commit/c6af91a44b500f63cee0a646f0784d4dd8ed054e))
* use babel.config.json for jest ([e72494b](https://github.com/christophehurpeau/pob/commit/e72494b0aab862cad4343183ecf7487de641b013))
* util copyAndFormatTpl fixes prettier issues ([83ef4b6](https://github.com/christophehurpeau/pob/commit/83ef4b6718df75716ee8b04bf2e05553f2740913))


### Features

* drop node 10 ([84cdd60](https://github.com/christophehurpeau/pob/commit/84cdd609edf105ca89692d913d5f363deb747ae1))
* run prettier and eslint independently ([9abe7ae](https://github.com/christophehurpeau/pob/commit/9abe7ae6f8a2a019a80b8a3e74f6be3ddb7e9075))
* run prettier outside of eslint ([445e2cc](https://github.com/christophehurpeau/pob/commit/445e2cc4def17c3eef1da69c9112dcc1d9e005ce))
* update actions/cache to v2 ([58a269f](https://github.com/christophehurpeau/pob/commit/58a269f42be580ff32ae08120cce6b3930902c24))
* update pob, use prettier outside of eslint ([5ef824d](https://github.com/christophehurpeau/pob/commit/5ef824d42a60bef88255134288a17d8c910af19f))
* use yarn workspace plugin instead of lerna ([55abbe2](https://github.com/christophehurpeau/pob/commit/55abbe2ba23b6e1cd18b4b24987c4a0d76a69a5f))


### BREAKING CHANGES

* requires node 12.10





# [6.4.0](https://github.com/christophehurpeau/pob/compare/pob@6.3.0...pob@6.4.0) (2020-11-01)


### Bug Fixes

* temp support main and master ([79a7d5c](https://github.com/christophehurpeau/pob/commit/79a7d5c72bc7e033f287b3d8563e3a2ca98e580f))


### Features

* eslint vscode config reportUnusedDisableDirectives and enable lint task ([37444c3](https://github.com/christophehurpeau/pob/commit/37444c3b821493a338f46a0d09373ef97ba023c1))





# [6.3.0](https://github.com/christophehurpeau/pob/compare/pob@6.2.0...pob@6.3.0) (2020-10-18)


### Bug Fixes

* ensure npm is used not lerna when package-lock.json exists ([796cd2f](https://github.com/christophehurpeau/pob/commit/796cd2fd3db20c05d7f999ab8122bff6c563b083))
* ignorePatterns in lerna ([14e854a](https://github.com/christophehurpeau/pob/commit/14e854a06f4f94b1aaf51e512eb81eb2726c68eb))


### Features

* add initail tasks for vscode with lint ([701b8e3](https://github.com/christophehurpeau/pob/commit/701b8e3c71e6685a1a5349c80826e11a0ca225b9))
* **deps:** update @pob/eslint-config to v40.1.0 [skip ci] ([#668](https://github.com/christophehurpeau/pob/issues/668)) ([b1fd4f4](https://github.com/christophehurpeau/pob/commit/b1fd4f418ab87438bbfb915ffcb2ed741a2dca3f))





# [6.2.0](https://github.com/christophehurpeau/pob/compare/pob@6.1.2...pob@6.2.0) (2020-10-18)


### Bug Fixes

* use yarn or npm for running scripts depending on config ([b7a2003](https://github.com/christophehurpeau/pob/commit/b7a2003282cbace4e8df2b837b0032ab56577b4f))


### Features

* remove deprecated option eslint.enable ([ea8c7ef](https://github.com/christophehurpeau/pob/commit/ea8c7ef18e34b4e6a9b3772384869ad57fc379e8))





## [6.1.2](https://github.com/christophehurpeau/pob/compare/pob@6.1.1...pob@6.1.2) (2020-10-18)


### Bug Fixes

* husky and lint-staged with npm 7 ([c51e1ad](https://github.com/christophehurpeau/pob/commit/c51e1ad68edcb61c988f263b93dd0fa5f58dd2a2))





## [6.1.1](https://github.com/christophehurpeau/pob/compare/pob@6.1.0...pob@6.1.1) (2020-10-18)

**Note:** Version bump only for package pob





# [6.1.0](https://github.com/christophehurpeau/pob/compare/pob@6.0.1...pob@6.1.0) (2020-10-18)


### Bug Fixes

* **deps:** update dependency update-notifier to v5 ([#645](https://github.com/christophehurpeau/pob/issues/645)) ([68ad4b5](https://github.com/christophehurpeau/pob/commit/68ad4b5129571fd14482c5fd7bd14d3df80bb109))
* missing rollup dep required with pob-babel ([75d1717](https://github.com/christophehurpeau/pob/commit/75d1717653d845d12931d9d3164fa1810e8e77e6))
* yarn2 option in vscode generator is boolean ([2996abf](https://github.com/christophehurpeau/pob/commit/2996abff5a6d6dcc0ee7f9eb21e3460e473c9dd0))


### Features

* add sideEffects in package by default to true ([3aba4af](https://github.com/christophehurpeau/pob/commit/3aba4afb61312021dc80550dbc3e57433101038f))
* initial npm 7 support ([c7eecdc](https://github.com/christophehurpeau/pob/commit/c7eecdca0bcc49c06d9dade0f0d2f0a71abbb60d))
* remove eslintignore for ignorePatterns in eslint config ([166969d](https://github.com/christophehurpeau/pob/commit/166969d2390c042891b8b89fa4d5f0d1fa1eccc7))
* remove unsued eslint-disable in husky config template ([ad60f45](https://github.com/christophehurpeau/pob/commit/ad60f450491b929006d3607a95f21e884a8f18e7))
* update browserslist and drop ie, opera mini ([63b4ce0](https://github.com/christophehurpeau/pob/commit/63b4ce085f02ac840c5f2ae2f11be67396294ce6))
* use exports for node and webpack ([1358f10](https://github.com/christophehurpeau/pob/commit/1358f10775abfb671a85c2665681c8ee21048b13))
* use report-unused-disable-directives with eslint ([9fc607f](https://github.com/christophehurpeau/pob/commit/9fc607f058a4838c13ba7959c3d93073e07d1d4e))





## [6.0.1](https://github.com/christophehurpeau/pob/compare/pob@6.0.0...pob@6.0.1) (2020-09-20)


### Bug Fixes

* add @typescript-eslint/parser in devdeps for yarn 2 ([a8bb3bc](https://github.com/christophehurpeau/pob/commit/a8bb3bc16f9716b9d32af8de9ff7b1557d07649b))
* support yarn 2, use cjs to prevent breakings ([a600853](https://github.com/christophehurpeau/pob/commit/a600853354201025dde61a5e9fc61d901e8e23b2))
* support yarn2 typescript in vscode config ([a6699d0](https://github.com/christophehurpeau/pob/commit/a6699d048f607dd588aea8a0940a4f07b892b5d0))





# [6.0.0](https://github.com/christophehurpeau/pob/compare/pob@5.19.0...pob@6.0.0) (2020-09-19)


### Bug Fixes

* ensure yarn-deduplicate is not in devdeps ([e6934b5](https://github.com/christophehurpeau/pob/commit/e6934b52faf20c559474cf8d620955d234cd5db1))


### Features

* remove pob-release, use standard-version instead ([45e9c72](https://github.com/christophehurpeau/pob/commit/45e9c726d17b213638320c8fe85bcf971f884919))
* rollup 2, typescript 4, jest 26 ([1f830ec](https://github.com/christophehurpeau/pob/commit/1f830ec879b5e145455178554f8cb7358019949c))
* support node ESM with mjs and exports config ([d3bba88](https://github.com/christophehurpeau/pob/commit/d3bba8867bfd7a1fceb2d56d6d483bbcddb56373))


### BREAKING CHANGES

* babel presets updated, rollup 2, jest 26





# [5.19.0](https://github.com/christophehurpeau/pob/compare/pob@5.18.0...pob@5.19.0) (2020-09-19)


### Bug Fixes

* add missing new sdk argument for pnpify ([39068b1](https://github.com/christophehurpeau/pob/commit/39068b19b35b239d06b5f07d1cb1d8dd62eec950))
* dont add tsbuildinfo in app gitignore ([71685af](https://github.com/christophehurpeau/pob/commit/71685af0eb777e4eea69e5664032a61350df9e32))
* eslint resolve-plugins-relative-to with lerna for eslint 7 ([60ecece](https://github.com/christophehurpeau/pob/commit/60ececed3028d118bb899ea723cf735a0eb27b95))
* remove renovate.json in lerna config ([ccb2b8c](https://github.com/christophehurpeau/pob/commit/ccb2b8cc2588e9b86451115b0353a53ac3d00200))
* remove space in postbuild script ([fb7a27a](https://github.com/christophehurpeau/pob/commit/fb7a27ae249ab84b5c12ea9822e0bcc7b16c80a7))


### Features

* add initial vscode generator ([8e9de7c](https://github.com/christophehurpeau/pob/commit/8e9de7c45ecaa9e77453f6048c7e5e2281b09ae6))
* ignore config.js in npmignore ([f39101e](https://github.com/christophehurpeau/pob/commit/f39101e9264791da13035a6efc458ad464dfdfc2))
* update eslint, pob-eslint, prettier, husky and lint-staged ([a62814e](https://github.com/christophehurpeau/pob/commit/a62814e294426ff0b75334d57c0861fb1de171e4))





# [5.18.0](https://github.com/christophehurpeau/pob/compare/pob@5.17.0...pob@5.18.0) (2020-07-20)


### Features

* drop circleci ([5ca1dda](https://github.com/christophehurpeau/pob/commit/5ca1dda4da3e45469e100bc35b36899a6faa9216))
* support monorepo without scope ([90a159e](https://github.com/christophehurpeau/pob/commit/90a159eacebeefbf5a0b598a83a7f3680b6e6ab9))





# [5.17.0](https://github.com/christophehurpeau/pob/compare/pob@5.16.0...pob@5.17.0) (2020-06-28)


### Bug Fixes

* ensure right filename passed to prettier ([c0941f0](https://github.com/christophehurpeau/pob/commit/c0941f0669b54f29e1e230288123247bf96b4a06))
* eslint config for pob eslint monorepo ([bfbfbe4](https://github.com/christophehurpeau/pob/commit/bfbfbe48a19aa0a6d8e91cade821ee606bc9f7ed))
* formatJson ([00102fd](https://github.com/christophehurpeau/pob/commit/00102fd1ae63470082baa3e0738e6b251ceb2492))
* formatJson ([2a79a31](https://github.com/christophehurpeau/pob/commit/2a79a3192849f2d0edb6d7b9e01e970a8bd6238a))
* settings false value ([4596444](https://github.com/christophehurpeau/pob/commit/459644492a82511b0f9fe46d51ba9a4594743837))
* when settings not defined in eslint config ([a7be844](https://github.com/christophehurpeau/pob/commit/a7be844ada17437a119f2cd8d972559d89d4037a))


### Features

* add option enableSrcResolver for apps ([c3f1ff7](https://github.com/christophehurpeau/pob/commit/c3f1ff7d9404a7f5dd8b9fc023445e4683347239))
* drop circleci and travisci ([53beb5c](https://github.com/christophehurpeau/pob/commit/53beb5c65ba681c9f8f0d56dea80b1f93e2217e3))
* monorepo doc ([bac17fc](https://github.com/christophehurpeau/pob/commit/bac17fcc01b32e6abfc5364a80f7776a7efabf57))
* remove david-dm ([5e432d6](https://github.com/christophehurpeau/pob/commit/5e432d65d1067e5196a6ecb75a02a17c830431ca))





# [5.16.0](https://github.com/christophehurpeau/pob/compare/pob@5.15.0...pob@5.16.0) (2020-06-04)


### Features

* add build 14.x in required status checks ([fca76e0](https://github.com/christophehurpeau/pob/commit/fca76e009ebde991ef00062de3bd99219a333321))
* improve eslint global ([abef47a](https://github.com/christophehurpeau/pob/commit/abef47a0a3506d74bdb3381f39c417811a65676c))





# [5.15.0](https://github.com/christophehurpeau/pob/compare/pob@5.14.0...pob@5.15.0) (2020-05-23)


### Features

* github action reenable repository-check-dirty ([e691a49](https://github.com/christophehurpeau/pob/commit/e691a4949c539b58a2c79f746f7dd45440ef6ca4))
* postbuild generate doc ([157221d](https://github.com/christophehurpeau/pob/commit/157221da642c1af6b9d767483dc8586fe113a540))
* update minor and patch dependencies ([00cbca6](https://github.com/christophehurpeau/pob/commit/00cbca614bafde4e2d4211b0a180b1a1f6adf40e))





# [5.14.0](https://github.com/christophehurpeau/pob/compare/pob@5.13.0...pob@5.14.0) (2020-05-23)


### Bug Fixes

* no js files present in root when package support no node ([a367a60](https://github.com/christophehurpeau/pob/commit/a367a600e8ed2ff53eaedf568a4837e51b2e4ed2))
* tsconfig.build.json not present for some reason ([94c9b56](https://github.com/christophehurpeau/pob/commit/94c9b5690e33b9feba06f74a649fc0ddf18b1333))


### Features

* add checks script ([7cca036](https://github.com/christophehurpeau/pob/commit/7cca036e2a08fdb96ffb935590d9ae9e404945c9))





# [5.13.0](https://github.com/christophehurpeau/pob/compare/pob@5.12.0...pob@5.13.0) (2020-05-22)


### Bug Fixes

* better typescript app monorepo support ([a71a093](https://github.com/christophehurpeau/pob/commit/a71a093275d0ecef3d6a4cdc9018ede27ac20c2d))


### Features

* set prettier config trailingComma to all ([55631ca](https://github.com/christophehurpeau/pob/commit/55631ca2dfd63c5086af1ac84198bc46e389b301))
* use dlx version of pnpify ([3f48cfb](https://github.com/christophehurpeau/pob/commit/3f48cfb925b577374377c9d348e9c1b384430eaa))





# [5.12.0](https://github.com/christophehurpeau/pob/compare/pob@5.11.0...pob@5.12.0) (2020-05-08)


### Bug Fixes

* global eslint ([fcceb80](https://github.com/christophehurpeau/pob/commit/fcceb80834aff09817ec07c38deb668a76adc5a7))


### Features

* jsx is not the same as with react ([c211a94](https://github.com/christophehurpeau/pob/commit/c211a9406046b615d7dd7444ff7edd4a2257b9a2))





# [5.11.0](https://github.com/christophehurpeau/pob/compare/pob@5.10.1...pob@5.11.0) (2020-05-02)


### Bug Fixes

* always add @pob/commitlint-config in devdeps ([543a689](https://github.com/christophehurpeau/pob/commit/543a689c468396b569d8c8f4ee86c89575c0cc18))
* delete build:definitions script in apps ([3c86ef0](https://github.com/christophehurpeau/pob/commit/3c86ef010df66af11e03b5a612a49448dc6137d9))
* for when pobConfig doesnt exists yet ([7926e6e](https://github.com/christophehurpeau/pob/commit/7926e6ed405c0c5db77017440700e8ef1e0a692e))
* jest override ([c084d45](https://github.com/christophehurpeau/pob/commit/c084d4505ab90f7ed2da3f142849091e12db2b0a))
* lint *.js only in root or babel projets ([d0e8dc8](https://github.com/christophehurpeau/pob/commit/d0e8dc886a8beae793cf0be7a7acf2476ebd7a7c))
* only run pnpify on yarn 2 ([bdb8ced](https://github.com/christophehurpeau/pob/commit/bdb8ced5b29e515470fd2837b58b1dfdd977584f))
* use yarn to publish with yarn 2 ([4ab2343](https://github.com/christophehurpeau/pob/commit/4ab2343e1530c23d8e967e41f3559dddc5008cf0))
* write root eslintrc config ([a7625cb](https://github.com/christophehurpeau/pob/commit/a7625cb44aaaf7bd2c492912b96d412b66cb7115))
* yarn dependencies ([2848995](https://github.com/christophehurpeau/pob/commit/28489957398a5d91913b513e3619adf77066d162))
* **deps:** update dependency prettier to v2.0.3 ([#509](https://github.com/christophehurpeau/pob/issues/509)) ([740be36](https://github.com/christophehurpeau/pob/commit/740be36db0f5907e0134d3a6c8264882648dfd97))
* **deps:** update dependency prettier to v2.0.4 ([#511](https://github.com/christophehurpeau/pob/issues/511)) ([2ba8888](https://github.com/christophehurpeau/pob/commit/2ba888816e299a75977a2d3c26de145b159abc05))
* **deps:** update dependency prettier to v2.0.5 ([#538](https://github.com/christophehurpeau/pob/issues/538)) ([f43fc5f](https://github.com/christophehurpeau/pob/commit/f43fc5f129171739f6c556a59be646e35bbb739f))
* yarn 2 eslint devdeps ([7618b7d](https://github.com/christophehurpeau/pob/commit/7618b7dbf08926e8c58e4d6446f3ada3849beff9))


### Features

* add ignoreChanges in lerna config ([07e3e64](https://github.com/christophehurpeau/pob/commit/07e3e6479d85f8e3fa0c8a4ce9d920056ecf53c6))
* dont add eslint config in lib if same as root ([3163101](https://github.com/christophehurpeau/pob/commit/3163101cfed63f0e49fe6af9ee2a779177fce28d))
* root vs src eslint ([eeb6b29](https://github.com/christophehurpeau/pob/commit/eeb6b29b6b87ca6bad08ccdaf935a093a57fcdbe))
* run command to update yarn ([004a6be](https://github.com/christophehurpeau/pob/commit/004a6bec6e2e42ab6407c81c6fcb3c174c71a188))
* update node 10 image for circleci ([a77a850](https://github.com/christophehurpeau/pob/commit/a77a85094860a92a30701102d77b1eafff57df54))
* update protection branch ([bbd44c8](https://github.com/christophehurpeau/pob/commit/bbd44c8314c672812cec6d15725cbf9cd69c3747))
* use node 14 instead of 13 ([b597253](https://github.com/christophehurpeau/pob/commit/b597253d7ee91731a91338d89361fd00b3ec7464))





## [5.10.1](https://github.com/christophehurpeau/pob/compare/pob@5.10.0...pob@5.10.1) (2020-04-05)

**Note:** Version bump only for package pob





# [5.10.0](https://github.com/christophehurpeau/pob/compare/pob@5.9.1...pob@5.10.0) (2020-04-05)


### Bug Fixes

* add install-state.gz in yarn 2 gitignore ([fb7fd11](https://github.com/christophehurpeau/pob/commit/fb7fd1179a808733590a496bf61ec41a4393abc6))
* add yarn2 files in npmignore ([d277ba3](https://github.com/christophehurpeau/pob/commit/d277ba3816194e5c1e0f2edf23b23448e37055c5))
* author error when package.json does not exists ([8fe4a3c](https://github.com/christophehurpeau/pob/commit/8fe4a3ce8e1ad2317f74d0e6c43ab748be6a6c12))
* missing devdep eslint-import-resolver-node for yarn 2 ([0f36bb2](https://github.com/christophehurpeau/pob/commit/0f36bb28643ce87e83128b6dd86537766699c729))
* package error when package.json does not exists ([cb4f3d9](https://github.com/christophehurpeau/pob/commit/cb4f3d9b9175909e5a424fb5f57509b6c0fc0163))


### Features

* add bin as potential lint directory ([29ff56b](https://github.com/christophehurpeau/pob/commit/29ff56b7c06d2b1cb488de6c2553c24be47dd382))





## [5.9.1](https://github.com/christophehurpeau/pob/compare/pob@5.9.0...pob@5.9.1) (2020-04-05)

**Note:** Version bump only for package pob





# [5.9.0](https://github.com/christophehurpeau/pob/compare/pob@5.8.3...pob@5.9.0) (2020-04-05)


### Bug Fixes

* add @pob/commitlint-config in devdep for yarn2 packages ([52531c5](https://github.com/christophehurpeau/pob/commit/52531c56e1b98821391a950724019c18447193de))
* create husky template ([fcfd946](https://github.com/christophehurpeau/pob/commit/fcfd946aa818cf0decc3adbbb3a753ea2027d892))
* **deps:** update dependency gh-got to v9 ([#444](https://github.com/christophehurpeau/pob/issues/444)) ([c5a5a53](https://github.com/christophehurpeau/pob/commit/c5a5a534feba0b07359711a483b50bd8b88827c3))
* **deps:** update dependency prettier to v2 ([#480](https://github.com/christophehurpeau/pob/issues/480)) ([9a55c81](https://github.com/christophehurpeau/pob/commit/9a55c81a795255674bbe42cfb82845511d724d9e))
* add typescript as devdep in lerna packages for yarn 2 ([9887f41](https://github.com/christophehurpeau/pob/commit/9887f413f5c183a853425b7f2b72d6ea861f77ac))
* dont use mem fs to check if yarnrc.yml exists ([56f6dde](https://github.com/christophehurpeau/pob/commit/56f6ddea1600950b5320ca07cb756ccb88ffc8ab))
* fix command pnpify ([763ee3e](https://github.com/christophehurpeau/pob/commit/763ee3e17886984d0362d92b233660a31c2c8623))
* github action template newline ([#451](https://github.com/christophehurpeau/pob/issues/451)) ([e01d90c](https://github.com/christophehurpeau/pob/commit/e01d90cc1860757e00b9443fa8d457f76bc41392))
* only add .yarn/.gitignore for yarn 2 ([c414da4](https://github.com/christophehurpeau/pob/commit/c414da4509c4de9ac2dfa49fcfc67c621c8015f2))
* pkg.scripts not always defined ([ed43bb2](https://github.com/christophehurpeau/pob/commit/ed43bb20d1e374d4b5679eb3df6ef9fe244e2953))
* run yarn install when config fails to load ([0f07f31](https://github.com/christophehurpeau/pob/commit/0f07f3155f54b80902d4d172970959ce2e9b8d7a))
* yarn install to work on both yarn 1 and yarn 2 ([fef2d2a](https://github.com/christophehurpeau/pob/commit/fef2d2a8bbe9557f2708cb9ee6f1867e6ccba7f4))


### Features

* add checks scripts support ([#450](https://github.com/christophehurpeau/pob/issues/450)) ([32254e8](https://github.com/christophehurpeau/pob/commit/32254e839a3de96518abcdc635843aa455577e08))
* add nextjs generator ([241f9fb](https://github.com/christophehurpeau/pob/commit/241f9fbc1cb4a7cc66cd8dc7b652913b30c32ebb))
* move npmignore to its own generator ([c3bb4cd](https://github.com/christophehurpeau/pob/commit/c3bb4cd457744e15d5c17c17f87ddc9dfe0ecd52))
* print version ([84b4108](https://github.com/christophehurpeau/pob/commit/84b41082285e0da97bc184835787760e28311ccb))
* rename confising type to project ([787b7e6](https://github.com/christophehurpeau/pob/commit/787b7e6429e0a2681b585e7b8f0fbc7fbe62d0e7))
* update actions/checkout to v2 ([81dfba4](https://github.com/christophehurpeau/pob/commit/81dfba469fbe8a8435788d2279baffad99819e36))
* update next gitignore config ([33c0760](https://github.com/christophehurpeau/pob/commit/33c0760824c586f6ca12fa43b0bc29cdb7c08a15))
* update node versions in circleci ([cf5d76d](https://github.com/christophehurpeau/pob/commit/cf5d76de5990b82cfff32a7a31e183c260b1453f))
* update pob eslint config ([#466](https://github.com/christophehurpeau/pob/issues/466)) ([fefb4a7](https://github.com/christophehurpeau/pob/commit/fefb4a71a77029c20bf833a5a23668a3174a7c79))
* yarn generator for yarn 2 and fixes for yarn 2 ([1ff23bb](https://github.com/christophehurpeau/pob/commit/1ff23bbf03e9d068448ef220992bb6271368797a))





## [5.8.3](https://github.com/christophehurpeau/pob/compare/pob@5.8.2...pob@5.8.3) (2020-02-13)

**Note:** Version bump only for package pob





## [5.8.2](https://github.com/christophehurpeau/pob/compare/pob@5.8.1...pob@5.8.2) (2020-02-12)


### Bug Fixes

* repo name based on pkg name ([b26974c](https://github.com/christophehurpeau/pob/commit/b26974c5ad9262afc5d7d46756ee6749b62490e7))





## [5.8.1](https://github.com/christophehurpeau/pob/compare/pob@5.8.0...pob@5.8.1) (2020-02-07)


### Bug Fixes

* dont use cross-env in yarn 2 ([5c434e6](https://github.com/christophehurpeau/pob/commit/5c434e6a1b62f4f6f4aa69b71048e072f8120af1))





# [5.8.0](https://github.com/christophehurpeau/pob/compare/pob@5.7.0...pob@5.8.0) (2020-02-07)


### Features

* run prettier on README.md ([2b43ba0](https://github.com/christophehurpeau/pob/commit/2b43ba0c07dfea9f991d88af9daf7b852853a4fa))





# [5.7.0](https://github.com/christophehurpeau/pob/compare/pob@5.6.0...pob@5.7.0) (2020-02-07)


### Features

* @pob/commitlint-config ([9f25dc0](https://github.com/christophehurpeau/pob/commit/9f25dc055bb811103c2b38d25dd7361991116710))





# [5.6.0](https://github.com/christophehurpeau/pob/compare/pob@5.5.1...pob@5.6.0) (2020-02-07)


### Features

* drop @pob/version ([9434645](https://github.com/christophehurpeau/pob/commit/943464578db5ad52c2d446e55bd1d8e49ee0e768))





## [5.5.1](https://github.com/christophehurpeau/pob/compare/pob@5.5.0...pob@5.5.1) (2020-02-07)

**Note:** Version bump only for package pob





# [5.5.0](https://github.com/christophehurpeau/pob/compare/pob@5.4.3...pob@5.5.0) (2020-02-07)


### Bug Fixes

* format json without parser option ([765bfcf](https://github.com/christophehurpeau/pob/commit/765bfcfd70e90c208d8c6e95d5f27c477ace2328))


### Features

* add eslint peerdeps for yarn 2 ([3f062fd](https://github.com/christophehurpeau/pob/commit/3f062fdf32611a4536f2ae75006094c509212c34))
* eslint monorepo config ([d962a0e](https://github.com/christophehurpeau/pob/commit/d962a0e158001d039d72a7f1bababd699c782d58))
* improve ci config ([ae962d2](https://github.com/christophehurpeau/pob/commit/ae962d28f981924d968d7841dc7ea5b599ec2601))
* monorepo eslint ([7fcf874](https://github.com/christophehurpeau/pob/commit/7fcf87491cf92231fed13b65fc8e1a19b5ec79aa))
* remame monorepo package name ([566e842](https://github.com/christophehurpeau/pob/commit/566e842f1cf4ac8a15a8fc304ef2ed42f8ceb055))
* update eslint pob config packages ([a8a808b](https://github.com/christophehurpeau/pob/commit/a8a808bedd34983165f981d069af59bdbf5487e2))
* update node in ci template ([b4f4b8b](https://github.com/christophehurpeau/pob/commit/b4f4b8bb70b85954453788bd268eead26d179f1a))
* when yarn 2, remove circleci config and use yarn install immutable ([a680608](https://github.com/christophehurpeau/pob/commit/a6806083542d0567ca5e532f710b44e44c73d00f))





## [5.4.3](https://github.com/christophehurpeau/pob/compare/pob@5.4.2...pob@5.4.3) (2020-02-04)

**Note:** Version bump only for package pob





## [5.4.2](https://github.com/christophehurpeau/pob/compare/pob@5.4.1...pob@5.4.2) (2020-02-02)

**Note:** Version bump only for package pob





## [5.4.1](https://github.com/christophehurpeau/pob/compare/pob@5.4.0...pob@5.4.1) (2020-02-02)

**Note:** Version bump only for package pob





# [5.4.0](https://github.com/christophehurpeau/pob/compare/pob@5.3.0...pob@5.4.0) (2020-02-02)


### Bug Fixes

* **pob:** use sortPkg in package utils ([2dc4a7d](https://github.com/christophehurpeau/pob/commit/2dc4a7d475e79247965e8e5020595f1cdf36a3c5))
* comma in tsconfig.build.json ([a4ed181](https://github.com/christophehurpeau/pob/commit/a4ed1814e07a2b4cf59deed1109d77fd7a80db86))


### Features

* add sort-object and sort-pkg ([6bf2cc9](https://github.com/christophehurpeau/pob/commit/6bf2cc9f1b9996d1c3016efcf9c605d4f3e22712))
* husky 4 ([94b6a3c](https://github.com/christophehurpeau/pob/commit/94b6a3c65429625deadaef5d24f871c56fd4bbd8))
* update dependencies ([6b50d85](https://github.com/christophehurpeau/pob/commit/6b50d85e261efae67c33997ba79c9b9004327f15))
* update eslint configs ([2add77e](https://github.com/christophehurpeau/pob/commit/2add77e6fa5d81065cec87007ae54b22921de3c5))
* use tsconfig.doc.json to pass arguments to typedoc ([2adfee9](https://github.com/christophehurpeau/pob/commit/2adfee9ad4a5aab85ad73da41b870225a0150ac6))





# [5.3.0](https://github.com/christophehurpeau/pob/compare/pob@5.2.0...pob@5.3.0) (2019-12-29)


### Bug Fixes

* remove duplicated yarn-error.log delete ([e357d9e](https://github.com/christophehurpeau/pob/commit/e357d9e6e8f44d1a8c71f001b8d55658431cec5b))


### Features

* update minor dependencies ([6c02a4d](https://github.com/christophehurpeau/pob/commit/6c02a4d9129c9913895d058665733edd9471306b))
* update semver dependencies ([d345b7f](https://github.com/christophehurpeau/pob/commit/d345b7fdd002a67e289953be3e9217f1aa82d55d))





# [5.2.0](https://github.com/christophehurpeau/pob/compare/pob@5.1.1...pob@5.2.0) (2019-12-16)


### Features

* update minor dependencies ([2177d37](https://github.com/christophehurpeau/pob/commit/2177d37e9040a35f09dfcfd974692cd60e78e086))





## [5.1.1](https://github.com/christophehurpeau/pob/compare/pob@5.1.0...pob@5.1.1) (2019-12-15)

**Note:** Version bump only for package pob





# [5.1.0](https://github.com/christophehurpeau/pob/compare/pob@5.0.3...pob@5.1.0) (2019-12-15)


### Bug Fixes

* apps with typescript ([088f862](https://github.com/christophehurpeau/pob/commit/088f862c979aa12c78348724472b11ce7a12d89d))
* entry template ([338e749](https://github.com/christophehurpeau/pob/commit/338e74948443807f3717e5cf06b581db0dd6d955))
* monorepoPackageNames.forEach on non ts repo ([1b24c62](https://github.com/christophehurpeau/pob/commit/1b24c623b262de86ff3a140dc44d5ee42a641323))
* tsconfig build config ([b9a1aac](https://github.com/christophehurpeau/pob/commit/b9a1aac8ee742c0975bacb0a6acd64f643b74181))


### Features

* use const in entry point ([3cb3a25](https://github.com/christophehurpeau/pob/commit/3cb3a253f3594aa99d6650b2bb451933f0d84c01))





## [5.0.3](https://github.com/christophehurpeau/pob/compare/pob@5.0.2...pob@5.0.3) (2019-12-14)

**Note:** Version bump only for package pob





## [5.0.2](https://github.com/christophehurpeau/pob/compare/pob@5.0.1...pob@5.0.2) (2019-12-14)


### Bug Fixes

* gitignore withBabel option ([2a73afb](https://github.com/christophehurpeau/pob/commit/2a73afb058e9b50c0e82947a03f37a21758bb824))
* remove lerna suffix in github ([3e17992](https://github.com/christophehurpeau/pob/commit/3e1799221a60a48745fb869291bdaa2e5fe6a9a6))





## [5.0.1](https://github.com/christophehurpeau/pob/compare/pob@5.0.0...pob@5.0.1) (2019-12-14)


### Bug Fixes

* add use strict in lint-staged config template ([7cce912](https://github.com/christophehurpeau/pob/commit/7cce912b5fa96428112111ce9721cb4c97f4495f))





# [5.0.0](https://github.com/christophehurpeau/pob/compare/pob@4.37.5...pob@5.0.0) (2019-12-13)


### Bug Fixes

* when pkg.pob doesnt exists ([0e640ef](https://github.com/christophehurpeau/pob/commit/0e640ef2b7397d0df646191208a94332ae65dc00))
* **deps:** update dependency update-notifier to v4 ([#363](https://github.com/christophehurpeau/pob/issues/363)) ([0c12671](https://github.com/christophehurpeau/pob/commit/0c1267166078a99f2cf0a83b90806a45bee53b7f))
* package path ([aa6dcbb](https://github.com/christophehurpeau/pob/commit/aa6dcbb6944517791022b7321cd7c6cd8f9364fe))
* require min node 8 version to 8.9 ([ba50c8f](https://github.com/christophehurpeau/pob/commit/ba50c8f663dea3a3307167b63d6ccafb1240229e))


### Features

* add nullish-coalescing-operator and optional-chaining ([fca6e0b](https://github.com/christophehurpeau/pob/commit/fca6e0b6ddfd5b5851134fa0cdbb1eb56930c8d4))
* fix tsconfig.json and improve scripts ([1699a01](https://github.com/christophehurpeau/pob/commit/1699a015fe072f72cf29709c5283e90f4db2d8cb))
* github workflow and improve npmignore/githubignore ([4141004](https://github.com/christophehurpeau/pob/commit/4141004e09f6e8f50b06ca01a13af684e68cd807))
* support scripts and migrations directories ([7e44dec](https://github.com/christophehurpeau/pob/commit/7e44decf62f5f664a06a9cbb87db51bea86dbac6))
* ts config use paths ([9833937](https://github.com/christophehurpeau/pob/commit/9833937af285b9e6e899db08d9df31516bb2fbc6))
* update node 12 in circleci template ([129b51f](https://github.com/christophehurpeau/pob/commit/129b51f2b9d0c9ec092cb2e2dc222a137115b2e1))
* update to got 10 ([7953f8f](https://github.com/christophehurpeau/pob/commit/7953f8ffb77822775ae1244c0c32b4fd3fe187f0))


### BREAKING CHANGES

* drop node 8





## [4.37.5](https://github.com/christophehurpeau/pob/compare/pob@4.37.4...pob@4.37.5) (2019-09-14)


### Bug Fixes

* remove error logs and yarn.lock inside monorepos ([ab94511](https://github.com/christophehurpeau/pob/commit/ab94511))





## [4.37.4](https://github.com/christophehurpeau/pob/compare/pob@4.37.3...pob@4.37.4) (2019-09-13)

**Note:** Version bump only for package pob





## [4.37.3](https://github.com/christophehurpeau/pob/compare/pob@4.37.2...pob@4.37.3) (2019-09-13)

**Note:** Version bump only for package pob





## [4.37.2](https://github.com/christophehurpeau/pob/compare/pob@4.37.1...pob@4.37.2) (2019-09-13)


### Bug Fixes

* update to node 12.10 in circleci template ([f7a0d44](https://github.com/christophehurpeau/pob/commit/f7a0d44))





## [4.37.1](https://github.com/christophehurpeau/pob/compare/pob@4.37.0...pob@4.37.1) (2019-09-13)

**Note:** Version bump only for package pob





# [4.37.0](https://github.com/christophehurpeau/pob/compare/pob@4.35.0...pob@4.37.0) (2019-09-13)


### Bug Fixes

* author url in package ([b838c43](https://github.com/christophehurpeau/pob/commit/b838c43))
* config from pob in package ([1ab4697](https://github.com/christophehurpeau/pob/commit/1ab4697))
* pob fixes ([7cf9b35](https://github.com/christophehurpeau/pob/commit/7cf9b35))
* prefix, typescript, eslintignore ([f6ea134](https://github.com/christophehurpeau/pob/commit/f6ea134))
* self update ([02173ba](https://github.com/christophehurpeau/pob/commit/02173ba))
* update node 12 ([d806ea4](https://github.com/christophehurpeau/pob/commit/d806ea4))
* **deps:** update dependency findup-sync to v4 ([#244](https://github.com/christophehurpeau/pob/issues/244)) ([493fee9](https://github.com/christophehurpeau/pob/commit/493fee9))


### Features

* update pob eslint config ([6e00b7a](https://github.com/christophehurpeau/pob/commit/6e00b7a))





# [4.36.0](https://github.com/christophehurpeau/pob/compare/pob@4.35.0...pob@4.36.0) (2019-08-30)


### Bug Fixes

* author url in package ([b838c43](https://github.com/christophehurpeau/pob/commit/b838c43))
* config from pob in package ([1ab4697](https://github.com/christophehurpeau/pob/commit/1ab4697))
* pob fixes ([7cf9b35](https://github.com/christophehurpeau/pob/commit/7cf9b35))
* self update ([02173ba](https://github.com/christophehurpeau/pob/commit/02173ba))
* update node 12 ([d806ea4](https://github.com/christophehurpeau/pob/commit/d806ea4))
* **deps:** update dependency findup-sync to v4 ([#244](https://github.com/christophehurpeau/pob/issues/244)) ([493fee9](https://github.com/christophehurpeau/pob/commit/493fee9))


### Features

* update pob eslint config ([6e00b7a](https://github.com/christophehurpeau/pob/commit/6e00b7a))





# [4.35.0](https://github.com/christophehurpeau/pob/compare/pob@4.34.0...pob@4.35.0) (2019-08-29)


### Bug Fixes

* remove build definitions for apps ([8642fe6](https://github.com/christophehurpeau/pob/commit/8642fe6))


### Features

* @pob/repo-config ([95f61c4](https://github.com/christophehurpeau/pob/commit/95f61c4))
* workspaces for scoped packages ([c85fd52](https://github.com/christophehurpeau/pob/commit/c85fd52))





# [4.34.0](https://github.com/christophehurpeau/pob/compare/pob@4.33.2...pob@4.34.0) (2019-07-28)


### Features

* add node app with babel generator ([7992b82](https://github.com/christophehurpeau/pob/commit/7992b82))





## [4.33.2](https://github.com/christophehurpeau/pob/compare/pob@4.33.1...pob@4.33.2) (2019-07-27)

**Note:** Version bump only for package pob





## [4.33.1](https://github.com/christophehurpeau/pob/compare/pob@4.33.0...pob@4.33.1) (2019-07-27)


### Bug Fixes

* babel generator babelEnvs can be undefined ([c6ab93b](https://github.com/christophehurpeau/pob/commit/c6ab93b))
* babel generator when pob not fully in package.json ([4b75887](https://github.com/christophehurpeau/pob/commit/4b75887))





# [4.33.0](https://github.com/christophehurpeau/pob/compare/pob@4.32.1...pob@4.33.0) (2019-07-27)


### Bug Fixes

* babel option in format-lint ([ec1d6ab](https://github.com/christophehurpeau/pob/commit/ec1d6ab))
* remove debug console.log in git generator ([bf82209](https://github.com/christophehurpeau/pob/commit/bf82209))


### Features

* move babelEnvs and entries to package.json ([9aa1966](https://github.com/christophehurpeau/pob/commit/9aa1966))





## [4.32.1](https://github.com/christophehurpeau/pob/compare/pob@4.32.0...pob@4.32.1) (2019-07-12)

**Note:** Version bump only for package pob





# [4.32.0](https://github.com/christophehurpeau/pob/compare/pob@4.31.0...pob@4.32.0) (2019-07-12)


### Bug Fixes

* typescript config build when not composite ([2ad691e](https://github.com/christophehurpeau/pob/commit/2ad691e))


### Features

* add @pob/version for future use ([3b74e5b](https://github.com/christophehurpeau/pob/commit/3b74e5b))





# [4.31.0](https://github.com/christophehurpeau/pob/compare/pob@4.30.0...pob@4.31.0) (2019-07-12)


### Bug Fixes

* eslint issues ([651d057](https://github.com/christophehurpeau/pob/commit/651d057))
* **deps:** update dependency update-notifier to v3 ([#209](https://github.com/christophehurpeau/pob/issues/209)) ([88cf2f8](https://github.com/christophehurpeau/pob/commit/88cf2f8))
* **deps:** update dependency yeoman-generator to v4 ([#206](https://github.com/christophehurpeau/pob/issues/206)) ([f563841](https://github.com/christophehurpeau/pob/commit/f563841))
* lerna package sort ([5632342](https://github.com/christophehurpeau/pob/commit/5632342))
* missing husky + old-deps in monorepo ([a349c52](https://github.com/christophehurpeau/pob/commit/a349c52))
* on doesnt exists ([52eaf76](https://github.com/christophehurpeau/pob/commit/52eaf76))
* **deps:** update dependency yeoman-generator to v3 ([#9](https://github.com/christophehurpeau/pob/issues/9)) ([44d34a1](https://github.com/christophehurpeau/pob/commit/44d34a1))
* some issues in generators ([23372c9](https://github.com/christophehurpeau/pob/commit/23372c9))


### Features

* faster jest tests when node only ([7dcd56f](https://github.com/christophehurpeau/pob/commit/7dcd56f))
* update node versions in circleci template ([ceb6ddf](https://github.com/christophehurpeau/pob/commit/ceb6ddf))
* update to node 12.6 ([4336e8a](https://github.com/christophehurpeau/pob/commit/4336e8a))
* use new lerna option create-release=github ([e61e9b7](https://github.com/christophehurpeau/pob/commit/e61e9b7))





# [4.30.0](https://github.com/christophehurpeau/pob/compare/pob@4.29.4...pob@4.30.0) (2019-05-01)


### Features

* add parserOptions for typescript eslint plugin ([ac959e4](https://github.com/christophehurpeau/pob/commit/ac959e4))
* update node 11 in circleci template ([2baf095](https://github.com/christophehurpeau/pob/commit/2baf095))
* update node 8 in circleci template ([ea8acaa](https://github.com/christophehurpeau/pob/commit/ea8acaa))





## [4.29.4](https://github.com/christophehurpeau/pob/compare/pob@4.29.3...pob@4.29.4) (2019-04-29)

**Note:** Version bump only for package pob





## [4.29.3](https://github.com/christophehurpeau/pob/compare/pob@4.29.2...pob@4.29.3) (2019-04-26)


### Bug Fixes

* format-lint not in lerna ([8822e07](https://github.com/christophehurpeau/pob/commit/8822e07))





## [4.29.2](https://github.com/christophehurpeau/pob/compare/pob@4.29.1...pob@4.29.2) (2019-04-20)


### Bug Fixes

* ignore tsbuildinfo ([9b26f6b](https://github.com/christophehurpeau/pob/commit/9b26f6b))





## [4.29.1](https://github.com/christophehurpeau/pob/compare/pob@4.29.0...pob@4.29.1) (2019-04-20)


### Bug Fixes

* yarn needs two -- ([14fcf20](https://github.com/christophehurpeau/pob/commit/14fcf20))





# [4.29.0](https://github.com/christophehurpeau/pob/compare/pob@4.28.0...pob@4.29.0) (2019-04-20)


### Features

* add --no-clean ([ed52c11](https://github.com/christophehurpeau/pob/commit/ed52c11))





# [4.28.0](https://github.com/christophehurpeau/pob/compare/pob@4.27.0...pob@4.28.0) (2019-04-19)


### Bug Fixes

* path tsbuildinfo ([18251de](https://github.com/christophehurpeau/pob/commit/18251de))
* **deps:** update dependency github-username to v5 ([#172](https://github.com/christophehurpeau/pob/issues/172)) ([00eeb2f](https://github.com/christophehurpeau/pob/commit/00eeb2f))


### Features

* **deps:** update dependency prettier to v1.17.0 ([#170](https://github.com/christophehurpeau/pob/issues/170)) ([2c36033](https://github.com/christophehurpeau/pob/commit/2c36033))
* update typescript project ([346ae08](https://github.com/christophehurpeau/pob/commit/346ae08))





# [4.27.0](https://github.com/christophehurpeau/pob/compare/pob@4.26.0...pob@4.27.0) (2019-04-05)


### Features

* update eslint config pob ([9d6980d](https://github.com/christophehurpeau/pob/commit/9d6980d))





# [4.26.0](https://github.com/christophehurpeau/pob/compare/pob@4.25.2...pob@4.26.0) (2019-04-05)


### Features

* self pob ([79da71e](https://github.com/christophehurpeau/pob/commit/79da71e))
* update eslint pob config ([14e5df1](https://github.com/christophehurpeau/pob/commit/14e5df1))





## [4.25.2](https://github.com/christophehurpeau/pob/compare/pob@4.25.1...pob@4.25.2) (2019-04-05)

**Note:** Version bump only for package pob





## [4.25.1](https://github.com/christophehurpeau/pob/compare/pob@4.25.0...pob@4.25.1) (2019-04-05)

**Note:** Version bump only for package pob





# [4.25.0](https://github.com/christophehurpeau/pob/compare/pob@4.24.0...pob@4.25.0) (2019-04-05)


### Bug Fixes

* tsconfig comma ([7e8e4b5](https://github.com/christophehurpeau/pob/commit/7e8e4b5))


### Features

* add app pobpack and other ([b2ab40c](https://github.com/christophehurpeau/pob/commit/b2ab40c))
* lerna dont lint or build everything on release ([1ab5b78](https://github.com/christophehurpeau/pob/commit/1ab5b78))
* update ci node to 11.13 ([bc27295](https://github.com/christophehurpeau/pob/commit/bc27295))
* update deps ([aa5d8aa](https://github.com/christophehurpeau/pob/commit/aa5d8aa))





# [4.24.0](https://github.com/christophehurpeau/pob/compare/pob@4.23.1...pob@4.24.0) (2019-03-21)


### Features

* remove ts-jest and standard ([41b98c4](https://github.com/christophehurpeau/pob/commit/41b98c4))
* update circleci config node 11.11 ([80a7072](https://github.com/christophehurpeau/pob/commit/80a7072))
* update update node 11 to 11.12 ([cd32b80](https://github.com/christophehurpeau/pob/commit/cd32b80))





## [4.23.1](https://github.com/christophehurpeau/pob/compare/pob@4.23.0...pob@4.23.1) (2019-03-09)


### Bug Fixes

* enableRenovateConfig ([6d6c349](https://github.com/christophehurpeau/pob/commit/6d6c349))
* pkg.description lerna ([79199d8](https://github.com/christophehurpeau/pob/commit/79199d8))





# [4.23.0](https://github.com/christophehurpeau/pob/compare/pob@4.22.1...pob@4.23.0) (2019-03-09)


### Bug Fixes

* fallback when config is old or doesnt exits ([3dce85f](https://github.com/christophehurpeau/pob/commit/3dce85f))
* fallback when package.repository.directory doesnt exists ([f5d7807](https://github.com/christophehurpeau/pob/commit/f5d7807))
* paths gitignore false ([d956a9a](https://github.com/christophehurpeau/pob/commit/d956a9a))
* remove prepublishOnly and pob-release dep in lerna ([c950ae8](https://github.com/christophehurpeau/pob/commit/c950ae8))
* use HUSKY_GIT_PARAMS ([f73e350](https://github.com/christophehurpeau/pob/commit/f73e350))


### Features

* add @pob/renovate-config ([548a6a4](https://github.com/christophehurpeau/pob/commit/548a6a4))
* add plugin babel-plugin-transform-builtins ([c43ec93](https://github.com/christophehurpeau/pob/commit/c43ec93))
* enable no sideEffects by default ([2c2d146](https://github.com/christophehurpeau/pob/commit/2c2d146))
* improve app generator and tsconfig ([c3f7058](https://github.com/christophehurpeau/pob/commit/c3f7058))
* support orniganisations ([d6284f5](https://github.com/christophehurpeau/pob/commit/d6284f5))
* use @pob/eslint-config* ([f130afb](https://github.com/christophehurpeau/pob/commit/f130afb))





## [4.22.1](https://github.com/christophehurpeau/pob/compare/pob@4.22.0...pob@4.22.1) (2019-02-23)


### Bug Fixes

* avoid issues with yarn-update-lock running twice when both package.json and yarn.lock are modified ([53d10b7](https://github.com/christophehurpeau/pob/commit/53d10b7))
* run preversion at the end instead of just build ([70fdfbe](https://github.com/christophehurpeau/pob/commit/70fdfbe))
* try/catch parse error eslint config ([09c7432](https://github.com/christophehurpeau/pob/commit/09c7432))
* typedoc gitRevision ([401dcb8](https://github.com/christophehurpeau/pob/commit/401dcb8))





# [4.22.0](https://github.com/christophehurpeau/pob/compare/pob@4.21.2...pob@4.22.0) (2019-02-17)


### Bug Fixes

* nojekyll for github pages ([b00cad8](https://github.com/christophehurpeau/pob/commit/b00cad8))
* run preversion at the end instead of just build ([9203d50](https://github.com/christophehurpeau/pob/commit/9203d50))


### Features

* reenable repository-check-dirty in ci ([42867d5](https://github.com/christophehurpeau/pob/commit/42867d5))





## [4.21.2](https://github.com/christophehurpeau/pob/compare/pob@4.21.1...pob@4.21.2) (2019-02-17)

**Note:** Version bump only for package pob





## [4.21.1](https://github.com/christophehurpeau/pob/compare/pob@4.21.0...pob@4.21.1) (2019-02-17)

**Note:** Version bump only for package pob





# [4.21.0](https://github.com/christophehurpeau/pob/compare/pob@4.20.1...pob@4.21.0) (2019-02-17)


### Bug Fixes

* david-dm svg url in lerna ([2e6b7dd](https://github.com/christophehurpeau/pob/commit/2e6b7dd))
* remove dependencyci ([c70acd8](https://github.com/christophehurpeau/pob/commit/c70acd8))
* special cases for eslint-config-pob ([97fb5e5](https://github.com/christophehurpeau/pob/commit/97fb5e5))


### Features

* remove clean script for non babel projets ([26b8754](https://github.com/christophehurpeau/pob/commit/26b8754))
* repository-check-dirty and custom coverage reporter ([f1f061d](https://github.com/christophehurpeau/pob/commit/f1f061d))





## [4.20.1](https://github.com/christophehurpeau/pob/compare/pob@4.20.0...pob@4.20.1) (2019-02-15)

**Note:** Version bump only for package pob





# [4.20.0](https://github.com/christophehurpeau/pob/compare/pob@4.19.1...pob@4.20.0) (2019-02-15)


### Bug Fixes

* issue when adding dependencies without existing ([81fa34a](https://github.com/christophehurpeau/pob/commit/81fa34a))


### Features

* support package.json repository.directory ([1a08b0c](https://github.com/christophehurpeau/pob/commit/1a08b0c))





## [4.19.1](https://github.com/christophehurpeau/pob/compare/pob@4.19.0...pob@4.19.1) (2019-02-11)


### Bug Fixes

* add yarn-update-lock in pob-dependencies ([f74096a](https://github.com/christophehurpeau/pob/commit/f74096a))





# [4.19.0](https://github.com/christophehurpeau/pob/compare/pob@4.18.0...pob@4.19.0) (2019-02-11)


### Features

* add yarn-update-lock in lint-staged ([baef244](https://github.com/christophehurpeau/pob/commit/baef244))





# [4.18.0](https://github.com/christophehurpeau/pob/compare/pob@4.17.1...pob@4.18.0) (2019-02-11)


### Bug Fixes

* add lib esnext for typing libs ([e15e444](https://github.com/christophehurpeau/pob/commit/e15e444))
* dont remove devDependency if has peerDependency ([169def7](https://github.com/christophehurpeau/pob/commit/169def7))
* generator issues with simple libs ([9ea7398](https://github.com/christophehurpeau/pob/commit/9ea7398))
* inLerna root ([318de25](https://github.com/christophehurpeau/pob/commit/318de25))
* pob-dependencies move eslint-plugin-react-hooks to devDeps ([6465300](https://github.com/christophehurpeau/pob/commit/6465300))
* preversion build has postbuild ([93e4dbe](https://github.com/christophehurpeau/pob/commit/93e4dbe))


### Features

* clean tsconfig.json ([47969cb](https://github.com/christophehurpeau/pob/commit/47969cb))
* tsconfig.json lib esnext ([be89e66](https://github.com/christophehurpeau/pob/commit/be89e66))
* update circleci node v11 to 11.9 ([7803e3c](https://github.com/christophehurpeau/pob/commit/7803e3c))





## [4.17.1](https://github.com/christophehurpeau/pob/compare/pob@4.17.0...pob@4.17.1) (2019-02-08)


### Bug Fixes

* enable github-release when publishing with lerna ([ede3f9b](https://github.com/christophehurpeau/pob/commit/ede3f9b))





# [4.17.0](https://github.com/christophehurpeau/pob/compare/pob@4.16.2...pob@4.17.0) (2019-02-08)


### Bug Fixes

* **deps:** update dependency prettier to v1.16.4 ([#88](https://github.com/christophehurpeau/pob/issues/88)) ([d33897a](https://github.com/christophehurpeau/pob/commit/d33897a))
* no need for babel-core since jest 24 ([92c6e6d](https://github.com/christophehurpeau/pob/commit/92c6e6d))


### Features

* enable github release ([39b3277](https://github.com/christophehurpeau/pob/commit/39b3277))





## [4.16.2](https://github.com/christophehurpeau/pob/compare/pob@4.16.1...pob@4.16.2) (2019-02-02)


### Bug Fixes

* add build:definitions script to check /lib/index.d.ts ([a8ebea0](https://github.com/christophehurpeau/pob/commit/a8ebea0))





## [4.16.1](https://github.com/christophehurpeau/pob/compare/pob@4.16.0...pob@4.16.1) (2019-02-02)


### Bug Fixes

* monorepo updateonly ([cd41bd3](https://github.com/christophehurpeau/pob/commit/cd41bd3))





# [4.16.0](https://github.com/christophehurpeau/pob/compare/pob@4.15.1...pob@4.16.0) (2019-02-02)


### Bug Fixes

* ignore dependencies for special packages ([da31e74](https://github.com/christophehurpeau/pob/commit/da31e74))
* **deps:** update dependency findup-sync to v3 ([#47](https://github.com/christophehurpeau/pob/issues/47)) ([225f264](https://github.com/christophehurpeau/pob/commit/225f264))
* **deps:** update dependency prettier to v1.16.0 ([#69](https://github.com/christophehurpeau/pob/issues/69)) ([ee9f224](https://github.com/christophehurpeau/pob/commit/ee9f224))
* **deps:** update dependency prettier to v1.16.3 ([#74](https://github.com/christophehurpeau/pob/issues/74)) ([3cd2969](https://github.com/christophehurpeau/pob/commit/3cd2969))


### Features

* add sideEffects in package sort ([6a42045](https://github.com/christophehurpeau/pob/commit/6a42045))
* monorepo generator ([3d7c353](https://github.com/christophehurpeau/pob/commit/3d7c353))
* typescript-eslint ([5650b3b](https://github.com/christophehurpeau/pob/commit/5650b3b))





## [4.15.1](https://github.com/christophehurpeau/pob/compare/pob@4.15.0...pob@4.15.1) (2018-12-23)

**Note:** Version bump only for package pob





# [4.15.0](https://github.com/christophehurpeau/pob/compare/pob@4.14.2...pob@4.15.0) (2018-12-21)


### Bug Fixes

* always use npm to publish with lerna ([2936a13](https://github.com/christophehurpeau/pob/commit/2936a13))


### Features

* add devPeerDependencies and move peerDep before deps ([685df3c](https://github.com/christophehurpeau/pob/commit/685df3c))
* support /browser import ([375ba5a](https://github.com/christophehurpeau/pob/commit/375ba5a))





## [4.14.2](https://github.com/christophehurpeau/pob/compare/pob@4.14.1...pob@4.14.2) (2018-12-16)

**Note:** Version bump only for package pob





## [4.14.1](https://github.com/christophehurpeau/pob/compare/pob@4.14.0...pob@4.14.1) (2018-12-16)

**Note:** Version bump only for package pob





# [4.14.0](https://github.com/christophehurpeau/pob/compare/pob@4.13.0...pob@4.14.0) (2018-12-15)


### Bug Fixes

* devDep always cleaned ([72e351a](https://github.com/christophehurpeau/pob/commit/72e351a))
* dont create src folder when no babel envs ([4a76c9c](https://github.com/christophehurpeau/pob/commit/4a76c9c))
* eslint babel-node when every env is for node ([081ec3b](https://github.com/christophehurpeau/pob/commit/081ec3b))
* main entry when no cjs format ([bf67291](https://github.com/christophehurpeau/pob/commit/bf67291))
* main es for non cjs formats ([cf3f046](https://github.com/christophehurpeau/pob/commit/cf3f046))
* pkg module:node-dev path ([3850905](https://github.com/christophehurpeau/pob/commit/3850905))
* remove no tests script ([5940d86](https://github.com/christophehurpeau/pob/commit/5940d86))


### Features

* add --force option ([46bf4a5](https://github.com/christophehurpeau/pob/commit/46bf4a5))
* clean json prettier format and sort eslint config ([7b4141b](https://github.com/christophehurpeau/pob/commit/7b4141b))
* enable strictBindCallApply in ts config ([bfa0668](https://github.com/christophehurpeau/pob/commit/bfa0668))
* update docker node image to 10.14 ([9618d22](https://github.com/christophehurpeau/pob/commit/9618d22))





# [4.13.0](https://github.com/christophehurpeau/pob/compare/pob@4.12.0...pob@4.13.0) (2018-11-24)


### Bug Fixes

* always use fixed version in devDependencies ([0332e8b](https://github.com/christophehurpeau/pob/commit/0332e8b))


### Features

* drop node 6 ([7530034](https://github.com/christophehurpeau/pob/commit/7530034))





# [4.12.0](https://github.com/christophehurpeau/pob/compare/pob@4.11.2...pob@4.12.0) (2018-11-16)


### Bug Fixes

* delete postrewrite ([1f18648](https://github.com/christophehurpeau/pob/commit/1f18648))
* lerna prevent parallel builds ([67e57d5](https://github.com/christophehurpeau/pob/commit/67e57d5))
* remove No x script for build and watch ([6cc6eee](https://github.com/christophehurpeau/pob/commit/6cc6eee))


### Features

* add yarn.lock in npmignore ([dfe8612](https://github.com/christophehurpeau/pob/commit/dfe8612))
* clean gitignore ([ca51cab](https://github.com/christophehurpeau/pob/commit/ca51cab))
* deps, circleci and app ([9bcab60](https://github.com/christophehurpeau/pob/commit/9bcab60))
* update dependencies ([40fdb05](https://github.com/christophehurpeau/pob/commit/40fdb05))
* update eslint ([b6d1bd2](https://github.com/christophehurpeau/pob/commit/b6d1bd2))





## [4.11.2](https://github.com/christophehurpeau/pob/compare/pob@4.11.1...pob@4.11.2) (2018-10-09)


### Bug Fixes

* husky install command changed ([1391bf6](https://github.com/christophehurpeau/pob/commit/1391bf6))
* typedoc dependency ([64b38c4](https://github.com/christophehurpeau/pob/commit/64b38c4))





## [4.11.1](https://github.com/christophehurpeau/pob/compare/pob@4.11.0...pob@4.11.1) (2018-10-09)


### Bug Fixes

* add husky in package order ([b55ad60](https://github.com/christophehurpeau/pob/commit/b55ad60))





# [4.11.0](https://github.com/christophehurpeau/pob/compare/pob@4.10.0...pob@4.11.0) (2018-10-09)


### Features

* import babel-core only for babel-jest ([7850139](https://github.com/christophehurpeau/pob/commit/7850139))
* pob-dependencies package ([ec085ce](https://github.com/christophehurpeau/pob/commit/ec085ce))
* update dependencies ([f52b87b](https://github.com/christophehurpeau/pob/commit/f52b87b))
* update deps and husky ([f3cb82d](https://github.com/christophehurpeau/pob/commit/f3cb82d))
* update pob-babel 23.2.3 ([2f6c88d](https://github.com/christophehurpeau/pob/commit/2f6c88d))





<a name="4.10.0"></a>
# [4.10.0](https://github.com/christophehurpeau/pob/compare/pob@4.9.1...pob@4.10.0) (2018-08-31)


### Features

* update [@commitlint](https://github.com/commitlint) ([f5fc744](https://github.com/christophehurpeau/pob/commit/f5fc744))
* update [@types](https://github.com/types)/jest ([c79ff1b](https://github.com/christophehurpeau/pob/commit/c79ff1b))
* update babel-eslint ([056e26c](https://github.com/christophehurpeau/pob/commit/056e26c))
* update babel-jest ([e83e3ab](https://github.com/christophehurpeau/pob/commit/e83e3ab))
* update lerna ([807dfb2](https://github.com/christophehurpeau/pob/commit/807dfb2))
* update typescript ([4adfcb0](https://github.com/christophehurpeau/pob/commit/4adfcb0))





<a name="4.9.1"></a>
## [4.9.1](https://github.com/christophehurpeau/pob/compare/pob@4.9.0...pob@4.9.1) (2018-08-31)

**Note:** Version bump only for package pob





<a name="4.9.0"></a>
# [4.9.0](https://github.com/christophehurpeau/pob/compare/pob@4.8.0...pob@4.9.0) (2018-08-31)


### Features

* babel 7.0.0 ([a65728b](https://github.com/christophehurpeau/pob/commit/a65728b))
* hint npm >= 6.4 when using lerna with npm ([62f9d21](https://github.com/christophehurpeau/pob/commit/62f9d21))





<a name="4.8.0"></a>
# [4.8.0](https://github.com/christophehurpeau/pob/compare/pob@4.7.0...pob@4.8.0) (2018-08-27)


### Features

* hudge update ([afec425](https://github.com/christophehurpeau/pob/commit/afec425))
* remove docs from clean script ([a72f9ce](https://github.com/christophehurpeau/pob/commit/a72f9ce))
* **pob:** update deps ([7b8ea8d](https://github.com/christophehurpeau/pob/commit/7b8ea8d))
* **pob:** update pob-babel to 23 ([faba647](https://github.com/christophehurpeau/pob/commit/faba647))





<a name="4.7.0"></a>
# [4.7.0](https://github.com/christophehurpeau/pob/compare/pob@4.6.4...pob@4.7.0) (2018-07-24)


### Bug Fixes

* **pob:** eslint-config-pob@^21.1.1 ([ea5e433](https://github.com/christophehurpeau/pob/commit/ea5e433))


### Features

* **pob:** add typescript-check script and remove ignore examples in build ([01bc8f8](https://github.com/christophehurpeau/pob/commit/01bc8f8))
* **pob:** prettier 80 width and always arrow parens ([a592745](https://github.com/christophehurpeau/pob/commit/a592745))
* update babel 7 ([77518d7](https://github.com/christophehurpeau/pob/commit/77518d7))
* **pob:** update dependencies ([c3ba0ee](https://github.com/christophehurpeau/pob/commit/c3ba0ee))





<a name="4.6.4"></a>
## [4.6.4](https://github.com/christophehurpeau/pob/compare/pob@4.6.3...pob@4.6.4) (2018-07-06)


### Bug Fixes

* **pob-babel:** typings path ([7653d8b](https://github.com/christophehurpeau/pob/commit/7653d8b))





<a name="4.6.3"></a>
## [4.6.3](https://github.com/christophehurpeau/pob/compare/pob@4.6.2...pob@4.6.3) (2018-07-06)


### Bug Fixes

* **pob:** isolatedModules and compile ([d1da7cb](https://github.com/christophehurpeau/pob/commit/d1da7cb))





<a name="4.6.2"></a>
## [4.6.2](https://github.com/christophehurpeau/pob/compare/pob@4.6.1...pob@4.6.2) (2018-07-06)


### Bug Fixes

* **pob:** enable "isolatedModules": true to ensure babel compatibility ([9d909d6](https://github.com/christophehurpeau/pob/commit/9d909d6))





<a name="4.6.1"></a>
## [4.6.1](https://github.com/christophehurpeau/pob/compare/pob@4.6.0...pob@4.6.1) (2018-07-06)

**Note:** Version bump only for package pob





<a name="4.6.0"></a>
# [4.6.0](https://github.com/christophehurpeau/pob/compare/pob@4.5.0...pob@4.6.0) (2018-07-06)


### Features

* update dependencies ([98ccd60](https://github.com/christophehurpeau/pob/commit/98ccd60))





<a name="4.5.0"></a>
# [4.5.0](https://github.com/christophehurpeau/pob/compare/pob@4.4.0...pob@4.5.0) (2018-06-17)


### Bug Fixes

* package.json missing ([7ccf6ff](https://github.com/christophehurpeau/pob/commit/7ccf6ff))


### Features

* **pob:** update [@commitlint](https://github.com/commitlint)/cli 6.2 ([e633a86](https://github.com/christophehurpeau/pob/commit/e633a86))





<a name="4.4.0"></a>
# [4.4.0](https://github.com/christophehurpeau/pob/compare/pob@4.3.2...pob@4.4.0) (2018-04-27)


### Bug Fixes

* **pob:** use [@types](https://github.com/types)/node >= to avoid duplicates ([35269a7](https://github.com/christophehurpeau/pob/commit/35269a7))


### Features

* **pob:** lerna 3.0.0-beta.18 ([3900bf8](https://github.com/christophehurpeau/pob/commit/3900bf8))





<a name="4.3.2"></a>
## [4.3.2](https://github.com/christophehurpeau/pob/compare/pob@4.3.1...pob@4.3.2) (2018-04-27)


### Bug Fixes

* **pob-babel:** typings as a declaration file ([03cf5dc](https://github.com/christophehurpeau/pob/commit/03cf5dc))





<a name="4.3.1"></a>
## [4.3.1](https://github.com/christophehurpeau/pob/compare/pob@4.3.0...pob@4.3.1) (2018-04-27)


### Bug Fixes

* babel-plugin-pob-babel and [@types](https://github.com/types)/node version same than engines ([ce0417b](https://github.com/christophehurpeau/pob/commit/ce0417b))





<a name="4.3.0"></a>
# [4.3.0](https://github.com/christophehurpeau/pob/compare/pob@4.2.1...pob@4.3.0) (2018-04-27)


### Features

* **pob:** update pob-babel and pob-release ([8a820f1](https://github.com/christophehurpeau/pob/commit/8a820f1))





<a name="4.2.1"></a>
## [4.2.1](https://github.com/christophehurpeau/pob/compare/pob@4.2.0...pob@4.2.1) (2018-04-27)

**Note:** Version bump only for package pob





<a name="4.2.0"></a>
# [4.2.0](https://github.com/christophehurpeau/pob/compare/pob@4.1.3...pob@4.2.0) (2018-04-27)


### Bug Fixes

* lint-staged 7.0.5 ([548831b](https://github.com/christophehurpeau/pob/commit/548831b))


### Features

* babel 7 beta 46 ([4fd4a56](https://github.com/christophehurpeau/pob/commit/4fd4a56))
* **pob:** move peerDependencies before devDependencies ([d825738](https://github.com/christophehurpeau/pob/commit/d825738))
* update babel-preset-latest-node and babel-preset-modern-browsers ([e2976ea](https://github.com/christophehurpeau/pob/commit/e2976ea))





<a name="4.1.3"></a>
## [4.1.3](https://github.com/christophehurpeau/pob/compare/pob@4.1.2...pob@4.1.3) (2018-04-27)


### Bug Fixes

* **pob:** scripts can be undefined in package.json ([1a6b9bf](https://github.com/christophehurpeau/pob/commit/1a6b9bf))





<a name="4.1.2"></a>
## [4.1.2](https://github.com/christophehurpeau/pob/compare/pob@4.1.1...pob@4.1.2) (2018-04-22)


### Bug Fixes

* **pob-babel:** recursive remove inside dist before build/watch ([e67ea3b](https://github.com/christophehurpeau/pob/commit/e67ea3b))





<a name="4.1.1"></a>
## [4.1.1](https://github.com/christophehurpeau/pob/compare/pob@4.1.0...pob@4.1.1) (2018-04-21)


### Bug Fixes

* **pob-babel:** typings path ([39f506c](https://github.com/christophehurpeau/pob/commit/39f506c))





<a name="4.1.0"></a>
# [4.1.0](https://github.com/christophehurpeau/pob/compare/pob@4.0.0...pob@4.1.0) (2018-04-21)


### Bug Fixes

* typescript redeclare global fixed ([5bbe268](https://github.com/christophehurpeau/pob/commit/5bbe268))


### Features

* update lerna version to beta 3 ([daee49c](https://github.com/christophehurpeau/pob/commit/daee49c))





<a name="4.0.0"></a>
# [4.0.0](https://github.com/christophehurpeau/pob/compare/pob@3.1.1...pob@4.0.0) (2018-04-21)


### Features

* **pob:** add [@types](https://github.com/types)/jest, remove postpublish script, update pob-babel ([47a4645](https://github.com/christophehurpeau/pob/commit/47a4645))
* remove node 4, fix replacements ([4a6d3f5](https://github.com/christophehurpeau/pob/commit/4a6d3f5))


### BREAKING CHANGES

* - node 4 is no longer supported
- process.env.POB_{TARGET,TARGET_VERSION} is replaced by a global




<a name="3.1.1"></a>
## [3.1.1](https://github.com/christophehurpeau/pob/compare/pob@3.1.0...pob@3.1.1) (2018-04-21)


### Bug Fixes

* proposal-object-rest-spread is in es2018 ([5c9d896](https://github.com/christophehurpeau/pob/commit/5c9d896))




<a name="3.1.0"></a>
# [3.1.0](https://github.com/christophehurpeau/pob/compare/pob@3.0.4...pob@3.1.0) (2018-04-20)


### Features

* **pob-babel:** add typescript option and flow preset for compat ([be1249c](https://github.com/christophehurpeau/pob/commit/be1249c))




<a name="3.0.4"></a>
## [3.0.4](https://github.com/christophehurpeau/pob/compare/pob@3.0.3...pob@3.0.4) (2018-04-20)


### Bug Fixes

* update eslint-config-pob ([6174eca](https://github.com/christophehurpeau/pob/commit/6174eca))




<a name="3.0.3"></a>
## [3.0.3](https://github.com/christophehurpeau/pob/compare/pob@3.0.2...pob@3.0.3) (2018-04-20)


### Bug Fixes

* avoid running yarn in lerna packages when updating parent ([7e05933](https://github.com/christophehurpeau/pob/commit/7e05933))




<a name="3.0.2"></a>
## [3.0.2](https://github.com/christophehurpeau/pob/compare/pob@3.0.1...pob@3.0.2) (2018-04-20)


### Bug Fixes

* update pob-babel dependency in pob ([9785f09](https://github.com/christophehurpeau/pob/commit/9785f09))




<a name="3.0.1"></a>
## [3.0.1](https://github.com/christophehurpeau/pob/compare/pob@3.0.0...pob@3.0.1) (2018-04-20)


### Bug Fixes

* update dependencies and better react support ([253d8ba](https://github.com/christophehurpeau/pob/commit/253d8ba))




<a name="3.0.0"></a>
# 3.0.0 (2018-04-06)


### Bug Fixes

* shipped proposals, update babel-preset-latest-node and babel-preset-modern-browsers ([466f834](https://github.com/christophehurpeau/pob/commit/466f834))


### Features

* typescript ([48a358c](https://github.com/christophehurpeau/pob/commit/48a358c))


### BREAKING CHANGES

* js files are no longer supported (except for pob generator)




<a name="2.0.0"></a>
# [2.0.0](https://github.com/christophehurpeau/pob/compare/v1.3.0...v2.0.0) (2017-04-03)


### Features

* module aliases, node version and fixes ([9d7ff8e](https://github.com/christophehurpeau/pob/commit/9d7ff8e))
* module and babel-preset ([412b26b](https://github.com/christophehurpeau/pob/commit/412b26b))


<a name="1.3.0"></a>
# [1.3.0](https://github.com/christophehurpeau/pob/compare/v1.2.0...v1.3.0) (2017-03-01)


### Features

* node7, flow-runtime ([91929a8](https://github.com/christophehurpeau/pob/commit/91929a8))
* use pob-babel/generator for tests ([cff149b](https://github.com/christophehurpeau/pob/commit/cff149b))


<a name="1.2.0"></a>
# [1.2.0](https://github.com/christophehurpeau/pob/compare/v1.1.0...v1.2.0) (2017-02-04)


### Features

* pob-babel@14.1.0 webpack node 6 and preset pob-react ([a535687](https://github.com/christophehurpeau/pob/commit/a535687))


<a name="1.1.0"></a>
# [1.1.0](https://github.com/christophehurpeau/pob/compare/v1.0.0...v1.1.0) (2017-02-04)


### Bug Fixes

* readme without npm link ([0d5d515](https://github.com/christophehurpeau/pob/commit/0d5d515))
* **readme:** don't escape description ([a72876a](https://github.com/christophehurpeau/pob/commit/a72876a))
* **readme:** Install set bash instead of sh ([08cb6bb](https://github.com/christophehurpeau/pob/commit/08cb6bb))
* testing without babel ([159a9da](https://github.com/christophehurpeau/pob/commit/159a9da))

### Features

* **eslint:** update eslint-config-pob@11 ([a5e0e2d](https://github.com/christophehurpeau/pob/commit/a5e0e2d))
* **readme:** Allow to have lists before the first heading ([0bdbc4b](https://github.com/christophehurpeau/pob/commit/0bdbc4b))
* circleci use yarn ([d71d9da](https://github.com/christophehurpeau/pob/commit/d71d9da))
* komet-karma@ 0.2.5 ([ad759a2](https://github.com/christophehurpeau/pob/commit/ad759a2))
* pob-release@3.0.0 with standard changelog ([0b5fbd8](https://github.com/christophehurpeau/pob/commit/0b5fbd8))
* pob-release@3.1 ([881aa6d](https://github.com/christophehurpeau/pob/commit/881aa6d))
* travis yarn cache ([5d28977](https://github.com/christophehurpeau/pob/commit/5d28977))


### v1.0.0

- [`606d10b`](https://github.com/christophehurpeau/pob/commit/606d10bc758c29feeb54bce357b165713ec1fcdd) babel: update dependencies, add flow option (Christophe Hurpeau)
- [`5dba3cc`](https://github.com/christophehurpeau/pob/commit/5dba3cc8f60032ce55879ccd684493bddcb8bfa0) eslint: lint no longer fix by default, you can do it with `npm run lint -- --fix` (Christophe Hurpeau)
- [`95c9f89`](https://github.com/christophehurpeau/pob/commit/95c9f89cc26c958f0af18c0953ac916ccaeec1e0) pob-babel@12.1.1 (Christophe Hurpeau)
- [`1614856`](https://github.com/christophehurpeau/pob/commit/16148567f368f621d4f3ca1f459d4aec6ade37eb) komet-karma@0.2.3 and prepare hook npm@4 (Christophe Hurpeau)
- [`fdfac17`](https://github.com/christophehurpeau/pob/commit/fdfac1788e2beba75f09b8aa2c06d4a9ea9443ae) always remove node_modules for a clean fresh install (Christophe Hurpeau)
- [`869ba6b`](https://github.com/christophehurpeau/pob/commit/869ba6b1ceb0d855f2d2c07636420dd355628c63) circleci: update node version to 6 LTS (Christophe Hurpeau)
- [`794db11`](https://github.com/christophehurpeau/pob/commit/794db113285b1242b44e0ff3187369c54505b1df) update dependencies and some readme links (Christophe Hurpeau)
- [`7218efb`](https://github.com/christophehurpeau/pob/commit/7218efbdb42eee831c129d92b0a874bf1cef862f) update dependencies, use yarn and webpack:node (Christophe Hurpeau)
- [`10417f6`](https://github.com/christophehurpeau/pob/commit/10417f674172cd09383e34681b400acf0e94bb14) parse readme, update dependencies, run build after install, docklets config (Christophe Hurpeau)

### v0.7.1

- [`894c10f`](https://github.com/christophehurpeau/pob/commit/894c10f97ec819390062b5ffdb6ff0dafa9cf466) fixes (Christophe Hurpeau)

### v0.7.0

- [`81a1f76`](https://github.com/christophehurpeau/pob/commit/81a1f7657b0543fc9e8dd30158f4bdfcea2a6821) split questions, use komet (Christophe Hurpeau)

### v0.6.0

- [`a788d63`](https://github.com/christophehurpeau/pob/commit/a788d6393eef1017cea0eb379355edf06e651410) update dependencies and jsdoc use minami (Christophe Hurpeau)

### v0.5.0

- [`4ccfe06`](https://github.com/christophehurpeau/pob/commit/4ccfe06e87c06f81dd504c4ca4a82afa83f43832) update dependencies (Christophe Hurpeau)

### v0.4.3

- [`46ba0cf`](https://github.com/christophehurpeau/pob/commit/46ba0cf9b96339ee18bffa1fe2cdc3d1a1ba5470) update dependencies, fix in package when the version is not semver (like an github link), readme and circleci newlines fixes (Christophe Hurpeau)

### v0.4.2

- [`5172ea3`](https://github.com/christophehurpeau/pob/commit/5172ea3b5f4ffbe7679bf65f7616c04bd2c1e0c4) circleci, codecov and fix git generator (Christophe Hurpeau)

### v0.4.1

- [`5ec9890`](https://github.com/christophehurpeau/pob/commit/5ec98905d1d92b35be72172320515caef6ec3307) update readme (Christophe Hurpeau)

### v0.4.0

- [`cfb7ed1`](https://github.com/christophehurpeau/pob/commit/cfb7ed1a9f1d8f8b47fb49a78207cd24fa07833b) travis, new git hooks, git host github/bitbucket/gitlab/none, upgrades and more (Christophe Hurpeau)
- [`3380762`](https://github.com/christophehurpeau/pob/commit/33807621d77eb8a88319fa32414c580ce674ff81) pob-release (Christophe Hurpeau)
