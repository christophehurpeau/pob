/**
 * The snapshots hold a placeholder in place of the versions pob writes from
 * pob-dependencies: each release and each update of pob-dependencies would
 * change them otherwise. A line the fixture already had keeps its version,
 * even when it matches pob-dependencies, unless pob writes it: pob-dependencies
 * moves on while the fixture stays. Whether pob writes such a line cannot be
 * told from its output, where the line is unchanged: a probe run on the
 * fixture with a probe version on these lines tells it (findLinesWrittenByPob).
 */
import type { DependencyVersions } from "../../src/engine/versions.ts";
import type { HarnessResult, SnapshotFile } from "./snapshot.ts";

export const VERSION_PLACEHOLDER = "<pob-dependencies>";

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

/** a line of a file of the fixture */
export interface FixtureLine {
  path: string;
  line: string;
}

const lineKey = ({ path, line }: FixtureLine): string => `${path}\0${line}`;

const createInitialLines = (
  initialTree: ReadonlyMap<string, string>,
): ((filePath: string) => ReadonlySet<string>) => {
  const initialLines = new Map<string, ReadonlySet<string>>();
  return (filePath) => {
    let lines = initialLines.get(filePath);
    if (!lines) {
      lines = new Set(initialTree.get(filePath)?.split("\n"));
      initialLines.set(filePath, lines);
    }
    return lines;
  };
};

/**
 * The lines of the result the fixture already had with the version of
 * pob-dependencies: pob may have written them or left them.
 */
export const findAmbiguousLines = (
  result: HarnessResult,
  versions: DependencyVersions,
  initialTree: ReadonlyMap<string, string>,
): FixtureLine[] => {
  const getInitialLines = createInitialLines(initialTree);
  const lines = new Map<string, FixtureLine>();
  for (const file of [...result.files, ...result.secondRun]) {
    for (const line of file.content?.split("\n") ?? []) {
      const dependency = parseDependencyLine(line);
      if (
        dependency &&
        dependency.version === versions(dependency.name) &&
        getInitialLines(file.path).has(line)
      ) {
        const fixtureLine = { path: file.path, line };
        lines.set(lineKey(fixtureLine), fixtureLine);
      }
    }
  }
  return [...lines.values()];
};

/** a valid version, lower than any version of pob-dependencies */
const probeVersion = (index: number): string => `0.0.0-pob-harness.${index}`;

/**
 * The files of the fixture with a probe version on the ambiguous lines, to
 * run pob on.
 */
export const writeProbeVersions = (
  initialTree: ReadonlyMap<string, string>,
  lines: readonly FixtureLine[],
): Map<string, string> => {
  const files = new Map<string, string>();
  for (const [index, { path, line }] of lines.entries()) {
    const content = files.get(path) ?? initialTree.get(path);
    const dependency = parseDependencyLine(line);
    if (content === undefined || !dependency) continue;
    files.set(
      path,
      content
        .split("\n")
        .map((current) =>
          current === line
            ? dependency.withVersion(probeVersion(index))
            : current,
        )
        .join("\n"),
    );
  }
  return files;
};

/**
 * The ambiguous lines pob writes: in the tree pob left after a run on the
 * files of writeProbeVersions, their probe version is gone.
 */
export const findLinesWrittenByPob = (
  lines: readonly FixtureLine[],
  probedTree: ReadonlyMap<string, string>,
): Set<string> => {
  const contents = [...probedTree.values()];
  return new Set(
    lines
      .filter(
        (_, index) =>
          !contents.some((content) =>
            content.includes(`${probeVersion(index)}"`),
          ),
      )
      .map(lineKey),
  );
};

export interface FixtureState {
  initialTree: ReadonlyMap<string, string>;
  /** the ambiguous lines pob writes, from findLinesWrittenByPob */
  linesWrittenByPob?: ReadonlySet<string>;
}

export const replaceVersions = (
  result: HarnessResult,
  versions: DependencyVersions,
  { initialTree, linesWrittenByPob = new Set() }: FixtureState,
): HarnessResult => {
  const getInitialLines = createInitialLines(initialTree);
  return transformDependencyLines(result, (line, dependency, file) =>
    dependency.version === versions(dependency.name) &&
    (!getInitialLines(file.path).has(line) ||
      linesWrittenByPob.has(lineKey({ path: file.path, line })))
      ? dependency.withVersion(VERSION_PLACEHOLDER)
      : line,
  );
};

export const restoreVersions = (
  result: HarnessResult,
  versions: DependencyVersions,
): HarnessResult =>
  transformDependencyLines(result, (line, dependency) => {
    if (dependency.version !== VERSION_PLACEHOLDER) return line;
    const version = versions(dependency.name);
    if (version === undefined) {
      throw new Error(`${dependency.name} is no longer in pob-dependencies`);
    }
    return dependency.withVersion(version);
  });
