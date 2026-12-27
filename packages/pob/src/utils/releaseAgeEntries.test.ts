import { describe, expect, test } from "vitest";
import type { PublishTimeLookup } from "./releaseAgeEntries.ts";
import {
  getResolvedOwnPackageNames,
  isEntryResolved,
  isPastReleaseAge,
  parseLockfilePackages,
  parseReleaseAgeEntry,
  pruneReleaseAgeEntries,
} from "./releaseAgeEntries.ts";

const now = new Date("2026-12-28T00:00:00Z");
const gate = 1440 * 2.5;
const daysAgo = (days: number): Date =>
  new Date(now.getTime() - days * 86_400_000);

const lockfile = `lockfileVersion: '9.0'
packages:
  foo@1.2.3:
    resolution: {integrity: x}
  '@scope/bar@2.0.0':
    resolution: {integrity: x}
snapshots:
  foo@1.2.3: {}
  '@scope/bar@2.0.0(react@19.0.0)': {}
`;

describe("parseReleaseAgeEntry", () => {
  test.each([
    ["foo", { name: "foo", versions: undefined }],
    ["foo@1.0.0", { name: "foo", versions: ["1.0.0"] }],
    ["@scope/foo", { name: "@scope/foo", versions: undefined }],
    [
      "@scope/foo@1.0.0 || 2.0.0",
      { name: "@scope/foo", versions: ["1.0.0", "2.0.0"] },
    ],
  ])("%s", (entry, expected) => {
    expect(parseReleaseAgeEntry(entry)).toEqual(expected);
  });
});

describe("isEntryResolved", () => {
  const resolved = parseLockfilePackages(lockfile) ?? [];

  test("the exact version is in the lockfile", () => {
    expect(isEntryResolved("foo@1.2.3", resolved)).toBe(true);
    expect(isEntryResolved("@scope/bar@2.0.0", resolved)).toBe(true);
  });

  test("another version is dropped", () => {
    expect(isEntryResolved("foo@1.2.4", resolved)).toBe(false);
  });

  test("a bare name: any version", () => {
    expect(isEntryResolved("foo", resolved)).toBe(true);
    expect(isEntryResolved("missing", resolved)).toBe(false);
  });

  test("a glob matching something is kept, nothing is dropped", () => {
    expect(isEntryResolved("@scope/*", resolved)).toBe(true);
    expect(isEntryResolved("@other/*", resolved)).toBe(false);
  });
});

describe("parseLockfilePackages", () => {
  test("unreadable or empty: undefined", () => {
    expect(parseLockfilePackages("not: [valid")).toBeUndefined();
    expect(parseLockfilePackages("lockfileVersion: '9.0'\n")).toBeUndefined();
  });

  test("reads the lockfile with an environment document", () => {
    expect(
      parseLockfilePackages(`---\nimporters:\n  .: {}\n---\n${lockfile}`),
    ).toContainEqual({ name: "foo", version: "1.2.3" });
  });
});

describe("isPastReleaseAge", () => {
  const publishedDaysAgo =
    (days: number): PublishTimeLookup =>
    () =>
      Promise.resolve(daysAgo(days));

  test("published before the gate: dropped", async () => {
    expect(
      await isPastReleaseAge("foo@1.0.0", publishedDaysAgo(3), now, gate),
    ).toBe(true);
  });

  test("inside the gate: kept", async () => {
    expect(
      await isPastReleaseAge("foo@1.0.0", publishedDaysAgo(1), now, gate),
    ).toBe(false);
  });

  test("failed or unknown lookup: kept", async () => {
    expect(
      await isPastReleaseAge(
        "foo@1.0.0",
        () => Promise.resolve(undefined),
        now,
        gate,
      ),
    ).toBe(false);
    expect(
      await isPastReleaseAge(
        "foo@1.0.0",
        () => Promise.reject(new Error("offline")),
        now,
        gate,
      ),
    ).toBe(false);
  });

  test("a bare name, a glob or a range is kept", async () => {
    const lookup = publishedDaysAgo(30);
    expect(await isPastReleaseAge("foo", lookup, now, gate)).toBe(false);
    expect(await isPastReleaseAge("@scope/*", lookup, now, gate)).toBe(false);
    expect(await isPastReleaseAge("foo@^1.0.0", lookup, now, gate)).toBe(false);
  });

  test("several versions: all must be past the gate", async () => {
    const lookup: PublishTimeLookup = (_name, version) =>
      Promise.resolve(daysAgo(version === "1.0.0" ? 30 : 1));
    expect(
      await isPastReleaseAge("foo@1.0.0 || 2.0.0", lookup, now, gate),
    ).toBe(false);
    expect(await isPastReleaseAge("foo@1.0.0", lookup, now, gate)).toBe(true);
  });
});

describe("pruneReleaseAgeEntries", () => {
  const lookup: PublishTimeLookup = (name) =>
    Promise.resolve(daysAgo(name === "foo" ? 30 : 1));

  test("without a lockfile: only the release age applies", async () => {
    expect(
      await pruneReleaseAgeEntries(["foo@1.2.3", "baz@1.0.0", "other"], {
        resolved: undefined,
        lookup,
        now,
        minimumReleaseAgeMinutes: gate,
      }),
    ).toEqual(["baz@1.0.0", "other"]);
  });

  test("with a lockfile: unresolved entries are dropped, order kept", async () => {
    expect(
      await pruneReleaseAgeEntries(
        ["@scope/bar@2.0.0", "gone@1.0.0", "foo@1.2.3", "foo"],
        {
          resolved: parseLockfilePackages(lockfile),
          lookup,
          now,
          minimumReleaseAgeMinutes: gate,
        },
      ),
    ).toEqual(["@scope/bar@2.0.0", "foo"]);
  });
});

describe("getResolvedOwnPackageNames", () => {
  test("own packages only, without duplicates", () => {
    expect(
      getResolvedOwnPackageNames([
        { name: "error-html", version: "0.6.0" },
        { name: "react", version: "19.0.0" },
        { name: "error-html", version: "0.5.0" },
        { name: "@pob/root", version: "31.0.0" },
      ]),
    ).toEqual(["error-html", "@pob/root"]);
  });

  test("no lockfile: nothing", () => {
    expect(getResolvedOwnPackageNames(undefined)).toEqual([]);
  });
});
