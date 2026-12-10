// JS plugin of oxlint/*.json, see ./regexp.js. eslint core rules without
// oxlint equivalent, or whose oxlint version differs. Named "eslint-js":
// "eslint" is reserved for oxlint's native rules.
import { builtinRules } from "eslint/use-at-your-own-risk";

/** @param {string} ruleName */
const getBuiltinRule = (ruleName) => {
  const rule = builtinRules.get(ruleName);
  if (!rule) throw new Error(`Unknown eslint rule "${ruleName}"`);
  return rule;
};

const ruleNames = [
  "camelcase",
  "dot-notation",
  "no-lone-blocks",
  "no-restricted-syntax",
  "no-undef-init",
];

/**
 * `strict`, for CommonJS files only: oxlint parses `.js` files as ES modules
 * even with `"type": "commonjs"`, where `strict` only reports useless
 * directives. The rule sees every file as CommonJS, like eslint with the
 * `commonjs` source type: oxlint/*.json enable it on CommonJS files only.
 *
 * @type {import("eslint").Rule.RuleModule}
 */
const strictRule = {
  ...getBuiltinRule("strict"),
  create(context) {
    const commonjsContext = new Proxy(context, {
      get(target, property) {
        if (property === "languageOptions") {
          return { ...target.languageOptions, sourceType: "commonjs" };
        }
        // report is a non-configurable property: returned as is
        return Reflect.get(target, property, target);
      },
    });
    const listeners = getBuiltinRule("strict").create(commonjsContext);
    const { Program } = listeners;
    if (!Program) return listeners;
    return {
      ...listeners,
      Program: (node) =>
        Program(
          new Proxy(node, {
            get: (target, property) =>
              property === "sourceType"
                ? "script"
                : Reflect.get(target, property, target),
          }),
        ),
    };
  },
};

export default {
  meta: { name: "eslint-js" },
  rules: {
    ...Object.fromEntries(
      ruleNames.map((ruleName) => [ruleName, getBuiltinRule(ruleName)]),
    ),
    strict: strictRule,
  },
};
