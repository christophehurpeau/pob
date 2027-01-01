// oxlint-disable-next-line @pob/forbid-non-native-node-imports, import-js/no-unresolved
import chalk from "chalk";

export function log(msg) {
  return chalk(msg);
}
