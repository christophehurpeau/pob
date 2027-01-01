"use strict";

// eslint rule name → oxlint rule name, for every rule of the oxlint configs of
// @pob/eslint-config and @pob/eslint-config-typescript-react, frozen at the
// last version running them in eslint too (import-js: the import-x rules
// eslint ran before @pob/eslint-config 70).
const eslintToOxlintRuleNames = require("../data/eslint-to-oxlint-rule-names.json");

// plugins no longer loaded by @pob/eslint-config: eslint reports a directive
// naming one of their rules as "Definition for rule ... was not found"
const removedEslintPluginPrefixes = [
  "@pob/",
  "@typescript-eslint/",
  "import-x/",
  "jsx-a11y/",
  "n/",
  "react-hooks/",
  "react/",
  "regexp/",
  "unicorn/",
];

// rules of the eslint-plugin-react JS plugin of oxlint (react-js), removed
// with eslint-plugin-react: renamed when moved to @pob/eslint-plugin
const renamedOxlintRuleNames = new Map([
  ["react-js/jsx-no-leaked-render", "@pob/jsx-no-leaked-render"],
  ["react-js/jsx-sort-props", "@pob/jsx-sort-props"],
]);
const removedOxlintPluginPrefixes = ["react-js/"];

/** @param {string} ruleName */
const isRemovedEslintPluginRule = (ruleName) =>
  removedEslintPluginPrefixes.some((prefix) => ruleName.startsWith(prefix));

const directiveRegExp =
  /^\s*(eslint|oxlint)-(disable-next-line|disable-line|disable|enable)(?=\s|$)/;

// same as eslint: the description starts at the first " -- "
const descriptionRegExp = /\s-{2,}\s/;

/**
 * @param {string} commentValue the comment without its delimiters
 */
const parseDirective = (commentValue) => {
  const [content, ...descriptionParts] = commentValue.split(descriptionRegExp);
  const match = directiveRegExp.exec(content);
  if (!match) return undefined;
  const [prefix, tool, kind] = match;
  const ruleList = content.slice(prefix.length);
  return {
    tool,
    kind,
    ruleNames: ruleList
      .split(",")
      .map((ruleName) => ruleName.trim())
      .filter(Boolean),
    description:
      descriptionParts.length > 0
        ? commentValue.slice(content.length).trim()
        : undefined,
  };
};

/**
 * @param {string[]} ruleNames
 */
const splitRuleNames = (ruleNames) => {
  /** @type {Set<string>} */
  const eslintRuleNames = new Set();
  /** @type {Set<string>} */
  const oxlintRuleNames = new Set();
  for (const ruleName of ruleNames) {
    const oxlintRuleName = eslintToOxlintRuleNames[ruleName];
    if (oxlintRuleName) {
      oxlintRuleNames.add(oxlintRuleName);
    } else if (!isRemovedEslintPluginRule(ruleName)) {
      eslintRuleNames.add(ruleName);
    }
  }
  return {
    eslintRuleNames: [...eslintRuleNames],
    oxlintRuleNames: [...oxlintRuleNames],
  };
};

/**
 * @param {"eslint" | "oxlint"} tool
 * @param {string} kind
 * @param {string[]} ruleNames
 * @param {string | undefined} description
 */
const formatDirective = (tool, kind, ruleNames, description) =>
  [`${tool}-${kind}`, ruleNames.join(", "), description]
    .filter(Boolean)
    .join(" ");

/**
 * Renames or removes the rules of the react-js JS plugin in an oxlint
 * directive comment.
 *
 * @param {{ type: "CommentLine" | "CommentBlock" }} comment
 * @param {{ kind: string; ruleNames: string[]; description: string | undefined }} directive
 * @returns {string | null | undefined}
 */
const rewriteOxlintDirective = (comment, { kind, ruleNames, description }) => {
  const newRuleNames = [
    ...new Set(
      ruleNames
        .map((ruleName) => renamedOxlintRuleNames.get(ruleName) ?? ruleName)
        .filter(
          (ruleName) =>
            !removedOxlintPluginPrefixes.some((prefix) =>
              ruleName.startsWith(prefix),
            ),
        ),
    ),
  ];
  if (
    newRuleNames.length === ruleNames.length &&
    newRuleNames.every((ruleName, index) => ruleName === ruleNames[index])
  ) {
    return undefined;
  }
  if (newRuleNames.length === 0) return null;
  const text = formatDirective("oxlint", kind, newRuleNames, description);
  return comment.type === "CommentBlock" ? `/* ${text} */` : `// ${text}`;
};

