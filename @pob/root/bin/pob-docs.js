#!/usr/bin/env node

/**
 * pob-docs check: fails when a page of the site or a shipped skill is invalid,
 * has a code sample that does not compile, or when no page names an export.
 *
 * pob-docs status [--base <ref>]: lists the pages and skills whose sources
 * changed since a git ref, the last release by default.
 */

import { parseArgs } from "node:util";
import {
  checkSamples,
  findDocumentsToReview,
  findUndocumentedExports,
  getLastReleaseTag,
  listChangedFiles,
  readDocuments,
  readPackages,
} from "../lib/docs.js";

const root = process.cwd();

const check = () => {
  const packages = readPackages(root);
  const documents = readDocuments(root, packages);
  const problems = documents.flatMap((document) =>
    document.problems.map((problem) => `${document.file}: ${problem}`),
  );
  for (const { specifier, name } of findUndocumentedExports(
    root,
    packages,
    documents,
  )) {
    problems.push(
      `${name}, exported by ${specifier}, is not on the site: document it, or tag it @internal or @deprecated`,
    );
  }
  const samples = checkSamples(root, packages, documents);
  problems.push(...samples.errors);
  if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
    return;
  }
  console.log(
    `${documents.length} documents and ${samples.count} code samples are valid`,
  );
};

/** @param {string | undefined} baseOption */
const status = (baseOption) => {
  const base = baseOption ?? getLastReleaseTag(root);
  const toReview = findDocumentsToReview(
    readDocuments(root, readPackages(root)),
    listChangedFiles(root, base),
  );
  if (toReview.length === 0) {
    console.log(`No documented source changed since ${base}`);
    return;
  }
  console.log(`Sources changed since ${base}:`);
  for (const { document, changedSources, updated } of toReview) {
    console.log(
      `\n${document.file}${updated ? " (changed too)" : " (NOT changed)"}`,
    );
    for (const source of changedSources) console.log(`  ${source}`);
  }
};

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { base: { type: "string" } },
});

try {
  switch (positionals[0]) {
    case "check":
      check();
      break;
    case "status":
      status(values.base);
      break;
    default:
      console.error("Usage: pob-docs check | pob-docs status [--base <ref>]");
      process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
