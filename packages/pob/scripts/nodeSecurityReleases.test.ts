import { describe, expect, test } from "vitest";
import { createEnginesNodeForMajor } from "../src/utils/enginesNode.ts";
import {
  parseNodeReleases,
  raiseNodeMinVersions,
  replaceEnginesNode,
  replaceMinVersions,
} from "./nodeSecurityReleases.ts";

const minVersions = { "24": "24.8.0", "26": "26.2.0" };

describe("parseNodeReleases", () => {
  test("keeps valid releases", () => {
    const releases = [{ version: "v26.2.0", security: true }];
    expect(parseNodeReleases(releases)).toEqual(releases);
  });

  test.each([{ error: "unavailable" }, [{ version: "v26.2.0" }], [null]])(
    "refuses %j",
    (value) => {
      expect(() => parseNodeReleases(value)).toThrow(
        "Unexpected format of the node releases",
      );
    },
  );
});

describe("raiseNodeMinVersions", () => {
  test("takes the last security release of each major", () => {
    expect(
      raiseNodeMinVersions(minVersions, [
        { version: "v27.0.0", security: true },
        { version: "v26.11.0", security: false },
        { version: "v26.9.0", security: true },
        { version: "v26.10.1", security: true },
        { version: "v24.9.0", security: false },
        { version: "v24.8.0", security: true },
      ]),
    ).toEqual({ "24": "24.8.0", "26": "26.10.1" });
  });

  test("never lowers a version", () => {
    expect(
      raiseNodeMinVersions(minVersions, [
        { version: "v26.1.0", security: true },
        { version: "v24.7.0", security: true },
      ]),
    ).toEqual(minVersions);
  });

  test("ignores prereleases", () => {
    expect(
      raiseNodeMinVersions(minVersions, [
        { version: "v26.3.0-rc.1", security: true },
        { version: "v26.2.0", security: true },
        { version: "v24.8.0", security: true },
      ]),
    ).toEqual(minVersions);
  });

  test("throws for a major without security release", () => {
    expect(() =>
      raiseNodeMinVersions(minVersions, [
        { version: "v24.8.0", security: true },
        { version: "v26.2.0", security: false },
      ]),
    ).toThrow("No security release of node 26");
  });
});

describe("replaceMinVersions", () => {
  test("replaces the versions", () => {
    expect(
      replaceMinVersions('  "24": "24.8.0",\n  "26": "26.2.0",', minVersions, {
        "24": "24.8.0",
        "26": "26.3.0",
      }),
    ).toBe('  "24": "24.8.0",\n  "26": "26.3.0",');
  });

  test("throws when a version is missing", () => {
    expect(() =>
      replaceMinVersions('"24": "24.8.0"', minVersions, minVersions),
    ).toThrow('Missing "26": "26.2.0"');
  });
});

describe("replaceEnginesNode", () => {
  const current = createEnginesNodeForMajor(minVersions);
  const next = createEnginesNodeForMajor({ "24": "24.9.0", "26": "26.3.0" });

  test.each([
    ["^24.8.0 || >=26.2.0", "^24.9.0 || >=26.3.0"],
    [">=26.2.0", ">=26.3.0"],
    [">=22.0.0", ">=22.0.0"],
  ])("%s becomes %s", (range, expected) => {
    expect(replaceEnginesNode(`"node": "${range}"`, current, next)).toBe(
      `"node": "${expected}"`,
    );
  });

  test("replaces every range of a snapshot", () => {
    expect(
      replaceEnginesNode(
        '"node": "^24.8.0 || >=26.2.0"\n"node": ">=26.2.0"\n"node": ">=26.2.0"',
        current,
        next,
      ),
    ).toBe(
      '"node": "^24.9.0 || >=26.3.0"\n"node": ">=26.3.0"\n"node": ">=26.3.0"',
    );
  });
});
