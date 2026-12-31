interface Dependencies {
  "@playwright/test": "1.66.1";
  "@pob/esbuild": "workspace:*";
  "@pob/eslint-config": "workspace:*";
  "@pob/eslint-config-typescript-react": "workspace:*";
  "@pob/pretty-pkg": "workspace:*";
  "@pob/rollup-esbuild": "workspace:*";
  "@pob/rollup-typescript": "workspace:*";
  "@reviewtools/cli": "0.4.1";
  "@rspress/core": "2.2.1";
  "@types/node": "26.6.12";
  "@vitest/coverage-v8": "5.1.2";
  "@vscode/vsce": "4.1.1";
  "alp-rollup-plugin-config": "5.0.0";
  "bun-dedup": "4.0.0";
  electron: "45.8.2";
  eslint: "10.17.0";
  ovsx: "1.5.0";
  pinst: "3.0.0";
  playwright: "1.66.1";
  "pnpm-dedup": "4.0.1";
  rollup: "5.2.1";
  semver: "7.8.6";
  tslib: "2.9.1";
  tsrs: "7.1.0";
  typescript: "npm:@typescript/typescript6@6.0.2";
  varlock: "1.26.0";
  vite: "8.4.6";
  vitest: "5.1.2";
  "yarn-berry-deduplicate": "9.0.0";
}

declare const dependencies: Dependencies;
export = dependencies;
