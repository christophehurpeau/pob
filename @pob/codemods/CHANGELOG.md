# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.26.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.25.0...%40pob%2Fcodemods%400.26.0) (2026-12-31)

### Features

* **deps:** update dependency oxfmt to v0.85.0 ([#3095](https://github.com/christophehurpeau/pob/issues/3095))

## [0.25.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.24.0...%40pob%2Fcodemods%400.25.0) (2026-12-25)

### Features

* **pob:** stop generating the tsc:go script ([#3063](https://github.com/christophehurpeau/pob/issues/3063))

## [0.24.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.23.2...%40pob%2Fcodemods%400.24.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

### Features

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

## [0.23.2](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.23.1...%40pob%2Fcodemods%400.23.2) (2026-12-25)

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.21 ([#3035](https://github.com/christophehurpeau/pob/issues/3035))

## [0.23.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.23.0...%40pob%2Fcodemods%400.23.1) (2026-12-20)

### Bug Fixes

* **codemods:** publish every lib file ([#3020](https://github.com/christophehurpeau/pob/issues/3020))

## [0.23.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.22.0...%40pob%2Fcodemods%400.23.0) (2026-12-20)

### Features

* **eslint-config:** move unicode-bom, no-undef, strict and n/hashbang to oxlint

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.19 ([#3004](https://github.com/christophehurpeau/pob/issues/3004))
* **deps:** update dependency @babel/parser to v7.29.20 ([#3018](https://github.com/christophehurpeau/pob/issues/3018))

## [0.22.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.21.1...%40pob%2Fcodemods%400.22.0) (2026-12-12)

### Features

* **pob:** lintIgnore in pob.json, and apply pob 41 to this repository ([#2970](https://github.com/christophehurpeau/pob/issues/2970))

### Bug Fixes

* **deps:** update dependency jscodeshift to v17.4.1 ([#2993](https://github.com/christophehurpeau/pob/issues/2993))

## [0.21.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.21.0...%40pob%2Fcodemods%400.21.1) (2026-12-12)

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.18 ([#2984](https://github.com/christophehurpeau/pob/issues/2984))

## [0.21.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.20.0...%40pob%2Fcodemods%400.21.0) (2026-12-06)

### ⚠ BREAKING CHANGES

* **pob:** pob runs the pipeline engine, built to dist/. The config moves to pob.json: pob update migrates .yo-rc.json and package.json[#pob](https://github.com/christophehurpeau/pob/issues/pob) into it, then removes them. There are no conflict prompts, --force is accepted and ignored.

### Features

* **pob:** replace yeoman with a pipeline engine ([#2939](https://github.com/christophehurpeau/pob/issues/2939))

## [0.20.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.19.1...%40pob%2Fcodemods%400.20.0) (2026-12-05)

### Features

* **deps:** update dependency oxfmt to v0.81.0 ([#2947](https://github.com/christophehurpeau/pob/issues/2947))

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.17 ([#2962](https://github.com/christophehurpeau/pob/issues/2962))

## [0.19.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.19.0...%40pob%2Fcodemods%400.19.1) (2026-11-15)

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.14 ([#2934](https://github.com/christophehurpeau/pob/issues/2934))

## [0.19.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.18.3...%40pob%2Fcodemods%400.19.0) (2026-11-13)

### Features

* **codemods:** add remove-unused-oxlint-directives functionality and CLI command

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.13 ([#2913](https://github.com/christophehurpeau/pob/issues/2913))

## [0.18.3](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.18.2...%40pob%2Fcodemods%400.18.3) (2026-11-03)

### Bug Fixes

* raise min node version for october 2026 security releases

## [0.18.2](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.18.1...%40pob%2Fcodemods%400.18.2) (2026-11-02)

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.12 ([#2875](https://github.com/christophehurpeau/pob/issues/2875))

## [0.18.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.18.0...%40pob%2Fcodemods%400.18.1) (2026-10-23)

### Bug Fixes

* **deps:** update dependency @babel/parser to v7.29.9 ([#2867](https://github.com/christophehurpeau/pob/issues/2867))

## [0.18.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fcodemods%400.17.1...%40pob%2Fcodemods%400.18.0) (2026-10-17)

### Features

* **codemods:** add oxlint migration transforms
* **codemods:** rename react-js rules in oxlint-disable comments

## [0.17.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.17.0...@pob/codemods@0.17.1) (2026-10-06)

Note: no notable changes


## [0.17.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.16.0...@pob/codemods@0.17.0) (2026-09-28)

### Features

* **eslint-config:** move eslint core rules to oxlint
* **eslint-config:** move unicorn rules to oxlint

## [0.16.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.15.0...@pob/codemods@0.16.0) (2026-09-27)

### Features

* **eslint-config:** move typescript-eslint rules to oxlint

## [0.15.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.14.0...@pob/codemods@0.15.0) (2026-09-26)

### Features

* by default stop adding dist in git

### Bug Fixes

* update eslint linting command to use exec to fix pnpm

## [0.14.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.13.2...@pob/codemods@0.14.0) (2026-07-27)

### Features

* **deps:** update dependency jscodeshift to v17.4.0 ([#2799](https://github.com/christophehurpeau/pob/issues/2799))

## [0.13.2](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.13.1...@pob/codemods@0.13.2) (2026-07-15)

Note: no notable changes


## [0.13.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.13.0...@pob/codemods@0.13.1) (2026-06-12)

Note: no notable changes


## [0.13.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.12.0...@pob/codemods@0.13.0) (2026-05-24)

### Features

* pnpm support ([#2761](https://github.com/christophehurpeau/pob/issues/2761))

## [0.12.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.11.1...@pob/codemods@0.12.0) (2026-05-20)

### ⚠ BREAKING CHANGES

* use oxfmt

### Features

* use oxfmt

## [0.11.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.11.0...@pob/codemods@0.11.1) (2026-05-01)

Note: no notable changes


## [0.11.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.11...@pob/codemods@0.11.0) (2026-04-05)

### ⚠ BREAKING CHANGES

* node 24

### Features

* node 24

## [0.10.11](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.10...@pob/codemods@0.10.11) (2026-03-21)

Note: no notable changes


## [0.10.10](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.9...@pob/codemods@0.10.10) (2026-03-12)

Note: no notable changes


## [0.10.9](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.8...@pob/codemods@0.10.9) (2026-03-01)

Note: no notable changes


## [0.10.8](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.7...@pob/codemods@0.10.8) (2025-12-06)

Note: no notable changes


## [0.10.7](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.6...@pob/codemods@0.10.7) (2025-11-18)

Note: no notable changes


## [0.10.6](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.5...@pob/codemods@0.10.6) (2025-11-04)

Note: no notable changes


## [0.10.5](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.4...@pob/codemods@0.10.5) (2025-11-01)

Note: no notable changes


## [0.10.4](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.3...@pob/codemods@0.10.4) (2025-10-26)

Note: no notable changes


## [0.10.3](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.2...@pob/codemods@0.10.3) (2025-10-12)

Note: no notable changes


## [0.10.2](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.1...@pob/codemods@0.10.2) (2025-09-17)

Note: no notable changes


## [0.10.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.10.0...@pob/codemods@0.10.1) (2025-08-24)

### Bug Fixes

* exclude node_modules from glob search in migrate script for improved file matching ([46b951d](https://github.com/christophehurpeau/pob/commit/46b951dcfd953e7300c2214c25d208a5b27c2be0))

## [0.10.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.9.4...@pob/codemods@0.10.0) (2025-08-24)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* drop node 20 ([bb57350](https://github.com/christophehurpeau/pob/commit/bb573502c71f7316a54b4ce75203c05c0ba2e681))

### Bug Fixes

* enhance warning for unsupported expect properties in jest-to-node-runner transform ([f297134](https://github.com/christophehurpeau/pob/commit/f29713468a8fa7dcdf44b104f336d511b461e6bd))
* properly import before instead of beforeAll ([9c5fbd1](https://github.com/christophehurpeau/pob/commit/9c5fbd171ad9f9a39adc06f0f3a53ba9fbec4fdb))

## [0.9.4](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.9.3...@pob/codemods@0.9.4) (2025-08-23)

Note: no notable changes


## [0.9.3](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.9.2...@pob/codemods@0.9.3) (2025-06-28)

Note: no notable changes


## [0.9.2](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.9.1...@pob/codemods@0.9.2) (2025-06-08)

Note: no notable changes


## [0.9.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.9.0...@pob/codemods@0.9.1) (2025-06-08)

Note: no notable changes


## [0.9.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.8.0...@pob/codemods@0.9.0) (2025-04-27)

### Features

* **deps:** update dependency jscodeshift to v17.3.0 ([#2509](https://github.com/christophehurpeau/pob/issues/2509)) ([19d1848](https://github.com/christophehurpeau/pob/commit/19d1848160aaa6c20af854d39114b9883a5de39c))

## [0.8.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.7.0...@pob/codemods@0.8.0) (2025-04-27)

### Features

* use glob from nodejs ([2ffacbe](https://github.com/christophehurpeau/pob/commit/2ffacbebb7ea1f13d6e8761a7a223c62841e993b))

## [0.7.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.6.0...@pob/codemods@0.7.0) (2025-02-17)

### Features

* update to node 22.14 ([9f5e485](https://github.com/christophehurpeau/pob/commit/9f5e485f5044fd402de2c6b178990a6ba49e935c))

## 0.6.0 (2025-02-01)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* **deps:** update dependency glob to v11 ([#2134](https://github.com/christophehurpeau/pob/issues/2134)) ([a275e1c](https://github.com/christophehurpeau/pob/commit/a275e1c1b9e49734ee1054b0757eba8007eb3c42))
* **deps:** update dependency jscodeshift to v17.1.1 ([#2305](https://github.com/christophehurpeau/pob/issues/2305)) ([139830a](https://github.com/christophehurpeau/pob/commit/139830a9364a7f895a2a2d2c4d53febdd174397a))
* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

### Bug Fixes

* **deps:** update dependency glob to v11.0.1 ([#2407](https://github.com/christophehurpeau/pob/issues/2407)) ([449721c](https://github.com/christophehurpeau/pob/commit/449721cd4b8422322585156e2134c042a9c3b213))
* **deps:** update dependency jscodeshift to v17.1.2 ([#2408](https://github.com/christophehurpeau/pob/issues/2408)) ([620f28d](https://github.com/christophehurpeau/pob/commit/620f28dd49a1311bd2a00b47835b907ebc283911))

## [0.5.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.5.0...@pob/codemods@0.5.1) (2025-01-18)

### Bug Fixes

* **deps:** update dependency glob to v11.0.1 ([#2407](https://github.com/christophehurpeau/pob/issues/2407)) ([449721c](https://github.com/christophehurpeau/pob/commit/449721cd4b8422322585156e2134c042a9c3b213))
* **deps:** update dependency jscodeshift to v17.1.2 ([#2408](https://github.com/christophehurpeau/pob/issues/2408)) ([620f28d](https://github.com/christophehurpeau/pob/commit/620f28dd49a1311bd2a00b47835b907ebc283911))

## [0.5.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.4.0...@pob/codemods@0.5.0) (2024-11-12)

### Features

* **deps:** update dependency jscodeshift to v17.1.1 ([#2305](https://github.com/christophehurpeau/pob/issues/2305)) ([139830a](https://github.com/christophehurpeau/pob/commit/139830a9364a7f895a2a2d2c4d53febdd174397a))

## [0.4.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.3.0...@pob/codemods@0.4.0) (2024-11-11)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* **deps:** update dependency glob to v11 ([#2134](https://github.com/christophehurpeau/pob/issues/2134)) ([a275e1c](https://github.com/christophehurpeau/pob/commit/a275e1c1b9e49734ee1054b0757eba8007eb3c42))
* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

## [0.3.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.2.0...@pob/codemods@0.3.0) (2024-08-11)

### ⚠ BREAKING CHANGES

* update to eslint flat config

### Features

* **deps:** update dependency jscodeshift to v17 ([#2162](https://github.com/christophehurpeau/pob/issues/2162)) ([3cc8771](https://github.com/christophehurpeau/pob/commit/3cc8771a85374e357f421429bbc54a51bb2c51c6))
* update to eslint flat config ([9e9b530](https://github.com/christophehurpeau/pob/commit/9e9b530e1c89ad4f0fafa1af8f4a13816544f16c))

## [0.2.0](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.1.2...@pob/codemods@0.2.0) (2024-07-30)

### Features

* **deps:** update dependency jscodeshift to v0.16.1 ([#2103](https://github.com/christophehurpeau/pob/issues/2103)) ([d8505fb](https://github.com/christophehurpeau/pob/commit/d8505fbc438749f7904c15e6a493fb6cf4c8f79a))

## [0.1.2](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.1.1...@pob/codemods@0.1.2) (2024-07-27)

### Bug Fixes

* **deps:** update dependency glob to v10.4.2 ([#2104](https://github.com/christophehurpeau/pob/issues/2104)) ([4c4ae33](https://github.com/christophehurpeau/pob/commit/4c4ae339d047027c0d7ff8c55167b31573b37711))
* **deps:** update dependency glob to v10.4.3 ([#2130](https://github.com/christophehurpeau/pob/issues/2130)) ([f179294](https://github.com/christophehurpeau/pob/commit/f179294dd405ee64d0376835caaaee503d67de41))
* **deps:** update dependency glob to v10.4.4 ([#2133](https://github.com/christophehurpeau/pob/issues/2133)) ([0989105](https://github.com/christophehurpeau/pob/commit/098910588a434b4829207d6de0c65066adaabe4b))
* **deps:** update dependency glob to v10.4.5 ([#2138](https://github.com/christophehurpeau/pob/issues/2138)) ([58b2d12](https://github.com/christophehurpeau/pob/commit/58b2d12c103eb55e5fe1820c2aff6ad65efd36a1))

## [0.1.1](https://github.com/christophehurpeau/pob/compare/@pob/codemods@0.0.0...@pob/codemods@0.1.1) (2024-06-07)

Note: no notable changes


