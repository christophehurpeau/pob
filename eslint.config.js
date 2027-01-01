import pobConfig from "@pob/eslint-config";

export default [
  ...pobConfig.configs.node,
  {
    settings: {
      "check-package-dependencies": {
        library: ["*", "!vite-app"],
      },
    },
  },
  {
    ignores: [
      "@pob/version/__fixtures__/monorepo-invalid-package-json/packages/pkg-with-invalid-json/package.json",
      "**/__fixtures__/**",
    ],
  },
  {
    // "typescript" is installed through an npm alias, which
    // check-package-dependencies doesn't support yet: it passes the raw
    // "npm:pkg@version" value to semver, which throws "Invalid comparator".
    files: ["package.json"],
    rules: {
      "check-package-dependencies/consistent-workspace-dependencies": "off",
    },
  },
  {
    files: ["@pob/root/package.json"],
    rules: {
      "check-package-dependencies/satisfies-versions-from-dependencies": [
        "error",
        {
          dependencies: {
            "lint-staged": { dependencies: ["picomatch"] },
          },
        },
      ],
    },
  },
  {
    files: ["packages/pob-dependencies/package.json"],
    rules: {
      "check-package-dependencies/no-direct-duplicate-dependencies": [
        "error",
        {
          onlyWarnsFor: {
            electron: [
              {
                name: "@types/node",
                comment:
                  "pinned for the apps pob generates: nothing imports electron here",
              },
            ],
          },
        },
      ],
      "check-package-dependencies/require-identical-versions": [
        "error",
        {
          devDependencies: { vitest: ["@vitest/coverage-v8"] },
        },
      ],
    },
  },
];
