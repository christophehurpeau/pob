import { describe, expect, it } from "vitest";
import { createEnginesNodeForMajor } from "./enginesNode.ts";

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
