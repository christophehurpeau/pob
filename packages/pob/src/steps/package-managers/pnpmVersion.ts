import { gt, minVersion, satisfies, validRange } from "semver";
import type { JsonObject } from "../../engine/model.ts";

const pobPnpmRange = "^12.0.0";

const pobPnpmFloor = minVersion(pobPnpmRange)?.version ?? "12.0.0";

const getFloorInPobMajor = (range: unknown): string | undefined => {
  if (typeof range !== "string" || !validRange(range)) return undefined;
  const floor = minVersion(range)?.version;
  return floor && satisfies(floor, pobPnpmRange) ? floor : undefined;
};

export interface PnpmVersionRanges {
  devEnginesRange: string;
  enginesRange: string;
}

/**
 * The pnpm a repository requires: pob's, or a higher floor in the same major
 * set by hand in devEngines.packageManager.version or engines.pnpm (a setting
 * of pnpm-workspace.yaml can need a recent minor). Both fields get the highest
 * one: pnpm/action-setup reads the first one in CI, pnpm checks the second one
 * locally.
 */
export const getPnpmVersionRanges = (pkg: JsonObject): PnpmVersionRanges => {
  const packageManager = (pkg.devEngines as JsonObject | undefined)
    ?.packageManager as JsonObject | undefined;
  const candidates = [
    packageManager?.name === "pnpm"
      ? getFloorInPobMajor(packageManager.version)
      : undefined,
    getFloorInPobMajor((pkg.engines as JsonObject | undefined)?.pnpm),
  ];
  let floor = pobPnpmFloor;
  for (const candidate of candidates) {
    if (candidate && gt(candidate, floor)) floor = candidate;
  }
  return { devEnginesRange: `^${floor}`, enginesRange: `>= ${floor}` };
};
