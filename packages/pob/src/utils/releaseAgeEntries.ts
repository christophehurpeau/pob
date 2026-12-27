/**
 * Decisions on the entries of a release-age exemption list that are not own
 * packages (see `isOwnPackageReleaseAgeEntry`): an entry no longer needed is
 * dropped.
 */
import { FAILSAFE_SCHEMA, load, loadAll } from "js-yaml";
import semver from "semver";
import { isOwnPackageReleaseAgeEntry } from "./misc.ts";

export interface ResolvedPackage {
  name: string;
  version: string;
}

/** `undefined` when unknown (offline, not found, failed): the entry is kept */
export type PublishTimeLookup = (
  name: string,
  version: string,
) => Promise<Date | undefined>;

export interface ReleaseAgeEntry {
  /** a name, or a glob (`*` matches anything) */
  name: string;
  /** exact versions of `name@1.0.0 || 2.0.0`; undefined for a bare name */
  versions: string[] | undefined;
}

export const parseReleaseAgeEntry = (entry: string): ReleaseAgeEntry => {
  const versionIndex = entry.lastIndexOf("@");
  if (versionIndex <= 0) return { name: entry, versions: undefined };
  return {
    name: entry.slice(0, versionIndex),
    versions: entry
      .slice(versionIndex + 1)
      .split("||")
      .map((version) => version.trim()),
  };
};

const globToRegExp = (glob: string): RegExp =>
  new RegExp(
    `^${glob
      .split("*")
      .map((part) => part.replaceAll(/[$()+.?[\\\]^{|}]/g, String.raw`\$&`))
      .join(".*")}$`,
  );

/** `name@version` of a lockfile key: `/name@1.0.0(peer@2.0.0)` or `name@1.0.0` */
const parseLockfileKey = (key: string): ResolvedPackage | undefined => {
  const withoutPeers = key.replace(/^\//, "").replace(/\(.*$/, "");
  const versionIndex = withoutPeers.lastIndexOf("@");
  if (versionIndex <= 0) return undefined;
  return {
    name: withoutPeers.slice(0, versionIndex),
    version: withoutPeers.slice(versionIndex + 1),
  };
};

/** Packages a pnpm-lock.yaml resolves, `undefined` when it cannot be read. */
export const parseLockfilePackages = (
  lockfile: string,
): ResolvedPackage[] | undefined => {
  try {
    const documents = loadAll(lockfile, { schema: FAILSAFE_SCHEMA });
    const resolved = documents.flatMap((document) =>
      ["packages", "snapshots"].flatMap((section) => {
        const value = (document as Record<string, unknown> | null)?.[section];
        return value && typeof value === "object" ? Object.keys(value) : [];
      }),
    );
    const packages = resolved
      .map((key) => parseLockfileKey(key))
      .filter((pkg): pkg is ResolvedPackage => pkg !== undefined);
    return packages.length > 0 ? packages : undefined;
  } catch {
    return undefined;
  }
};

/**
 * Packages a bun.lock resolves, `undefined` when it cannot be read. It is json
 * with trailing commas, which yaml allows: `"key": ["name@version", …]`, the
 * key being a path when the package is nested.
 */
export const parseBunLockfilePackages = (
  lockfile: string,
): ResolvedPackage[] | undefined => {
  try {
    const document = load(lockfile, { schema: FAILSAFE_SCHEMA }) as {
      packages?: Record<string, unknown[]>;
    } | null;
    const packages = Object.values(document?.packages ?? {})
      .map(([resolution]) => parseLockfileKey(String(resolution)))
      .filter((pkg): pkg is ResolvedPackage => pkg !== undefined);
    return packages.length > 0 ? packages : undefined;
  } catch {
    return undefined;
  }
};

/**
 * Own packages the lockfile resolves, installed even when no package.json
 * declares them: another own package pulls them with a non-exact range
 * (alp-node depends on error-html).
 */
export const getResolvedOwnPackageNames = (
  resolved: readonly ResolvedPackage[] | undefined,
): string[] => [
  ...new Set(
    (resolved ?? [])
      .map((pkg) => pkg.name)
      .filter((name) => isOwnPackageReleaseAgeEntry(name)),
  ),
];

/**
 * Whether the lockfile still resolves what an entry exempts: the exact
 * version for `name@version`, any version of the package for a name, any
 * package matching a glob.
 */
export const isEntryResolved = (
  entry: string,
  resolved: readonly ResolvedPackage[],
): boolean => {
  const { name, versions } = parseReleaseAgeEntry(entry);
  const matchesName = name.includes("*")
    ? (
        (regExp) => (candidate: string) =>
          regExp.test(candidate)
      )(globToRegExp(name))
    : (candidate: string) => candidate === name;
  return resolved.some(
    (pkg) =>
      matchesName(pkg.name) &&
      (versions === undefined || versions.includes(pkg.version)),
  );
};

export const isPublishedBefore = (
  publishedAt: Date | undefined,
  now: Date,
  minimumReleaseAgeMinutes: number,
): boolean =>
  publishedAt !== undefined &&
  now.getTime() - publishedAt.getTime() > minimumReleaseAgeMinutes * 60_000;

/**
 * Whether the minimum release age no longer applies to an entry pinned to
 * exact versions: all of them were published longer ago than the gate. A
 * bare name, a range, or a failed lookup keeps the entry.
 */
export const isPastReleaseAge = async (
  entry: string,
  lookup: PublishTimeLookup,
  now: Date,
  minimumReleaseAgeMinutes: number,
): Promise<boolean> => {
  const { name, versions } = parseReleaseAgeEntry(entry);
  if (
    !versions ||
    name.includes("*") ||
    versions.some((version) => !semver.valid(version))
  ) {
    return false;
  }
  const results = await Promise.all(
    versions.map(async (version) =>
      isPublishedBefore(
        await lookup(name, version).catch(() => undefined),
        now,
        minimumReleaseAgeMinutes,
      ),
    ),
  );
  return results.every(Boolean);
};

/**
 * The entries still needed: resolved by the lockfile (when there is one), and
 * not past the release age.
 */
export const pruneReleaseAgeEntries = async (
  entries: readonly string[],
  {
    resolved,
    lookup,
    now,
    minimumReleaseAgeMinutes,
  }: {
    /** packages of the lockfile, undefined without a readable one */
    resolved: readonly ResolvedPackage[] | undefined;
    lookup: PublishTimeLookup;
    now: Date;
    minimumReleaseAgeMinutes: number;
  },
): Promise<string[]> => {
  const inLockfile = entries.filter(
    (entry) => !resolved || isEntryResolved(entry, resolved),
  );
  const past = await Promise.all(
    inLockfile.map((entry) =>
      isPastReleaseAge(entry, lookup, now, minimumReleaseAgeMinutes),
    ),
  );
  return inLockfile.filter((_, index) => !past[index]);
};
