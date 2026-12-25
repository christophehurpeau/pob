/**
 * The snapshots hold a placeholder in place of the versions pob writes from
 * pob-dependencies, and of engines.node: each release, each update of
 * pob-dependencies and each node security release would change them otherwise. A line the fixture already had keeps its version,
 * even when it matches pob-dependencies: pob did not write it, and
 * pob-dependencies moves on while the fixture stays.
 */
import type { DependencyVersions } from "../../src/engine/versions.ts";
import { enginesNodeForMajor } from "../../src/steps/core/nodeEngines.ts";
import type { HarnessResult, SnapshotFile } from "./snapshot.ts";

export const VERSION_PLACEHOLDER = "<pob-dependencies>";

export const getEnginesNodePlaceholder = (minMajor: string): string =>
  `<engines.node ${minMajor}>`;

const enginesNodePlaceholders = [...enginesNodeForMajor].map(
  ([minMajor, enginesNode]) => ({
    line: `"node": "${enginesNode}"`,
    placeholderLine: `"node": "${getEnginesNodePlaceholder(minMajor)}"`,
  }),
);

const replaceEnginesNode = (line: string): string => {
  const match = enginesNodePlaceholders.find((item) =>
    line.includes(item.line),
  );
  return match ? line.replace(match.line, match.placeholderLine) : line;
};

const restoreEnginesNode = (line: string): string => {
  const match = enginesNodePlaceholders.find((item) =>
    line.includes(item.placeholderLine),
  );
  return match ? line.replace(match.placeholderLine, match.line) : line;
};

interface DependencyLine {
  name: string;
  /** the version without its range prefix */
  version: string;
  withVersion: (version: string) => string;
}

const dependencyLinePattern = /^(\s*"([^"]+)": "[\^~]?)([^"^~][^"]*)(".*)$/;

const parseDependencyLine = (line: string): DependencyLine | undefined => {
  const match = dependencyLinePattern.exec(line);
  if (!match) return undefined;
  const [, start = "", name = "", version = "", end = ""] = match;
  return {
    name,
    version,
    withVersion: (newVersion) => `${start}${newVersion}${end}`,
  };
};

type LineTransform = (
  line: string,
  dependency: DependencyLine,
  file: SnapshotFile,
) => string;

const transformDependencyLines = (
  result: HarnessResult,
  transform: LineTransform,
): HarnessResult => {
  const transformFile = (file: SnapshotFile): SnapshotFile => {
    if (file.content === undefined) return file;
    const content = file.content
      .split("\n")
      .map((line) => {
        const dependency = parseDependencyLine(line);
        return dependency ? transform(line, dependency, file) : line;
      })
      .join("\n");
    return { ...file, content };
  };
  return {
    ...result,
    files: result.files.map(transformFile),
    secondRun: result.secondRun.map(transformFile),
  };
};

export const replaceVersions = (
  result: HarnessResult,
  versions: DependencyVersions,
  initialTree: ReadonlyMap<string, string>,
): HarnessResult => {
  const initialLines = new Map<string, ReadonlySet<string>>();
  const getInitialLines = (filePath: string): ReadonlySet<string> => {
    let lines = initialLines.get(filePath);
    if (!lines) {
      lines = new Set(initialTree.get(filePath)?.split("\n"));
      initialLines.set(filePath, lines);
    }
    return lines;
  };
  return transformDependencyLines(result, (line, dependency, file) => {
    if (getInitialLines(file.path).has(line)) return line;
    return dependency.version === versions(dependency.name)
      ? dependency.withVersion(VERSION_PLACEHOLDER)
      : replaceEnginesNode(line);
  });
};

export const restoreVersions = (
  result: HarnessResult,
  versions: DependencyVersions,
): HarnessResult =>
  transformDependencyLines(result, (line, dependency) => {
    if (dependency.version !== VERSION_PLACEHOLDER) {
      return restoreEnginesNode(line);
    }
    const version = versions(dependency.name);
    if (version === undefined) {
      throw new Error(`${dependency.name} is no longer in pob-dependencies`);
    }
    return dependency.withVersion(version);
  });
