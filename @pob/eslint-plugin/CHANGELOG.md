# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [68.2.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4068.1.0...%40pob%2Feslint-plugin%4068.2.0) (2026-12-31)

### Features

* **deps:** update typescript-eslint monorepo to v8.79.0 ([#3097](https://github.com/christophehurpeau/pob/issues/3097))

## [68.1.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4068.0.0...%40pob%2Feslint-plugin%4068.1.0) (2026-12-25)

### Features

* **pob:** stop generating the tsc:go script ([#3063](https://github.com/christophehurpeau/pob/issues/3063))

## [68.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.9.0...%40pob%2Feslint-plugin%4068.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

### Features

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

## [67.9.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.8.0...%40pob%2Feslint-plugin%4067.9.0) (2026-12-25)

### Features

* **deps:** update typescript-eslint monorepo to v8.77.0 ([#3048](https://github.com/christophehurpeau/pob/issues/3048))

## [67.8.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.7.0...%40pob%2Feslint-plugin%4067.8.0) (2026-12-20)

### Features

* **deps:** update dependency eslint to v10.17.0 ([#3006](https://github.com/christophehurpeau/pob/issues/3006))
* **deps:** update typescript-eslint monorepo to v8.76.0 ([#3015](https://github.com/christophehurpeau/pob/issues/3015))

## [67.7.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.6.0...%40pob%2Feslint-plugin%4067.7.0) (2026-12-12)

### Features

* **pob:** lintIgnore in pob.json, and apply pob 41 to this repository ([#2970](https://github.com/christophehurpeau/pob/issues/2970))

## [67.6.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.5.0...%40pob%2Feslint-plugin%4067.6.0) (2026-12-12)

### Features

* **deps:** update typescript-eslint monorepo to v8.75.0 ([#2981](https://github.com/christophehurpeau/pob/issues/2981))

## [67.5.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.4.0...%40pob%2Feslint-plugin%4067.5.0) (2026-12-05)

### Features

* **deps:** update dependency eslint to v10.16.0 ([#2965](https://github.com/christophehurpeau/pob/issues/2965))
* **deps:** update typescript-eslint monorepo to v8.74.0 ([#2949](https://github.com/christophehurpeau/pob/issues/2949))

## [67.4.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.3.1...%40pob%2Feslint-plugin%4067.4.0) (2026-11-17)

### Features

* **deps:** update dependency eslint to v10.15.0 ([#2942](https://github.com/christophehurpeau/pob/issues/2942))

## [67.3.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.3.0...%40pob%2Feslint-plugin%4067.3.1) (2026-11-13)

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.72.2 ([#2929](https://github.com/christophehurpeau/pob/issues/2929))

## [67.3.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.2.0...%40pob%2Feslint-plugin%4067.3.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-unicorn to v79 ([#2894](https://github.com/christophehurpeau/pob/issues/2894))

### Bug Fixes

* raise min node version for october 2026 security releases

## [67.2.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.1.0...%40pob%2Feslint-plugin%4067.2.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-n to v18 ([#2824](https://github.com/christophehurpeau/pob/issues/2824))
* **deps:** update typescript-eslint monorepo to v8.72.1 ([#2814](https://github.com/christophehurpeau/pob/issues/2814))

## [67.1.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4067.0.0...%40pob%2Feslint-plugin%4067.1.0) (2026-11-03)

### Features

* **deps:** update dependency eslint to v10.14.0 ([#2883](https://github.com/christophehurpeau/pob/issues/2883))

## [67.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4066.7.0...%40pob%2Feslint-plugin%4067.0.0) (2026-10-17)

### ⚠ BREAKING CHANGES

* **eslint-config:** a .oxlintrc.json extending the oxlint configs is required:
  eslint only runs the JSON, import-x, no-undef, unicode-bom, strict and
  n/hashbang rules. Removed configs: app, allowUnsafe, allowUnsafeAsWarn,
  allowImplicitReturnType, nodeModule and nodeCommonjs (configs.node reads the
  "type" of package.json), and oxlint of eslint-config-typescript-react.
  Removed exports: ./lib/rules/*, isOxlintConfigExtended, createOxlintConfigs,
  and the configs of @pob/eslint-plugin. eslint-disable comments of rules
  checked by oxlint must become oxlint-disable comments: pob update runs the
  @pob/codemods transforms.
* **eslint-config-typescript-react:** eslint-plugin-react is no longer run by oxlint (react-js
  JS plugin). jsx-no-leaked-render and jsx-sort-props move to
  @pob/jsx-no-leaked-render and @pob/jsx-sort-props, no-deprecated,
  no-invalid-html-attribute and destructuring-assignment are removed, and
  eslint-plugin-react-x rules are enabled: no-class-component (instead of
  prefer-stateless-function, sort-comp and no-arrow-function-lifecycle),
  no-component-will-*, and the React 19 rules no-forward-ref,
  no-use-context and no-context-provider.

### Features

* **eslint-config-typescript-react:** replace eslint-plugin-react with [@pob](https://github.com/pob) rules and react-x
* **eslint-config:** run in eslint only the rules oxlint cannot check

## [66.7.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4066.6.0...%40pob%2Feslint-plugin%4066.7.0) (2026-10-14)

### Features

* **eslint-plugin:** add no-useless-template-literal rule

## [66.6.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Feslint-plugin%4066.5.0...%40pob%2Feslint-plugin%4066.6.0) (2026-10-13)

### Features

* **deps:** update dependency eslint to v10.12.0 ([#2855](https://github.com/christophehurpeau/pob/issues/2855))

## [66.5.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.4.0...@pob/eslint-plugin@66.5.0) (2026-10-06)

### Features

* **eslint-config:** move remaining rules to oxlint js plugins

## [66.4.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.3.0...@pob/eslint-plugin@66.4.0) (2026-09-28)

### Features

* **eslint-config:** move unicorn rules to oxlint

## [66.3.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.2.0...@pob/eslint-plugin@66.3.0) (2026-09-27)

### Features

* **eslint-config:** move typescript-eslint rules to oxlint

## [66.2.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.1.2...@pob/eslint-plugin@66.2.0) (2026-09-26)

### Features

* add meta information to eslint-plugin configuration

### Bug Fixes

* update eslint linting command to use exec to fix pnpm

## [66.1.2](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.1.1...@pob/eslint-plugin@66.1.2) (2026-08-13)

### Bug Fixes

* **deps:** update dependency eslint to v10.8.1 ([#2818](https://github.com/christophehurpeau/pob/issues/2818))

## [66.1.1](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.1.0...@pob/eslint-plugin@66.1.1) (2026-07-29)

Note: no notable changes


## [66.1.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@66.0.0...@pob/eslint-plugin@66.1.0) (2026-07-28)

### Features

* **deps:** update dependency eslint to v10.8.0 ([#2812](https://github.com/christophehurpeau/pob/issues/2812))

## [66.0.0](https://github.com/christophehurpeau/pob/compare/@pob/eslint-plugin@65.7.0...@pob/eslint-plugin@66.0.0) (2026-07-27)

### ⚠ BREAKING CHANGES

* upgrade to typescript 7, keeping typescript 6 for eslint (#2808)

### Features

* upgrade to typescript 7, keeping typescript 6 for eslint ([#2808](https://github.com/christophehurpeau/pob/issues/2808))

## 65.7.0 (2026-07-26)

### Features

* bring in pob monorepo the eslint configs and plugins

## [65.6.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.5.1...v65.6.0) (2026-06-28)

### Features

* **deps:** update typescript-eslint monorepo to v8.62.0

## [65.5.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.4.3...v65.5.0) (2026-06-12)

### Features

* add namespace error
* add test case for namespace import in react-named-import rule

## [65.4.1](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.4.0...v65.4.1) (2026-05-01)

Note: no notable changes


## [65.4.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.3.0...v65.4.0) (2026-05-01)

### Features

* **deps:** update typescript-eslint monorepo to v8.59.1 ([#833](https://github.com/christophehurpeau/eslint-config-pob/issues/833))

## [65.3.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.2.0...v65.3.0) (2026-03-23)

### Features

* **deps:** update typescript-eslint monorepo to v8.57.1 ([#832](https://github.com/christophehurpeau/eslint-config-pob/issues/832))

## [65.2.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.1.0...v65.2.0) (2026-03-01)

### Features

* support eslint 10

## [65.1.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.0.5...v65.1.0) (2026-02-25)

### Features

* **deps:** update typescript-eslint monorepo to v8.56.1 ([#781](https://github.com/christophehurpeau/eslint-config-pob/issues/781))

## [65.0.1](https://github.com/christophehurpeau/eslint-config-pob/compare/v65.0.0...v65.0.1) (2025-12-28)

Note: no notable changes


## [64.2.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v64.1.4...v64.2.0) (2025-12-07)

### Features

* add @whatwg-node/fetch

## [63.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v62.0.0...v63.0.0) (2025-12-06)

### ⚠ BREAKING CHANGES

* use eslint-plugin-import-x

### Features

* **deps:** update eslint monorepo to ^9.39.1 ([#782](https://github.com/christophehurpeau/eslint-config-pob/issues/782))
* use eslint-plugin-import-x

## [62.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v61.1.0...v62.0.0) (2025-09-11)

### ⚠ BREAKING CHANGES

* drop node 20
* update dependencies

### Features

* drop node 20 ([6b75dc0](https://github.com/christophehurpeau/eslint-config-pob/commit/6b75dc053da0c6b209c6afdc083dd7f096e16835))
* update dependencies ([05e6521](https://github.com/christophehurpeau/eslint-config-pob/commit/05e65216f02e7418b68643147af05be62e432c9d))

## [61.1.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v61.0.0...v61.1.0) (2025-07-06)

### Features

* **deps:** update typescript-eslint monorepo to v8.35.1 ([#756](https://github.com/christophehurpeau/eslint-config-pob/issues/756)) ([5d164d6](https://github.com/christophehurpeau/eslint-config-pob/commit/5d164d6975ab90bf96924b6d6ae04a07e45fe821))

## [60.1.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v60.0.0...v60.1.0) (2025-05-29)

Note: no notable changes


## [60.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.8.1...v60.0.0) (2025-04-27)

Note: no notable changes


## [59.8.1](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.8.0...v59.8.1) (2025-03-16)

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.26.1 ([#741](https://github.com/christophehurpeau/eslint-config-pob/issues/741)) ([922f710](https://github.com/christophehurpeau/eslint-config-pob/commit/922f710e77d7a4797594a6b743d17c3885c550a3))

## [59.8.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.7.0...v59.8.0) (2025-03-09)

### Features

* add colorette ([82adbbf](https://github.com/christophehurpeau/eslint-config-pob/commit/82adbbf5081a38301ef962b3f0073e1e2565d8ee))
* update typescript ([090972e](https://github.com/christophehurpeau/eslint-config-pob/commit/090972ef3c80511454a8608890d33133dbc3570a))

## [59.7.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.6.0...v59.7.0) (2025-02-17)

### Features

* add rule forbid-non-native-node-imports ([0fde6ee](https://github.com/christophehurpeau/eslint-config-pob/commit/0fde6ee308683df6f3804616a216bb7d70969700))
* update eslint-plugin-unicorn ([c8c18f2](https://github.com/christophehurpeau/eslint-config-pob/commit/c8c18f25dde42b9b69d0178d876c4eebe4cce017))

## [59.6.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.5.1...v59.6.0) (2025-02-06)

### Features

* **deps:** update typescript-eslint monorepo ([#719](https://github.com/christophehurpeau/eslint-config-pob/issues/719)) ([46cd7fc](https://github.com/christophehurpeau/eslint-config-pob/commit/46cd7fc1e995952d49f3a00f701590158dfb50a4))

## [59.5.1](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.5.0...v59.5.1) (2025-02-02)

Note: no notable changes


## [59.5.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.4.0...v59.5.0) (2025-02-02)

Note: no notable changes


## [59.4.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.3.2...v59.4.0) (2025-01-17)

### Features

* json ([bae42fa](https://github.com/christophehurpeau/eslint-config-pob/commit/bae42fa92ed5ee37a0f98aeaea0e6a74f2f0c608))

## [59.3.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.2.0...v59.3.0) (2024-12-27)

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.18.2 ([#717](https://github.com/christophehurpeau/eslint-config-pob/issues/717)) ([e5f787d](https://github.com/christophehurpeau/eslint-config-pob/commit/e5f787d320b3424c37e0641c4574c3259dad0d25))

## [59.2.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v59.1.2...v59.2.0) (2024-12-17)

### Features

* **deps:** update typescript-eslint monorepo ([#706](https://github.com/christophehurpeau/eslint-config-pob/issues/706)) ([5c50d85](https://github.com/christophehurpeau/eslint-config-pob/commit/5c50d857bd2d4f93160cb70e594445a57f4d7fe9))

### Bug Fixes

* **deps:** update typescript-eslint monorepo to v8.18.1 ([#714](https://github.com/christophehurpeau/eslint-config-pob/issues/714)) ([c78c411](https://github.com/christophehurpeau/eslint-config-pob/commit/c78c4114186e79e049d54a10e629ffa796dfa64a))

## [59.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v58.1.0...v59.0.0) (2024-11-26)

### ⚠ BREAKING CHANGES

* drop node 18

### Miscellaneous Chores

* update dev deps and require node 20 ([cbe9fb1](https://github.com/christophehurpeau/eslint-config-pob/commit/cbe9fb15f719edb50251f925ff19b987a159b530))

## [58.0.2](https://github.com/christophehurpeau/eslint-config-pob/compare/v58.0.1...v58.0.2) (2024-09-07)

Note: no notable changes


## [58.0.1](https://github.com/christophehurpeau/eslint-config-pob/compare/v58.0.0...v58.0.1) (2024-08-25)

Note: no notable changes


## [58.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v57.3.1...v58.0.0) (2024-08-14)

### ⚠ BREAKING CHANGES

* update eslint v9

### Features

* update eslint v9 ([6f8647f](https://github.com/christophehurpeau/eslint-config-pob/commit/6f8647f45589e9a9387bd38b9881fd2035ab32ad))

## [57.0.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v56.1.0...v57.0.0) (2024-08-11)

### ⚠ BREAKING CHANGES

* use flat config

### Features

* use flat config ([b0bda47](https://github.com/christophehurpeau/eslint-config-pob/commit/b0bda47976ec40a30679988c603d425f9b75346f))

### Bug Fixes

* fix error message ([a1abcef](https://github.com/christophehurpeau/eslint-config-pob/commit/a1abcef0a1e6711d121a567f045d7fcaf8516a6c))

## [56.1.0](https://github.com/christophehurpeau/eslint-config-pob/compare/v56.0.0...v56.1.0) (2024-07-27)

### Features

* pob plugin ([fd99ec8](https://github.com/christophehurpeau/eslint-config-pob/commit/fd99ec8711409b3bc9b960f7eb2e0b2e67984381))

