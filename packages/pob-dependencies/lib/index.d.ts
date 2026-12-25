interface Dependencies {
  "@playwright/test": "1.66.1";
  "@pob/esbuild": "workspace:*";
  "@pob/eslint-config": "workspace:*";
  "@pob/eslint-config-typescript-react": "workspace:*";
  "@pob/pretty-pkg": "workspace:*";
  "@pob/rollup-esbuild": "workspace:*";
  "@pob/rollup-typescript": "workspace:*";
  "@types/node": "24.19.5";
  "@typescript/native": "npm:typescript@7.1.2";
  "@vitest/coverage-v8": "5.1.2";
  "@vscode/vsce": "4.1.1";
  "alp-rollup-plugin-config": "4.4.0";
  eslint: "10.17.0";
  ovsx: "1.5.0";
  pinst: "3.0.0";
  playwright: "1.66.1";
  rollup: "5.2.1";
  semver: "7.8.6";
  tslib: "2.9.1";
  tsrs: "7.1.0";
  typedoc: "0.28.20";
  typescript: "npm:@typescript/typescript6@6.0.2";
  varlock: "1.26.0";
  vite: "8.4.5";
  vitest: "5.1.2";
}

declare const dependencies: Dependencies;
export = dependencies;
