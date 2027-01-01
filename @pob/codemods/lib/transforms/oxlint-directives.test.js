import { describe, expect, it } from "vitest";
import jscodeshift from "jscodeshift";
import { eslintToOxlintRuleNames } from "../utils/oxlintDirectives.cjs";
import transform from "./oxlint-directives.cjs";

/**
 * @param {string} source
 * @param {string} [path]
 */
const run = (source, path = "file.ts") =>
  transform({ path, source }, /** @type {any} */ ({ jscodeshift }), {}) ??
  source;

describe("oxlint-directives", () => {
  it("maps every eslint rule name to a single oxlint rule name", () => {
    expect(eslintToOxlintRuleNames["@typescript-eslint/no-unused-vars"]).toBe(
      "no-unused-vars",
    );
    expect(eslintToOxlintRuleNames["@typescript-eslint/no-explicit-any"]).toBe(
      "typescript/no-explicit-any",
    );
    expect(eslintToOxlintRuleNames.camelcase).toBe("eslint-js/camelcase");
    expect(eslintToOxlintRuleNames["n/no-deprecated-api"]).toBe(
      "node-js/no-deprecated-api",
    );
    expect(eslintToOxlintRuleNames["react-hooks/exhaustive-deps"]).toBe(
      "react/exhaustive-deps",
    );
    expect(eslintToOxlintRuleNames["import-x/no-cycle"]).toBe(
      "import/no-cycle",
    );
    expect(eslintToOxlintRuleNames["import-x/no-unresolved"]).toBe(
      "import-js/no-unresolved",
    );
  });

  it("renames a moved rule", () => {
    expect(
      run(
        "// eslint-disable-next-line @typescript-eslint/no-explicit-any\nlet a: any;\n",
      ),
    ).toBe(
      "// oxlint-disable-next-line typescript/no-explicit-any\nlet a: any;\n",
    );
  });

  it("keeps the description", () => {
    expect(
      run(
        "/* eslint-disable-next-line no-console -- debug */\nconsole.log();\n",
      ),
    ).toBe(
      "/* oxlint-disable-next-line no-console -- debug */\nconsole.log();\n",
    );
  });

  it("splits rules staying in eslint", () => {
    expect(
      run("// eslint-disable-next-line custom/a, no-console\nimport 'a';\n"),
    ).toBe(
      "/* eslint-disable-next-line custom/a */ // oxlint-disable-next-line no-console\nimport 'a';\n",
    );
    expect(
      run("/* eslint-disable custom/a, unicorn/no-array-reduce */\n"),
    ).toBe(
      "/* eslint-disable custom/a */ /* oxlint-disable unicorn/no-array-reduce */\n",
    );
  });

  it("merges rules with the same oxlint name", () => {
    expect(
      run(
        "f(); // eslint-disable-line no-unused-vars, @typescript-eslint/no-unused-vars\n",
      ),
    ).toBe("f(); // oxlint-disable-line no-unused-vars\n");
  });

  it("removes rules of removed plugins", () => {
    expect(run("// eslint-disable-next-line react/display-name\nf();\n")).toBe(
      "f();\n",
    );
    expect(
      run(
        "f(); // eslint-disable-line @typescript-eslint/strict-boolean-expressions\n",
      ),
    ).toBe("f();\n");
    expect(
      run(
        "// eslint-disable-next-line react/display-name, no-console\nconsole.log();\n",
      ),
    ).toBe("// oxlint-disable-next-line no-console\nconsole.log();\n");
    expect(run("// eslint-disable-next-line n/no-sync\nf();\n")).toBe("f();\n");
  });

  // no-undef, unicode-bom, strict and n/hashbang moved after the major
  it("rewrites the rules moved from the last eslint core rules", () => {
    expect(
      run("// eslint-disable-next-line no-undef, strict\nexports.a = b;\n"),
    ).toBe(
      "// oxlint-disable-next-line no-undef, eslint-js/strict\nexports.a = b;\n",
    );
    expect(run("f(); // eslint-disable-line n/hashbang\n")).toBe(
      "f(); // oxlint-disable-line node-js/hashbang\n",
    );
  });

  it("keeps other eslint directives", () => {
    const source =
      "/* global foo */\n// eslint-disable-next-line custom/a\nimport 'a';\n";
    expect(run(source)).toBe(source);
  });

  it("adds an oxlint blanket directive", () => {
    expect(run("/* eslint-disable */\n")).toBe(
      "/* eslint-disable */ /* oxlint-disable */\n",
    );
    expect(run("// eslint-disable-next-line -- generated\nf();\n")).toBe(
      "/* eslint-disable-next-line -- generated */ // oxlint-disable-next-line -- generated\nf();\n",
    );
  });

  // pob update runs it again on projects upgrading from 68 or 69
  it("does not add an oxlint blanket directive twice", () => {
    for (const source of [
      "/* eslint-disable */\nf();\n",
      "// eslint-disable-next-line -- generated\nf();\n",
    ]) {
      const output = run(source);
      expect(run(output)).toBe(output);
    }
  });

  it("rewrites the import-x rules next to an oxlint directive", () => {
    expect(
      run(
        "/* eslint-disable-next-line import-x/order */ // oxlint-disable-next-line import/first\nimport 'a';\n",
      ),
    ).toBe(
      "/* oxlint-disable-next-line import-js/order */ // oxlint-disable-next-line import/first\nimport 'a';\n",
    );
  });

  it("does not change strings", () => {
    const source = 'const a = "// eslint-disable-line no-console";\n';
    expect(run(source)).toBe(source);
  });

  it("handles JSX and eslint-enable", () => {
    expect(
      run(
        "/* eslint-disable no-console */\nconst a = <div>{/* eslint-disable-next-line react/jsx-key */}</div>;\n/* eslint-enable no-console */\n",
        "file.tsx",
      ),
    ).toBe(
      "/* oxlint-disable no-console */\nconst a = <div>{/* oxlint-disable-next-line react/jsx-key */}</div>;\n/* oxlint-enable no-console */\n",
    );
  });

  it("parses TS type assertions in .ts files", () => {
    expect(
      run("// eslint-disable-next-line no-console\nconsole.log(<string>a);\n"),
    ).toBe("// oxlint-disable-next-line no-console\nconsole.log(<string>a);\n");
  });
  it("renames or removes the rules of the react-js JS plugin", () => {
    expect(
      run(
        "// oxlint-disable-next-line react-js/jsx-no-leaked-render, no-console\nf();\n",
        "file.tsx",
      ),
    ).toBe(
      "// oxlint-disable-next-line @pob/jsx-no-leaked-render, no-console\nf();\n",
    );
    expect(
      run(
        "// oxlint-disable-next-line react-js/sort-comp -- legacy\nf();\n",
        "file.tsx",
      ),
    ).toBe("f();\n");
    const source = "// oxlint-disable-next-line no-console\nf();\n";
    expect(run(source)).toBe(source);
    expect(run("/* oxlint-disable */\n")).toBe("/* oxlint-disable */\n");
  });

  it("maps the rules moved to @pob/eslint-plugin", () => {
    expect(eslintToOxlintRuleNames["react/jsx-sort-props"]).toBe(
      "@pob/jsx-sort-props",
    );
    expect(eslintToOxlintRuleNames["react/sort-comp"]).toBeUndefined();
  });
});
