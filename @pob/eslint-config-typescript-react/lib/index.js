import basePobConfig from "@pob/eslint-config";

// eslint only checks JSON files, like @pob/eslint-config. react, react-hooks,
// jsx-a11y and import rules are checked by oxlint, see oxlint/*.json.

export { apply, applyTs } from "@pob/eslint-config";

const { configs } = basePobConfig;

export default {
  configs: {
    base: configs.baseModule,
    node: configs.node,
  },
};
