export interface NodeRelease {
  /** with its v prefix */
  version: string;
  security: boolean;
}

export type NodeMinVersions = Readonly<Record<string, string>>;

const versionRegex = /^v\d+\.\d+\.\d+$/;

const isNodeRelease = (value: unknown): value is NodeRelease => {
  if (typeof value !== "object" || value === null) return false;
  const { version, security } = value as Record<string, unknown>;
  return typeof version === "string" && typeof security === "boolean";
};

export const parseNodeReleases = (value: unknown): NodeRelease[] => {
  if (!Array.isArray(value) || !value.every(isNodeRelease)) {
    throw new Error("Unexpected format of the node releases");
  }
  return value;
};

const compareVersions = (a: string, b: string): number =>
  a.localeCompare(b, "en", { numeric: true });

const getLastSecurityVersion = (
  major: string,
  releases: readonly NodeRelease[],
): string => {
  const lastVersion = releases
    .filter(
      ({ version, security }) =>
        security &&
        versionRegex.test(version) &&
        version.startsWith(`v${major}.`),
    )
    .map(({ version }) => version.slice(1))
    .toSorted(compareVersions)
    .at(-1);
  if (!lastVersion) throw new Error(`No security release of node ${major}`);
  return lastVersion;
};

/** Never lowers a version, nor adds or removes a major. */
export const raiseNodeMinVersions = (
  minVersions: NodeMinVersions,
  releases: readonly NodeRelease[],
): NodeMinVersions =>
  Object.fromEntries(
    Object.entries(minVersions).map(([major, minVersion]) => {
      const lastVersion = getLastSecurityVersion(major, releases);
      return [
        major,
        compareVersions(lastVersion, minVersion) > 0 ? lastVersion : minVersion,
      ];
    }),
  );

export const replaceMinVersions = (
  content: string,
  current: NodeMinVersions,
  next: NodeMinVersions,
): string => {
  let result = content;
  for (const [major, version] of Object.entries(current)) {
    const line = `"${major}": "${version}"`;
    if (!result.includes(line)) throw new Error(`Missing ${line}`);
    result = result.replace(line, `"${major}": "${next[major] ?? version}"`);
  }
  return result;
};

export const replaceEnginesNode = (
  packageJson: string,
  current: ReadonlyMap<string, string>,
  next: ReadonlyMap<string, string>,
): string => {
  for (const [major, range] of current) {
    const line = `"node": "${range}"`;
    const nextRange = next.get(major);
    if (nextRange && packageJson.includes(line)) {
      return packageJson.replace(line, `"node": "${nextRange}"`);
    }
  }
  return packageJson;
};
