<h1 align="center">
  @pob/eslint-config
</h1>

<p align="center">
  eslint config files
</p>

<p align="center">
  <a href="https://npmjs.org/package/@pob/eslint-config"><img src="https://img.shields.io/npm/v/@pob/eslint-config.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/@pob/eslint-config"><img src="https://img.shields.io/npm/dw/@pob/eslint-config.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/@pob/eslint-config"><img src="https://img.shields.io/node/v/@pob/eslint-config.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/@pob/eslint-config"><img src="https://img.shields.io/npm/types/@pob/eslint-config.svg?style=flat-square" alt="types"></a>
</p>

oxlint checks JS and TS files, eslint only JSON files. [pob](https://www.npmjs.com/package/pob) writes both configs.

### Install

`npm install --save-dev eslint oxlint oxlint-tsgolint @pob/eslint-config`

`.oxlintrc.json`, for a node project in TypeScript:

```json
{
  "extends": [
    "./node_modules/@pob/eslint-config/oxlint/base.json",
    "./node_modules/@pob/eslint-config/oxlint/module.json",
    "./node_modules/@pob/eslint-config/oxlint/node.json",
    "./node_modules/@pob/eslint-config/oxlint/typescript.json"
  ]
}
```

`eslint.config.js`:

```js
import pobConfig from "@pob/eslint-config";

export default [...pobConfig.configs.node];
```

### Import rules

The rules of `eslint-plugin-import-x` without a working oxlint equivalent run as `import-js/*` (`import-js/no-unresolved`, `import-js/order`, ...). Their resolver depends on the file. Optional settings, in `.oxlintrc.json`:

```json
{
  "settings": {
    "import-js": {
      "platform": "react-native-web",
      "coreModules": ["electron"]
    }
  }
}
```

- `platform`: `react-native` or `react-native-web`, to resolve the files and `exports` conditions of the platform. Set it when extending `react-native.json` or `react-native-web.json` of `@pob/eslint-config-typescript-react`.
- `coreModules`: modules provided by the runtime, not installed. `vitest` is already one in tests and scripts.

oxlint does not inherit `settings` through `extends`: repeat them in nested configs.
