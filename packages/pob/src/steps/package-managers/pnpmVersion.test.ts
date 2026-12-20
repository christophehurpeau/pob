import { describe, expect, test } from "vitest";
import { getPnpmVersionRanges } from "./pnpmVersion.ts";

const pnpmPkg = (
  devEnginesVersion: unknown,
  enginesPnpm?: unknown,
): Record<string, unknown> => ({
  ...(devEnginesVersion === undefined
    ? {}
    : {
        devEngines: {
          packageManager: { name: "pnpm", version: devEnginesVersion },
        },
      }),
  ...(enginesPnpm === undefined ? {} : { engines: { pnpm: enginesPnpm } }),
});

const defaultVersion = {
  devEnginesRange: "^12.0.0",
  enginesRange: ">= 12.0.0",
};

describe("getPnpmVersionRanges", () => {
  test("pob's floor without one in the repository", () => {
    expect(getPnpmVersionRanges({})).toEqual(defaultVersion);
  });

  test("pob's floor when the repository has it", () => {
    expect(getPnpmVersionRanges(pnpmPkg("^12.0.0", ">= 12.0.0"))).toEqual(
      defaultVersion,
    );
  });

  test("keeps a higher floor of devEngines, in both fields", () => {
    expect(getPnpmVersionRanges(pnpmPkg("^12.18.0"))).toEqual({
      devEnginesRange: "^12.18.0",
      enginesRange: ">= 12.18.0",
    });
  });

  test("keeps a higher floor of engines.pnpm, in both fields", () => {
    expect(getPnpmVersionRanges(pnpmPkg("^12.0.0", ">= 12.18.1"))).toEqual({
      devEnginesRange: "^12.18.1",
      enginesRange: ">= 12.18.1",
    });
  });

  test("the highest floor of the two fields", () => {
    expect(getPnpmVersionRanges(pnpmPkg("^12.20.0", ">= 12.18.0"))).toEqual({
      devEnginesRange: "^12.20.0",
      enginesRange: ">= 12.20.0",
    });
  });

  test.each([
    ["a lower major", "^11.9.0", ">= 11.9.0"],
    ["a higher major", "^13.1.0", ">= 13.1.0"],
    ["unparsable ranges", "latest", "recent"],
    ["a prerelease", "^12.18.0-rc.1", ">= 12.18.0-rc.1"],
    ["not strings", 12, true],
  ])("pob's floor for %s", (_, devEnginesVersion, enginesPnpm) => {
    expect(
      getPnpmVersionRanges(pnpmPkg(devEnginesVersion, enginesPnpm)),
    ).toEqual(defaultVersion);
  });

  test("ignores the devEngines of another package manager", () => {
    expect(
      getPnpmVersionRanges({
        devEngines: { packageManager: { name: "yarn", version: "^12.18.0" } },
      }),
    ).toEqual(defaultVersion);
  });
});
