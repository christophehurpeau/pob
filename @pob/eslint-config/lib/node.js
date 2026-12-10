import { createNodeResolver } from "eslint-plugin-import-x";
import { tsExtensions } from "./typescript.js";

/**
 * @param {readonly string[]} moduleFiles
 * @param {readonly string[]} commonjsFiles
 * @returns {import("eslint").Linter.Config[]}
 */
export const createNodeConfigs = (moduleFiles, commonjsFiles) => [
  {
    name: "@pob/eslint-config/node/module",
    files: [...moduleFiles],
    settings: {
      "import-x/resolver-next": [
        createNodeResolver({
          conditionNames: ["node", "import"],
        }),
      ],
    },
  },
  {
    name: "@pob/eslint-config/node/commonjs",
    files: [...commonjsFiles],
    settings: {
      "import-x/resolver-next": [
        createNodeResolver({
          conditionNames: ["require", "default", "node"],
        }),
      ],
    },
  },
  {
    name: "@pob/eslint-config/node/typescript",
    files: [`**/*.${tsExtensions}`],
    settings: {
      "import-x/resolver-next": [
        createNodeResolver({
          extensions: [".mjs", ".js", ".json", ".ts"],
          conditionNames: ["node", "import"],
        }),
      ],
    },
  },
];