/**
 * Rewrites an eslint directive comment for @pob/eslint-config running the
 * moved rules in oxlint only: their names move to an `oxlint-` directive of
 * the same kind, rules of removed eslint plugins are dropped.
 *
 * @param {{ type: "CommentLine" | "CommentBlock"; value: string }} comment
 * @returns {string | null | undefined} the new comment text, `null` to remove
 *   the comment, `undefined` when unchanged
 */
const rewriteDirectiveComment = (comment) => {
  const directive = parseDirective(comment.value);
  if (!directive) return undefined;
  const { tool, kind, ruleNames, description } = directive;
  if (tool === "oxlint") return rewriteOxlintDirective(comment, directive);

  // a blanket directive disables every rule, now in both tools
  if (ruleNames.length === 0) {
    const eslintDirective = `/* ${comment.value.trim()} */`;
    const oxlintDirective = formatDirective("oxlint", kind, [], description);
    return comment.type === "CommentLine"
      ? `${eslintDirective} // ${oxlintDirective}`
      : `${eslintDirective} /* ${oxlintDirective} */`;
  }

  const { eslintRuleNames, oxlintRuleNames } = splitRuleNames(ruleNames);
  if (oxlintRuleNames.length === 0) {
    if (eslintRuleNames.length === ruleNames.length) return undefined;
    if (eslintRuleNames.length === 0) return null;
  }

  const directives = [
    eslintRuleNames.length > 0 &&
      formatDirective("eslint", kind, eslintRuleNames, description),
    oxlintRuleNames.length > 0 &&
      formatDirective("oxlint", kind, oxlintRuleNames, description),
  ].filter(Boolean);

  if (comment.type === "CommentBlock") {
    return directives.map((text) => `/* ${text} */`).join(" ");
  }
  // a line comment ends the line: only the last directive can be one
  return directives
    .map((text, index) =>
      index === directives.length - 1 ? `// ${text}` : `/* ${text} */`,
    )
    .join(" ");
};

/**
 * Whether a blanket eslint directive is already followed by its oxlint one:
 * the codemod runs again on projects upgrading.
 *
 * @param {string} commentValue
 * @param {string} after the source after the comment
 */
const isPairedBlanketDirective = (commentValue, after) => {
  const directive = parseDirective(commentValue);
  if (directive?.tool !== "eslint" || directive.ruleNames.length > 0) {
    return false;
  }
  const nextComment = /^[\t ]*(?:\/\/(.*)|\/\*([\s\S]*?)\*\/)/.exec(after);
  const next =
    nextComment && parseDirective(nextComment[1] ?? nextComment[2] ?? "");
  return (
    next?.tool === "oxlint" &&
    next.kind === directive.kind &&
    next.ruleNames.length === 0
  );
};

/**
 * @param {string} source
 * @param {{ type: string; value: string; start: number; end: number }[]} comments
 * @returns {string}
 */
const rewriteDirectiveComments = (source, comments) => {
  let result = source;
  // from the end, so that the offsets of the previous comments stay valid
  for (const comment of comments.toSorted((a, b) => b.start - a.start)) {
    if (comment.type !== "CommentLine" && comment.type !== "CommentBlock") {
      continue;
    }
    if (isPairedBlanketDirective(comment.value, result.slice(comment.end))) {
      continue;
    }
    const replacement = rewriteDirectiveComment(
      /** @type {{ type: "CommentLine" | "CommentBlock"; value: string }} */ (
        comment
      ),
    );
    if (replacement === undefined) continue;

    let start = comment.start;
    let end = comment.end;
    if (replacement === null) {
      // remove the whole line when the comment is alone on it
      const lineStart = result.lastIndexOf("\n", start - 1) + 1;
      const lineEndIndex = result.indexOf("\n", end);
      const lineEnd = lineEndIndex === -1 ? result.length : lineEndIndex;
      const before = result.slice(lineStart, start);
      const after = result.slice(end, lineEnd);
      if (before.trim() === "" && after.trim() === "") {
        start = lineStart;
        end = lineEndIndex === -1 ? lineEnd : lineEnd + 1;
      } else if (before.trim() !== "") {
        // trailing comment: also remove the spaces before it
        start = lineStart + before.trimEnd().length;
      }
    }
    result = result.slice(0, start) + (replacement ?? "") + result.slice(end);
  }
  return result;
};

module.exports = {
  eslintToOxlintRuleNames,
  isRemovedEslintPluginRule,
  rewriteDirectiveComment,
  rewriteDirectiveComments,
};
