/* oxlint-disable import-js/order, import-js/no-unresolved, unicorn/prefer-node-protocol */

// oxlint-disable-next-line import/no-duplicates
import { merge } from "module";
import something from "another-module";
import { find } from "module";

export const a = () => {
  merge();
  something();
  find();
};
