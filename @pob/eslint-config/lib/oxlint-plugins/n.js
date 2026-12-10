// JS plugin of oxlint/*.json, see ./regexp.js. Named "node-js": "node" is
// reserved for oxlint's native plugin.
import nodePlugin from "eslint-plugin-n";

const hashbangRule = nodePlugin.rules?.hashbang;
if (!hashbangRule) throw new Error("Unknown eslint-plugin-n rule hashbang");

export default {
  ...nodePlugin,
  rules: {
    ...nodePlugin.rules,
    // oxlint rejects the fix inserting the shebang at offset 0 ("Invalid
    // range: 0..0", 1.96): the rule reports without fix
    hashbang: {
      ...hashbangRule,
      meta: { ...hashbangRule.meta, fixable: undefined },
      create: (context) =>
        hashbangRule.create(
          // report is a non-configurable property of oxlint's context: a
          // Proxy cannot replace it
          Object.create(context, {
            report: {
              value: (
                /** @type {import("eslint").Rule.ReportDescriptor} */ descriptor,
              ) => context.report({ ...descriptor, fix: null }),
            },
          }),
        ),
    },
  },
};
