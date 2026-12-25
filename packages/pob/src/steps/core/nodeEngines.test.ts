import { describe, expect, it } from "vitest";
import { nodeMinVersions } from "../../utils/nodeMinVersions.ts";
import {
  computeEnginesNode,
  createEnginesNodeForMajor,
  resolveEnginesNode,
  typesNodeDependencyRange,
  typesNodeDevDependencyVersion,
} from "./nodeEngines.ts";

const NODE_24 = `^${nodeMinVersions["24"]} || >=${nodeMinVersions["26"]}`;
const NODE_26 = `>=${nodeMinVersions["26"]}`;
const PINNED = "24.13.3";

describe("createEnginesNodeForMajor", () => {
  it("accepts every supported major from its min version", () => {
    expect([
      ...createEnginesNodeForMajor({ "26": "26.2.1", "24": "24.8.3" }),
    ]).toEqual([
      ["24", "^24.8.3 || >=26.2.1"],
      ["26", ">=26.2.1"],
    ]);
  });
});

describe("typesNodeDevDependencyVersion", () => {
  it("keeps pinned devDependencies pinned when lower than engines min major", () => {
    expect(typesNodeDevDependencyVersion("22.5.0", NODE_24, PINNED)).toBe(
      PINNED,
    );
  });

  it("uses a range when the pinned version is lower than engines min major", () => {
    expect(typesNodeDevDependencyVersion("22.5.0", ">=99.0.0", PINNED)).toBe(
      ">=99.0.0",
    );
  });

  it("keeps a pinned major above engines min major", () => {
    expect(typesNodeDevDependencyVersion("24.1.0", ">=20.0.0", "26.0.0")).toBe(
      "24.1.0",
    );
  });

  it("keeps a devDependencies range satisfying engines min major", () => {
    expect(typesNodeDevDependencyVersion(">=24.0.0", NODE_24, PINNED)).toBe(
      ">=24.0.0",
    );
  });

  it("keeps devDependencies with the same major", () => {
    expect(typesNodeDevDependencyVersion("24.1.0", NODE_24, PINNED)).toBe(
      "24.1.0",
    );
  });

  it("never lowers devDependencies", () => {
    expect(typesNodeDevDependencyVersion("24.13.3", ">=22.18.0", PINNED)).toBe(
      "24.13.3",
    );
  });

  it("updates a devDependencies range", () => {
    expect(typesNodeDevDependencyVersion(">=22.0.0", NODE_24, PINNED)).toBe(
      ">=24.0.0",
    );
  });

  it("does nothing without a parseable engines.node", () => {
    expect(typesNodeDevDependencyVersion("22.5.0", "lts/*", PINNED)).toBe(
      "22.5.0",
    );
  });

  it.each(["workspace:*", "catalog:", "npm:types-node@22.5.0"])(
    "keeps unparseable version %s",
    (version) => {
      expect(typesNodeDevDependencyVersion(version, NODE_24, PINNED)).toBe(
        version,
      );
    },
  );
});

describe("typesNodeDependencyRange", () => {
  it("normalizes to the min major of engines.node", () => {
    expect(typesNodeDependencyRange(">=22.18.0")).toBe(">=22.0.0");
  });

  it("is undefined without a parseable engines.node", () => {
    expect(typesNodeDependencyRange("lts/*")).toBeUndefined();
  });
});

describe("resolveEnginesNode", () => {
  it.each([
    ["18", NODE_24],
    ["22", NODE_24],
    ["24", NODE_24],
    ["26", NODE_26],
  ])("resolves min major %s from envs", (minMajor, expected) => {
    expect(resolveEnginesNode(">=22.18.0", minMajor, true)).toBe(expected);
  });

  it("throws on an unsupported min major", () => {
    expect(() => resolveEnginesNode(">=22.18.0", "25", true)).toThrow(
      "Invalid min node version: 25",
    );
  });

  it("raises a lower engines.node without envs", () => {
    expect(resolveEnginesNode(">=18.0.0", "24", false)).toBe(NODE_24);
  });

  it("keeps a higher engines.node without envs", () => {
    expect(resolveEnginesNode(">=26.0.0", "24", false)).toBe(">=26.0.0");
  });

  it("lets envs lower engines.node", () => {
    expect(resolveEnginesNode(NODE_26, "24", true)).toBe(NODE_24);
  });

  it.each([true, false])(
    "keeps a higher min version of the same major (hasEnvs: %s)",
    (hasEnvs) => {
      expect(resolveEnginesNode(">=24.999.0", "24", hasEnvs)).toBe(
        ">=24.999.0",
      );
    },
  );
});

describe("computeEnginesNode", () => {
  it("uses the maintenance LTS without envs", () => {
    expect(computeEnginesNode(undefined, undefined, false)).toBe(NODE_24);
  });

  it("uses the latest LTS without envs when onlyLatestLTS", () => {
    expect(computeEnginesNode(undefined, undefined, true)).toBe(NODE_26);
  });

  it("uses the min node env", () => {
    expect(
      computeEnginesNode(
        undefined,
        [
          { target: "node", version: "26" },
          { target: "node", version: "24" },
        ],
        false,
      ),
    ).toBe(NODE_24);
  });

  it("migrates >=22.18.0 when there is no node target", () => {
    expect(
      computeEnginesNode(">=22.18.0", [{ target: "browser" }], false),
    ).toBe(NODE_24);
  });

  it("keeps a higher engines.node when there is no node target", () => {
    expect(computeEnginesNode(NODE_26, [{ target: "browser" }], false)).toBe(
      NODE_26,
    );
  });
});
