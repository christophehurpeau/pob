/**
 * Min version of each supported node major: its last security release, raised
 * by packages/pob/scripts/update-node-min-versions.ts.
 */
export const nodeMinVersions = {
  "24": "24.24.0",
  "26": "26.15.0",
} as const;
