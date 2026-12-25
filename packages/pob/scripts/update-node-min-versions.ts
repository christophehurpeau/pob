/**
 * Raise the min node versions to the last security releases, in pob and in the
 * engines.node of every package and harness snapshot of this repository. Prints the min versions
 * when they changed, nothing otherwise.
 *
 * Runs without node_modules: the workflow does not install dependencies next to
 * the deploy key.
 *
 * Usage: node packages/pob/scripts/update-node-min-versions.ts
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createEnginesNodeForMajor } from "../src/utils/enginesNode.ts";
import { nodeMinVersions } from "../src/utils/nodeMinVersions.ts";
import {
  parseNodeReleases,
  raiseNodeMinVersions,
  replaceEnginesNode,
  replaceMinVersions,
} from "./nodeSecurityReleases.ts";

const RELEASES_URL = "https://nodejs.org/dist/index.json";
const repositoryRoot = path.resolve(import.meta.dirname, "../../..");

const updateFile = (
  relativePath: string,
  update: (content: string) => string,
): void => {
  const filePath = path.join(repositoryRoot, relativePath);
  const content = fs.readFileSync(filePath, "utf8");
  const updated = update(content);
  if (updated !== content) fs.writeFileSync(filePath, updated);
};

const response = await fetch(RELEASES_URL, {
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) {
  throw new Error(`${RELEASES_URL} answered ${response.status}`);
}
const nextMinVersions = raiseNodeMinVersions(
  nodeMinVersions,
  parseNodeReleases(await response.json()),
);

const currentRanges = createEnginesNodeForMajor(nodeMinVersions);
const nextRanges = createEnginesNodeForMajor(nextMinVersions);
const enginesNodePaths = execFileSync(
  "git",
  [
    "ls-files",
    "-z",
    "--",
    ":(glob)**/package.json",
    "packages/pob/scripts/harness/snapshots/*.snap",
    ":!*__fixtures__*",
  ],
  { cwd: repositoryRoot, encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean);

updateFile("packages/pob/src/utils/nodeMinVersions.ts", (content) =>
  replaceMinVersions(content, nodeMinVersions, nextMinVersions),
);
for (const enginesNodePath of enginesNodePaths) {
  updateFile(enginesNodePath, (content) =>
    replaceEnginesNode(content, currentRanges, nextRanges),
  );
}

const versions = Object.values(nextMinVersions).join(", ");
if (versions !== Object.values(nodeMinVersions).join(", ")) {
  console.log(versions);
}
