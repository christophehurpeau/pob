// eslint-disable-next-line import-x/no-import-module-exports
import { foo } from "./foo.mjs";

// oxlint-disable-next-line import/no-commonjs, unicorn/prefer-module
module.exports = { foo };
