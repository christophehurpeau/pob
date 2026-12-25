import { describe, expect, test } from "vitest";
import { enginesNodeForMajor } from "../../src/steps/core/nodeEngines.ts";
import type { HarnessResult } from "./snapshot.ts";
import {
  VERSION_PLACEHOLDER,
  getEnginesNodePlaceholder,
  replaceVersions,
  restoreVersions,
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
      new Map(),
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
      contentOf(replaceVersions(resultWith(content), getVersion, new Map())),
    ).toBe(content);
  });

  test("keeps a line the fixture already had", () => {
    const initialTree = new Map([
      ["package.json", '{\n  "dependencies": {\n    "semver": "7.8.6"\n  }\n}'],
    ]);
    const content = '    "semver": "7.8.6"\n    "@pob/root": "29.1.0",';
    expect(
      contentOf(replaceVersions(resultWith(content), getVersion, initialTree)),
    ).toBe(`    "semver": "7.8.6"\n    "@pob/root": "${VERSION_PLACEHOLDER}",`);
  });
});

describe("engines.node", () => {
  test.each([...enginesNodeForMajor])(
    "replaces then restores the range of min major %s",
    (minMajor, enginesNode) => {
      const content = `  "engines": {\n    "node": "${enginesNode}"\n  }`;
      const replaced = replaceVersions(
        resultWith(content),
        getVersion,
        new Map(),
      );
      expect(contentOf(replaced)).toBe(
        `  "engines": {\n    "node": "${getEnginesNodePlaceholder(minMajor)}"\n  }`,
      );
      expect(contentOf(restoreVersions(replaced, getVersion))).toBe(content);
    },
  );

  test("keeps another range", () => {
    const content = '    "node": ">=22.0.0"';
    expect(
      contentOf(replaceVersions(resultWith(content), getVersion, new Map())),
    ).toBe(content);
  });
});

describe("restoreVersions", () => {
  test("restores the current versions of pob-dependencies", () => {
    const content = [
      '    "@pob/root": "29.1.0",',
      '    "semver": "^7.8.6",',
      '    "eslint": "10.16.0"',
    ].join("\n");
    const replaced = replaceVersions(
      resultWith(content),
      getVersion,
      new Map(),
    );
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
