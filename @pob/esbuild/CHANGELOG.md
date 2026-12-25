# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [9.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fesbuild%408.1.0...%40pob%2Fesbuild%409.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

### Features

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

## [8.1.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fesbuild%408.0.0...%40pob%2Fesbuild%408.1.0) (2026-12-12)

### Features

* **pob:** lintIgnore in pob.json, and apply pob 41 to this repository ([#2970](https://github.com/christophehurpeau/pob/issues/2970))

## [8.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fesbuild%407.3.0...%40pob%2Fesbuild%408.0.0) (2026-12-06)

### ⚠ BREAKING CHANGES

* **pob:** pob runs the pipeline engine, built to dist/. The config moves to pob.json: pob update migrates .yo-rc.json and package.json[#pob](https://github.com/christophehurpeau/pob/issues/pob) into it, then removes them. There are no conflict prompts, --force is accepted and ignored.

### Features

* **pob:** replace yeoman with a pipeline engine ([#2939](https://github.com/christophehurpeau/pob/issues/2939))

## [7.3.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fesbuild%407.2.0...%40pob%2Fesbuild%407.3.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-unicorn to v79 ([#2894](https://github.com/christophehurpeau/pob/issues/2894))

### Bug Fixes

* raise min node version for october 2026 security releases

## [7.2.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fesbuild%407.1.0...%40pob%2Fesbuild%407.2.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-n to v18 ([#2824](https://github.com/christophehurpeau/pob/issues/2824))

## [7.1.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@7.0.1...@pob/esbuild@7.1.0) (2026-09-27)

### Features

* **eslint-config:** move typescript-eslint rules to oxlint

## [7.0.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@7.0.0...@pob/esbuild@7.0.1) (2026-09-26)

### Bug Fixes

* **deps:** update dependency esbuild to v0.28.2 ([#2817](https://github.com/christophehurpeau/pob/issues/2817))
* update eslint linting command to use exec to fix pnpm

## [7.0.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@6.1.2...@pob/esbuild@7.0.0) (2026-07-27)

### ⚠ BREAKING CHANGES

* upgrade to typescript 7, keeping typescript 6 for eslint (#2808)

### Features

* upgrade to typescript 7, keeping typescript 6 for eslint ([#2808](https://github.com/christophehurpeau/pob/issues/2808))

## [6.1.2](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@6.1.1...@pob/esbuild@6.1.2) (2026-07-04)

### Bug Fixes

* **deps:** update dependency esbuild to v0.28.1 [security] ([#2780](https://github.com/christophehurpeau/pob/issues/2780))

## [6.1.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@6.1.0...@pob/esbuild@6.1.1) (2026-06-12)

Note: no notable changes


## [6.1.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@6.0.0...@pob/esbuild@6.1.0) (2026-05-24)

### Features

* pnpm support ([#2761](https://github.com/christophehurpeau/pob/issues/2761))

## [6.0.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.4.0...@pob/esbuild@6.0.0) (2026-05-20)

### ⚠ BREAKING CHANGES

* use oxfmt

### Features

* use oxfmt

## [5.4.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.3.0...@pob/esbuild@5.4.0) (2026-05-01)

### Features

* bump eslint-config and eslint-config-typescript-react to version 65.3.0

## [5.3.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.2.2...@pob/esbuild@5.3.0) (2026-05-01)

### Features

* **deps:** update dependency esbuild to v0.28.0 ([#2720](https://github.com/christophehurpeau/pob/issues/2720))

## [5.2.2](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.2.1...@pob/esbuild@5.2.2) (2026-03-21)

### Bug Fixes

* **deps:** update dependency esbuild to v0.27.4 ([#2711](https://github.com/christophehurpeau/pob/issues/2711))

## [5.2.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.2.0...@pob/esbuild@5.2.1) (2026-03-12)

Note: no notable changes


## [5.2.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.1.2...@pob/esbuild@5.2.0) (2026-03-01)

### Features

* update esbuild

## [5.1.2](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.1.1...@pob/esbuild@5.1.2) (2025-12-06)

Note: no notable changes


## [5.1.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.1.0...@pob/esbuild@5.1.1) (2025-11-02)

### Bug Fixes

* **deps:** update dependency esbuild to v0.25.12 ([#2623](https://github.com/christophehurpeau/pob/issues/2623))

## [5.1.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.0.1...@pob/esbuild@5.1.0) (2025-10-26)

### Features

* update deps

## [5.0.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@5.0.0...@pob/esbuild@5.0.1) (2025-09-17)

### Bug Fixes

* **deps:** update dependency esbuild to v0.25.10 ([#2578](https://github.com/christophehurpeau/pob/issues/2578)) ([05668b1](https://github.com/christophehurpeau/pob/commit/05668b1aeb383d6952dda237ba86998bdcc2a21e))

## [5.0.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.6...@pob/esbuild@5.0.0) (2025-08-24)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* drop node 20 ([bb57350](https://github.com/christophehurpeau/pob/commit/bb573502c71f7316a54b4ce75203c05c0ba2e681))

## [4.0.6](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.5...@pob/esbuild@4.0.6) (2025-08-23)

### Bug Fixes

* **deps:** update dependency esbuild to v0.25.9 ([#2549](https://github.com/christophehurpeau/pob/issues/2549)) ([c43cba4](https://github.com/christophehurpeau/pob/commit/c43cba4845747d03f8200cdead9625b82fd0b88a))

## [4.0.5](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.4...@pob/esbuild@4.0.5) (2025-06-28)

### Bug Fixes

* **deps:** update dependency esbuild to v0.25.5 ([#2527](https://github.com/christophehurpeau/pob/issues/2527)) ([8953776](https://github.com/christophehurpeau/pob/commit/89537763461d7553a10680159d92db371d10a4d0))

## [4.0.4](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.3...@pob/esbuild@4.0.4) (2025-04-27)

Note: no notable changes


## [4.0.3](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.2...@pob/esbuild@4.0.3) (2025-04-27)

### Bug Fixes

* **deps:** update dependency esbuild to v0.25.3 ([#2494](https://github.com/christophehurpeau/pob/issues/2494)) ([acef82a](https://github.com/christophehurpeau/pob/commit/acef82a34d9f1b93517fd216f1c41e82ff9e30d6))

## [4.0.2](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.1...@pob/esbuild@4.0.2) (2025-04-27)

Note: no notable changes


## [4.0.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@4.0.0...@pob/esbuild@4.0.1) (2025-03-14)

Note: no notable changes


## 4.0.0 (2025-02-01)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

### Bug Fixes

* **deps:** update dependency esbuild to v0.24.1 ([#2381](https://github.com/christophehurpeau/pob/issues/2381)) ([a626bd6](https://github.com/christophehurpeau/pob/commit/a626bd6982a0322142574097155184b99a46bbb4))
* **deps:** update dependency esbuild to v0.24.2 ([#2383](https://github.com/christophehurpeau/pob/issues/2383)) ([af9d702](https://github.com/christophehurpeau/pob/commit/af9d7021989d848cbd97012da1b08a00a2109538))

## [3.0.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@3.0.0...@pob/esbuild@3.0.1) (2025-01-18)

### Bug Fixes

* **deps:** update dependency esbuild to v0.24.1 ([#2381](https://github.com/christophehurpeau/pob/issues/2381)) ([a626bd6](https://github.com/christophehurpeau/pob/commit/a626bd6982a0322142574097155184b99a46bbb4))
* **deps:** update dependency esbuild to v0.24.2 ([#2383](https://github.com/christophehurpeau/pob/issues/2383)) ([af9d702](https://github.com/christophehurpeau/pob/commit/af9d7021989d848cbd97012da1b08a00a2109538))

## [3.0.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@2.1.0...@pob/esbuild@3.0.0) (2024-11-11)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

## [2.1.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@2.0.0...@pob/esbuild@2.1.0) (2024-09-29)

### Features

* **deps:** update dependency esbuild to v0.24.0 ([#2245](https://github.com/christophehurpeau/pob/issues/2245)) ([37684d8](https://github.com/christophehurpeau/pob/commit/37684d80354653911572482dfd528cfd317a47c2))

### Bug Fixes

* **deps:** update dependency esbuild to v0.23.1 ([#2173](https://github.com/christophehurpeau/pob/issues/2173)) ([3878dad](https://github.com/christophehurpeau/pob/commit/3878dade35dcf92d75ed56280565e466b7dfb679))

## [2.0.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@1.2.0...@pob/esbuild@2.0.0) (2024-08-11)

### ⚠ BREAKING CHANGES

* update to eslint flat config

### Features

* update to eslint flat config ([9e9b530](https://github.com/christophehurpeau/pob/commit/9e9b530e1c89ad4f0fafa1af8f4a13816544f16c))

## [1.2.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@1.1.0...@pob/esbuild@1.2.0) (2024-07-27)

### Features

* **deps:** update dependency esbuild to v0.22.0 ([#2124](https://github.com/christophehurpeau/pob/issues/2124)) ([e69cfb3](https://github.com/christophehurpeau/pob/commit/e69cfb3ea32ff2f49894959e09d5573cb77ae301))
* **deps:** update dependency esbuild to v0.23.0 ([#2129](https://github.com/christophehurpeau/pob/issues/2129)) ([30883a9](https://github.com/christophehurpeau/pob/commit/30883a9a8ebd8268a14f822569ecf5a8c27f1f53))

### Bug Fixes

* **deps:** update dependency esbuild to v0.21.5 ([#2085](https://github.com/christophehurpeau/pob/issues/2085)) ([e0273dd](https://github.com/christophehurpeau/pob/commit/e0273ddd0048c926c8debeb578b4a8732a119e91))

## [1.1.0](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@1.0.1...@pob/esbuild@1.1.0) (2024-06-07)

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



## [1.0.1](https://github.com/christophehurpeau/pob/compare/@pob/esbuild@1.0.0...@pob/esbuild@1.0.1) (2024-05-05)

Note: no notable changes




## 1.0.0 (2024-04-21)


### Features

* simple esbuild bundler ([80659fa](https://github.com/christophehurpeau/pob/commit/80659fadb42190463585ff54e865af09e31fdc0d))




