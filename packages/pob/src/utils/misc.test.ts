import { describe, expect, test } from "vitest";
import pobPkg from "../../package.json" with { type: "json" };
import {
  isOwnPackageReleaseAgeEntry,
  parseGitUrl,
  parseRepositoryUrl,
  releaseAgeExclusions,
} from "./misc.ts";

describe("parseGitUrl", () => {
  test.each([
    [
      "git@gitlab.mycorp.com:team/repo.git",
      { host: "gitlab.mycorp.com", segments: ["team", "repo"] },
    ],
    [
      "https://gitlab.com/group/sub/repo.git",
      { host: "gitlab.com", segments: ["group", "sub", "repo"] },
    ],
    [
      "https://gitlab-ci-token:secret@gitlab.com/o/r.git",
      { host: "gitlab.com", segments: ["o", "r"] },
    ],
    [
      "ssh://git@github.com:22/account/repo.git",
      { host: "github.com", segments: ["account", "repo"] },
    ],
    [
      "git+https://github.com/account/repo.git",
      { host: "github.com", segments: ["account", "repo"] },
    ],
    [
      "git@github.com:account/repo",
      { host: "github.com", segments: ["account", "repo"] },
    ],
  ])("%s", (url, expected) => {
    expect(parseGitUrl(url)).toEqual(expected);
  });

  test.each(["", "not a url", "https://github.com/account", "/a/b"])(
    "rejects %j",
    (url) => {
      expect(parseGitUrl(url)).toBeUndefined();
    },
  );
});

describe("parseRepositoryUrl", () => {
  test.each([
    [
      "https://github.com/account/repo.git",
      { gitHost: "github", gitAccount: "account", repoName: "repo" },
    ],
    [
      { type: "git", url: "git+https://github.com/account/repo.git" },
      { gitHost: "github", gitAccount: "account", repoName: "repo" },
    ],
    [
      "git@gitlab.com:account/repo.git",
      { gitHost: "gitlab", gitAccount: "account", repoName: "repo" },
    ],
    [
      "https://gitlab.com/group/sub/repo.git",
      { gitHost: "gitlab", gitAccount: "group/sub", repoName: "repo" },
    ],
    [
      "https://gitlab-ci-token:secret@gitlab.com/o/r.git",
      { gitHost: "gitlab", gitAccount: "o", repoName: "r" },
    ],
    [
      "https://bitbucket.org/account/repo.git",
      { gitHost: "bitbucket", gitAccount: "account", repoName: "repo" },
    ],
    // written by the init prompt of the yeoman generator
    [
      "https://bitbucket.com/account/repo.git",
      { gitHost: "bitbucket", gitAccount: "account", repoName: "repo" },
    ],
  ])("%j", (repository, expected) => {
    expect(parseRepositoryUrl(repository)).toEqual(expected);
  });

  test.each([
    // unknown host
    "git@gitlab.mycorp.com:team/repo.git",
    "https://example.com/account/repo.git",
    // github has no nested groups
    "https://github.com/a/b/c.git",
  ])("unknown or invalid: %s", (url) => {
    expect(parseRepositoryUrl(url)).toBeUndefined();
  });
});

describe("releaseAgeExclusions", () => {
  const pobEntries = ["@pob/*", "pob", "pob-dependencies"];

  test("nothing installed: pob, run with dlx, and what it pins", () => {
    expect(releaseAgeExclusions(new Set(), { globs: true })).toEqual(
      pobEntries,
    );
    expect(releaseAgeExclusions(new Set(), { globs: false })).toEqual([
      "@pob/codemods",
      "@pob/eslint-config",
      "@pob/eslint-config-typescript-react",
      "@pob/eslint-plugin",
      "@pob/sort-object",
      "@pob/sort-pkg",
      "pob",
      "pob-dependencies",
    ]);
  });

  test("every workspace package pob depends on is exempt", () => {
    const workspaceDependencies = Object.entries(pobPkg.dependencies)
      .filter(([, range]) => range.startsWith("workspace:"))
      .map(([name]) => name);
    expect(releaseAgeExclusions(new Set(), { globs: false })).toEqual(
      expect.arrayContaining(workspaceDependencies),
    );
  });

  test("not an own package: not excluded", () => {
    expect(releaseAgeExclusions(new Set(["react"]), { globs: true })).toEqual(
      pobEntries,
    );
  });

  test("a package brings the packages it is pinned to", () => {
    expect(
      releaseAgeExclusions(new Set(["nightingale-logger"]), { globs: true }),
    ).toEqual([
      ...pobEntries,
      "nightingale-levels",
      "nightingale-logger",
      "nightingale-types",
    ]);
  });

  test("the dedupe tools bring the core they are pinned to", () => {
    expect(
      releaseAgeExclusions(new Set(["pnpm-dedup"]), { globs: true }),
    ).toEqual([...pobEntries, "pnpm-dedup", "pm-dedup-core"]);
  });

  test("pins are followed transitively", () => {
    expect(
      releaseAgeExclusions(new Set(["nightingale-console"]), { globs: true }),
    ).toEqual([
      ...pobEntries,
      "nightingale",
      "nightingale-console",
      "nightingale-levels",
      "nightingale-logger",
      "nightingale-types",
    ]);
  });

  test("@pob scope: a glob, or the installed exact names for bun", () => {
    const installed = new Set(["@pob/root"]);
    expect(releaseAgeExclusions(installed, { globs: true })).toEqual(
      pobEntries,
    );
    expect(releaseAgeExclusions(installed, { globs: false })).toContain(
      "@pob/root",
    );
  });

  test("order of the data, without duplicates", () => {
    expect(
      releaseAgeExclusions(
        new Set(["nightingale-types", "nightingale", "nightingale-levels"]),
        { globs: true },
      ),
    ).toEqual([
      ...pobEntries,
      "nightingale",
      "nightingale-levels",
      "nightingale-logger",
      "nightingale-types",
    ]);
  });
});

describe("isOwnPackageReleaseAgeEntry", () => {
  test.each([
    "alouette",
    "@pob/root",
    "@pob/*",
    "@pob/eslint-config-typescript",
    "alp-rollup-plugin-config@4.4.0",
    "@pob/root@31.0.0",
    "nightingale-logger@19.0.0",
  ])("%s is an own package", (entry) => {
    expect(isOwnPackageReleaseAgeEntry(entry)).toBe(true);
  });

  test.each([
    "nativewind@5.0.0-rc.2",
    "js-yaml@5.4.1",
    "react",
    "@scope/alouette@1.0.0",
    "pob-other",
  ])("%s is kept", (entry) => {
    expect(isOwnPackageReleaseAgeEntry(entry)).toBe(false);
  });
});
