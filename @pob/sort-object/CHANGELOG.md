# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [13.1.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4013.0.0...%40pob%2Fsort-object%4013.1.0) (2026-12-25)

### Features

* **pob:** stop generating the tsc:go script ([#3063](https://github.com/christophehurpeau/pob/issues/3063))

## [13.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4012.1.0...%40pob%2Fsort-object%4013.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

### Features

* drop node 22, support node 26 ([#3044](https://github.com/christophehurpeau/pob/issues/3044))

## [12.1.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4012.0.0...%40pob%2Fsort-object%4012.1.0) (2026-12-12)

### Features

* **pob:** lintIgnore in pob.json, and apply pob 41 to this repository ([#2970](https://github.com/christophehurpeau/pob/issues/2970))

## [12.0.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4011.4.0...%40pob%2Fsort-object%4012.0.0) (2026-12-06)

### ⚠ BREAKING CHANGES

* **pob:** pob runs the pipeline engine, built to dist/. The config moves to pob.json: pob update migrates .yo-rc.json and package.json[#pob](https://github.com/christophehurpeau/pob/issues/pob) into it, then removes them. There are no conflict prompts, --force is accepted and ignored.

### Features

* **pob:** replace yeoman with a pipeline engine ([#2939](https://github.com/christophehurpeau/pob/issues/2939))

## [11.4.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4011.3.1...%40pob%2Fsort-object%4011.4.0) (2026-11-13)

### Features

* **deps:** update dependency oxlint to v1.93.0 ([#2909](https://github.com/christophehurpeau/pob/issues/2909))

## [11.3.1](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4011.3.0...%40pob%2Fsort-object%4011.3.1) (2026-11-03)

### Bug Fixes

* raise min node version for october 2026 security releases

## [11.3.0](https://github.com/christophehurpeau/pob/compare/%40pob%2Fsort-object%4011.2.0...%40pob%2Fsort-object%4011.3.0) (2026-11-03)

### Features

* **deps:** update dependency eslint-plugin-n to v18 ([#2824](https://github.com/christophehurpeau/pob/issues/2824))

## [11.2.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@11.1.2...@pob/sort-object@11.2.0) (2026-09-27)

### Features

* **eslint-config:** move typescript-eslint rules to oxlint

## [11.1.2](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@11.1.1...@pob/sort-object@11.1.2) (2026-09-26)

### Bug Fixes

* update eslint linting command to use exec to fix pnpm

## [11.1.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@11.1.0...@pob/sort-object@11.1.1) (2026-06-12)

Note: no notable changes


## [11.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@11.0.0...@pob/sort-object@11.1.0) (2026-05-24)

### Features

* pnpm support ([#2761](https://github.com/christophehurpeau/pob/issues/2761))

## [11.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@10.1.2...@pob/sort-object@11.0.0) (2026-05-20)

### ⚠ BREAKING CHANGES

* use oxfmt

### Features

* use oxfmt

## [10.1.2](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@10.1.1...@pob/sort-object@10.1.2) (2026-03-12)

Note: no notable changes


## [10.1.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@10.1.0...@pob/sort-object@10.1.1) (2025-12-06)

Note: no notable changes


## [10.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@10.0.0...@pob/sort-object@10.1.0) (2025-09-17)

### Features

* update dependencies ([ef7157a](https://github.com/christophehurpeau/pob/commit/ef7157a6db8fc3b6b927cf8d739b65c8f590d3fc))

## [10.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@9.0.2...@pob/sort-object@10.0.0) (2025-08-24)

### ⚠ BREAKING CHANGES

* drop node 20

### Features

* drop node 20 ([bb57350](https://github.com/christophehurpeau/pob/commit/bb573502c71f7316a54b4ce75203c05c0ba2e681))

## [9.0.2](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@9.0.1...@pob/sort-object@9.0.2) (2025-04-27)

Note: no notable changes


## [9.0.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@9.0.0...@pob/sort-object@9.0.1) (2025-04-27)

Note: no notable changes


## 9.0.0 (2025-02-01)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

## [8.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@7.0.0...@pob/sort-object@8.0.0) (2024-11-11)

### ⚠ BREAKING CHANGES

* drop node 18 and drop @pob/rollup-typescript

### Features

* upgrade to node 20/22 ([56661ea](https://github.com/christophehurpeau/pob/commit/56661eafd5bd804ff3b1531be2943bb3cd2e13ce))

## [7.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.3.1...@pob/sort-object@7.0.0) (2024-08-11)

### ⚠ BREAKING CHANGES

* update to eslint flat config

### Features

* update to eslint flat config ([9e9b530](https://github.com/christophehurpeau/pob/commit/9e9b530e1c89ad4f0fafa1af8f4a13816544f16c))

## [6.3.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.3.0...@pob/sort-object@6.3.1) (2024-05-05)

Note: no notable changes




## [6.3.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.2.1...@pob/sort-object@6.3.0) (2024-04-21)


### Features

* **deps:** update @pob/eslint-config to v55 (major) ([#2020](https://github.com/christophehurpeau/pob/issues/2020)) ([434d5b3](https://github.com/christophehurpeau/pob/commit/434d5b3dce53b1925091138444881a13e2a962d9))




## [6.2.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.2.0...@pob/sort-object@6.2.1) (2023-12-29)

Note: no notable changes




## [6.2.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.1.0...@pob/sort-object@6.2.0) (2023-12-10)


### Features

* experimental alternate ways to compile typescript without babel ([4391b03](https://github.com/christophehurpeau/pob/commit/4391b03c89d94ca00d2a54a4662d09a4b25c860d))




## 6.1.0 (2023-11-05)


### Features

* improve jest config ([8243486](https://github.com/christophehurpeau/pob/commit/82434867b2ba54e1f6eb9faee0a56e38e218d4bf))




## [6.0.3](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.0.2...@pob/sort-object@6.0.3) (2023-11-05)

Note: no notable changes




## [6.0.2](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.0.1...@pob/sort-object@6.0.2) (2023-10-18)

**Note:** Version bump only for package @pob/sort-object





## [6.0.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@6.0.0...@pob/sort-object@6.0.1) (2023-06-30)


### Bug Fixes

* requires first node 18 lts version, 18.12 ([70c105a](https://github.com/christophehurpeau/pob/commit/70c105a72a328498dd20804ade6f1622b4430835))



## [6.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@5.1.1...@pob/sort-object@6.0.0) (2023-06-26)


### ⚠ BREAKING CHANGES

* requires node 18

### Features

* requires node 18 ([bd35158](https://github.com/christophehurpeau/pob/commit/bd351582c2c3977d8d22c15b831e277acc97a00e))



## [5.1.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@5.1.0...@pob/sort-object@5.1.1) (2023-03-13)

**Note:** Version bump only for package @pob/sort-object





# [5.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@5.0.0...@pob/sort-object@5.1.0) (2022-11-18)


### Features

* simplify tsconfig ([83e1ad1](https://github.com/christophehurpeau/pob/commit/83e1ad11dac522c93821fb91dc1b2ccdebd0be16))





# [5.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@4.1.0...@pob/sort-object@5.0.0) (2022-11-13)


### Features

* update to node 16 and ESM ([fcdc84f](https://github.com/christophehurpeau/pob/commit/fcdc84f423ac27fd6324b673b9da340b0d22a738))


### BREAKING CHANGES

* drop node 14





# [4.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@4.0.1...@pob/sort-object@4.1.0) (2022-10-05)


### Features

* better prettier config ([329d560](https://github.com/christophehurpeau/pob/commit/329d560594cade521e35a6f3237888db49f67b87))





## [4.0.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@4.0.0...@pob/sort-object@4.0.1) (2021-12-12)


### Reverts

* fix: go back to commonjs modules for yarn pnp compatibility ([4e943b6](https://github.com/christophehurpeau/pob/commit/4e943b65ac843b6900aa4f86294f13b8fb18a0e8))





# [4.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@3.2.0...@pob/sort-object@4.0.0) (2021-12-11)


### Features

* drop node 12 ([2f32308](https://github.com/christophehurpeau/pob/commit/2f32308b06ca74d0deb3355707e3082fa73e25dc))


### BREAKING CHANGES

* requires node 14





# [3.2.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@3.1.1...@pob/sort-object@3.2.0) (2021-11-11)


### Features

* improve npmignore ([b47706a](https://github.com/christophehurpeau/pob/commit/b47706af4f9be4f8103ec1306879bbd0a6989e6b))





## [3.1.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@3.1.0...@pob/sort-object@3.1.1) (2021-09-05)

**Note:** Version bump only for package @pob/sort-object





# [3.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@3.0.0...@pob/sort-object@3.1.0) (2021-08-10)


### Bug Fixes

* go back to commonjs modules for yarn pnp compatibility ([2a6442c](https://github.com/christophehurpeau/pob/commit/2a6442cbc96f221320d796f15d3c84bc1ee4b0ab))


### Features

* use yarn berry by default, add nodeLinker option ([dd69f07](https://github.com/christophehurpeau/pob/commit/dd69f07bea029aff1c3a5f1d22f5981cbbee3539))





# [3.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@2.0.1...@pob/sort-object@3.0.0) (2021-07-11)


### Features

* adapt for esm modules ([1a61dca](https://github.com/christophehurpeau/pob/commit/1a61dcafefd4f00e4ea98b75fce0404bf2fa6460))
* change min node supported to ESM supported versions ([9db0319](https://github.com/christophehurpeau/pob/commit/9db031908e73eb08863685f428043dc17b3f08c2))


### BREAKING CHANGES

* esm support changes
* modified node engines: ^12.20.0 || ^14.13.1 || >=16.0.0

see https://github.com/sindresorhus/meta/discussions/15





## [2.0.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@2.0.0...@pob/sort-object@2.0.1) (2020-11-15)


### Bug Fixes

* remove postbuild script and use only build ([2f9b660](https://github.com/christophehurpeau/pob/commit/2f9b660565e35f928a475213787f7b88c3f60c44))





# [2.0.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@1.1.2...@pob/sort-object@2.0.0) (2020-11-13)


### Features

* drop node 10 ([84cdd60](https://github.com/christophehurpeau/pob/commit/84cdd609edf105ca89692d913d5f363deb747ae1))


### BREAKING CHANGES

* requires node 12.10





## [1.1.2](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@1.1.1...@pob/sort-object@1.1.2) (2020-05-22)

**Note:** Version bump only for package @pob/sort-object





## [1.1.1](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@1.1.0...@pob/sort-object@1.1.1) (2020-05-02)

**Note:** Version bump only for package @pob/sort-object





# [1.1.0](https://github.com/christophehurpeau/pob/compare/@pob/sort-object@1.0.0...@pob/sort-object@1.1.0) (2020-02-07)


### Features

* eslint monorepo config ([d962a0e](https://github.com/christophehurpeau/pob/commit/d962a0e158001d039d72a7f1bababd699c782d58))
* update eslint pob config packages ([a8a808b](https://github.com/christophehurpeau/pob/commit/a8a808bedd34983165f981d069af59bdbf5487e2))





# 1.0.0 (2020-02-02)


### Features

* add sort-object and sort-pkg ([6bf2cc9](https://github.com/christophehurpeau/pob/commit/6bf2cc9f1b9996d1c3016efcf9c605d4f3e22712))
