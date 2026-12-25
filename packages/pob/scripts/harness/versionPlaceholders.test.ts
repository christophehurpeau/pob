import { describe, expect, test } from "vitest";
import type { HarnessResult } from "./snapshot.ts";
import {
  VERSION_PLACEHOLDER,
  findAmbiguousLines,
  findLinesWrittenByPob,
  replaceVersions,
  restoreVersions,
  writeProbeVersions,
} from "./versionPlaceholders.ts";

const versions: Record<string, string> = {
  "@pob/root": "29.1.0",
  typescript: "npm:@typescript/typescript6@6.0.2",
  semver: "7.8.6",
};
const getVersion = (name: string): string | undefined => versions[name];

const resultWith = (content: string): HarnessResult => ({
  fixture: "fixture",
  exitCode: 0,
  effects: [],
  removedFromIndex: [],
  files: [{ path: "package.json", status: "modified", content }],
  secondRun: [],
});

const contentOf = (result: HarnessResult): string | undefined =>
  result.files[0]?.content;

describe("replaceVersions", () => {
  test("replaces the versions of pob-dependencies, keeping the range prefix", () => {
    const result = replaceVersions(
      resultWith(
        [
          '    "@pob/root": "29.1.0",',
          '    "semver": "^7.8.6",',
          '    "typescript": "npm:@typescript/typescript6@6.0.2"',
        ].join("\n"),
      ),
      getVersion,
      { initialTree: new Map() },
    );
    expect(contentOf(result)).toBe(
      [
        `    "@pob/root": "${VERSION_PLACEHOLDER}",`,
        `    "semver": "^${VERSION_PLACEHOLDER}",`,
        `    "typescript": "${VERSION_PLACEHOLDER}"`,
      ].join("\n"),
    );
  });

  test("keeps another version than the one of pob-dependencies", () => {
    const content = '    "@pob/root": "29.0.0",\n    "eslint": "10.16.0"';
    expect(
      contentOf(
        replaceVersions(resultWith(content), getVersion, {
          initialTree: new Map(),
        }),
      ),
    ).toBe(content);
  });

  test("keeps a line the fixture already had", () => {
    const initialTree = new Map([
      ["package.json", '{\n  "dependencies": {\n    "semver": "7.8.6"\n  }\n}'],
    ]);
    const content = '    "semver": "7.8.6"\n    "@pob/root": "29.1.0",';
    expect(
      contentOf(
        replaceVersions(resultWith(content), getVersion, { initialTree }),
      ),
    ).toBe(`    "semver": "7.8.6"\n    "@pob/root": "${VERSION_PLACEHOLDER}",`);
  });

  test("replaces a line the fixture already had when pob writes it", () => {
    const line = '    "typescript": "npm:@typescript/typescript6@6.0.2"';
    const initialTree = new Map([["package.json", `{\n${line}\n}`]]);
    expect(
      contentOf(
        replaceVersions(resultWith(line), getVersion, {
          initialTree,
          linesWrittenByPob: new Set([`package.json\0${line}`]),
        }),
      ),
    ).toBe(`    "typescript": "${VERSION_PLACEHOLDER}"`);
  });
});

describe("probe of the lines pob writes", () => {
  const initialContent = [
    "{",
    '  "dependencies": {',
    '    "semver": "^7.8.6"',
    "  },",
    '  "devDependencies": {',
    '    "@pob/root": "29.0.0",',
    '    "typescript": "npm:@typescript/typescript6@6.0.2"',
    "  }",
    "}",
  ].join("\n");
  const initialTree = new Map([["package.json", initialContent]]);
  const ambiguousLines = findAmbiguousLines(
    resultWith(initialContent.replace('"29.0.0"', '"29.1.0"')),
    getVersion,
    initialTree,
  );

  test("finds the lines the fixture already had with the version of pob-dependencies", () => {
    expect(ambiguousLines).toEqual([
      { path: "package.json", line: '    "semver": "^7.8.6"' },
      {
        path: "package.json",
        line: '    "typescript": "npm:@typescript/typescript6@6.0.2"',
      },
    ]);
  });

  test("writes a probe version on these lines", () => {
    expect(
      writeProbeVersions(initialTree, ambiguousLines).get("package.json"),
    ).toBe(
      initialContent
        .replace('"^7.8.6"', '"^0.0.0-pob-harness.0"')
        .replace(
          '"npm:@typescript/typescript6@6.0.2"',
          '"0.0.0-pob-harness.1"',
        ),
    );
  });

  test("tells the lines pob writes from the ones it leaves", () => {
    const probedTree = new Map([
      [
        "package.json",
        initialContent.replace('"^7.8.6"', '"^0.0.0-pob-harness.0"'),
      ],
    ]);
    expect(findLinesWrittenByPob(ambiguousLines, probedTree)).toEqual(
      new Set([
        'package.json\0    "typescript": "npm:@typescript/typescript6@6.0.2"',
      ]),
    );
  });
});

describe("restoreVersions", () => {
  test("restores the current versions of pob-dependencies", () => {
    const content = [
      '    "@pob/root": "29.1.0",',
      '    "semver": "^7.8.6",',
      '    "eslint": "10.16.0"',
    ].join("\n");
    const replaced = replaceVersions(resultWith(content), getVersion, {
      initialTree: new Map(),
    });
    expect(contentOf(restoreVersions(replaced, getVersion))).toBe(content);
  });

  test("throws for a dependency no longer in pob-dependencies", () => {
    expect(() =>
      restoreVersions(
        resultWith(`    "removed": "${VERSION_PLACEHOLDER}"`),
        getVersion,
      ),
    ).toThrow("removed is no longer in pob-dependencies");
  });
});
