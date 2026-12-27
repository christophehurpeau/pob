/**
 * Checks and reports on the documents derived from the source code: the pages
 * of the documentation site (`website/`) and the agent skills shipped with the
 * packages (`skills/`). Each one lists in the `sources` of its frontmatter the
 * files it documents.
 */
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * @typedef {object} Frontmatter
 * @property {Map<string, string>} scalars
 * @property {Map<string, string[]>} lists
 */

/**
 * @typedef {object} DocumentFile
 * @property {"page" | "skill"} type
 * @property {string} file path of the document, relative to the root
 * @property {string[]} files every markdown file of the document: a skill has its references
 * @property {string[]} sources
 * @property {string[]} problems
 */

/**
 * @typedef {object} PackageInfo
 * @property {string} directory relative to the root, "" for the root
 * @property {string} name
 * @property {boolean} documented false for a private or deprecated package
 * @property {Record<string, string>} entries import specifier to source file
 */

/**
 * @typedef {object} CodeSample
 * @property {string} file
 * @property {number} line line of the first line of code
 * @property {string} extension
 * @property {string} code
 */

const websiteDirectory = "website";
const skillsDirectory = "skills";

// https://agentskills.io/specification
const skillDescriptionLimit = 1024;
const skillLineLimit = 500;
const skillNamePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** @param {string} value */
const toPosix = (value) => value.split(path.sep).join("/");

/** @param {string} value */
const unquote = (value) =>
  /^(["']).*\1$/.test(value) ? value.slice(1, -1) : value;

/** @param {string} value */
const stripComment = (value) => value.replace(/(?:^|\s)#.*$/, "").trim();

/**
 * Reads the subset of YAML the documents use: `key: value`, block scalars and
 * lists of `- item`.
 *
 * @param {string} content
 * @returns {Frontmatter | undefined}
 */
export const parseFrontmatter = (content) => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  if (!match?.[1]) return undefined;
  /** @type {Frontmatter} */
  const result = { scalars: new Map(), lists: new Map() };
  const lines = match[1].split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const keyMatch = /^([\w-]+):(.*)$/.exec(lines[index] ?? "");
    if (!keyMatch) continue;
    const [, key = "", rawRest = ""] = keyMatch;
    const rest = rawRest.trim();
    /** @type {string[]} */
    const block = [];
    while (
      index + 1 < lines.length &&
      /^(?:\s|-\s|$)/.test(lines[index + 1] ?? "")
    ) {
      block.push((lines[++index] ?? "").trim());
    }
    if (/^[>|][+-]?$/.test(rest)) {
      result.scalars.set(
        key,
        block.join(rest.startsWith(">") ? " " : "\n").trim(),
      );
    } else if (stripComment(rest) === "[]") {
      result.lists.set(key, []);
    } else if (stripComment(rest) === "") {
      result.lists.set(
        key,
        block
          .filter((line) => line.startsWith("- "))
          .map((line) => unquote(stripComment(line.slice(2)))),
      );
    } else {
      result.scalars.set(key, unquote([rest, ...block].join(" ").trim()));
    }
  }
  return result;
};

/**
 * @param {string} root
 * @param {string} directory relative to the root
 * @returns {string[]} the markdown files, relative to the root
 */
const listMarkdownFiles = (root, directory) => {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) return [];
  return fs
    .readdirSync(absolute, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.mdx?$/.test(file) && !file.includes("node_modules"))
    .map((file) => toPosix(path.join(directory, file)))
    .toSorted();
};

/**
 * @param {string} file
 * @returns {Record<string, any>}
 */
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

/**
 * @param {string} root
 * @returns {string[]} the directories of the packages, "" for the root
 */
const listPackageDirectories = (root) => {
  /** @type {string[] | { packages?: string[] }} */
  const workspaces = readJson(path.join(root, "package.json")).workspaces ?? [];
  const patterns = Array.isArray(workspaces)
    ? workspaces
    : (workspaces.packages ?? []);
  const directories = patterns.flatMap((pattern) =>
    fs
      .globSync(`${pattern}/package.json`, {
        cwd: root,
        exclude: (file) => String(file).includes("node_modules"),
      })
      .map((file) => toPosix(path.dirname(file))),
  );
  return ["", ...new Set(directories.toSorted())];
};

/**
 * The first file of a package export: its types, else its default.
 *
 * @param {unknown} value
 * @returns {string | undefined}
 */
const findExportedFile = (value) => {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return undefined;
  const conditions = /** @type {Record<string, unknown>} */ (value);
  if (typeof conditions.types === "string") return conditions.types;
  for (const condition of Object.values(conditions)) {
    const file = findExportedFile(condition);
    if (file) return file;
  }
  return undefined;
};

/**
 * `./dist/definitions/index.d.ts` is built from `src/index.ts`.
 *
 * @param {string} packageDirectory absolute
 * @param {string} exportedFile
 * @returns {string | undefined} absolute
 */
const findSourceFile = (packageDirectory, exportedFile) => {
  const built = /^\.\/dist\/(?:definitions\/)?(.+?)\.d\.ts$/.exec(exportedFile);
  const candidates = built
    ? [`src/${built[1]}.ts`, `src/${built[1]}.tsx`]
    : [exportedFile];
  return candidates
    .filter((file) => /\.[cm]?[jt]sx?$/.test(file))
    .map((file) => path.join(packageDirectory, file))
    .find((file) => fs.existsSync(file));
};

/**
 * @param {string} root
 * @returns {PackageInfo[]}
 */
export const readPackages = (root) =>
  listPackageDirectories(root).flatMap((directory) => {
    const packageDirectory = path.join(root, directory);
    const pkg = readJson(path.join(packageDirectory, "package.json"));
    if (!pkg.name) return [];
    /** @type {Record<string, string>} */
    const entries = {};
    const exportsField = pkg.exports ?? { ".": pkg.types ?? pkg.main };
    const exportsBySubpath =
      typeof exportsField === "string" ||
      !Object.keys(exportsField).some((key) => key.startsWith("."))
        ? { ".": exportsField }
        : exportsField;
    for (const [subpath, value] of Object.entries(exportsBySubpath)) {
      const exportedFile = findExportedFile(value);
      const source =
        exportedFile && findSourceFile(packageDirectory, exportedFile);
      if (source) {
        entries[`${pkg.name}${subpath.slice(1)}`] = toPosix(
          path.relative(root, source),
        );
      }
    }
    return [
      {
        directory,
        name: pkg.name,
        documented:
          !pkg.private && !/^deprecated\b/i.test(pkg.description ?? ""),
        entries,
      },
    ];
  });

/**
 * @param {string} root
 * @param {string[] | undefined} sources
 * @returns {string[]}
 */
const getSourcesProblems = (root, sources) => {
  if (!sources) {
    return ['no "sources" in the frontmatter: list the files it documents'];
  }
  return sources
    .filter(
      (source) =>
        !fs.statSync(path.join(root, source), { throwIfNoEntry: false }),
    )
    .map((source) => `source does not exist: ${source}`);
};

/**
 * @param {string} root
 * @param {string} file
 * @returns {DocumentFile}
 */
const readPage = (root, file) => {
  const frontmatter = parseFrontmatter(
    fs.readFileSync(path.join(root, file), "utf8"),
  );
  const sources = frontmatter?.lists.get("sources");
  const problems = getSourcesProblems(root, sources);
  for (const key of ["title", "description"]) {
    if (!frontmatter?.scalars.get(key)) {
      problems.push(`no "${key}" in the frontmatter`);
    }
  }
  return {
    type: "page",
    file,
    files: [file],
    sources: sources ?? [],
    problems,
  };
};

/**
 * @param {string} root
 * @param {string} directory the directory of the skill
 * @returns {DocumentFile}
 */
const readSkill = (root, directory) => {
  const file = `${directory}/SKILL.md`;
  const directoryName = path.posix.basename(directory);
  const content = fs.readFileSync(path.join(root, file), "utf8");
  const frontmatter = parseFrontmatter(content);
  const sources = frontmatter?.lists.get("sources");
  const problems = getSourcesProblems(root, sources);
  const name = frontmatter?.scalars.get("name");
  if (name !== directoryName) {
    problems.push(`name must be "${directoryName}", the directory name`);
  }
  if (!skillNamePattern.test(directoryName)) {
    problems.push("name must be lowercase words joined by single hyphens");
  }
  const description = frontmatter?.scalars.get("description") ?? "";
  if (!description) problems.push('no "description" in the frontmatter');
  if (description.length > skillDescriptionLimit) {
    problems.push(
      `description is ${description.length} characters (max ${skillDescriptionLimit})`,
    );
  }
  const lineCount = content.trimEnd().split("\n").length;
  if (lineCount > skillLineLimit) {
    problems.push(
      `${lineCount} lines (max ${skillLineLimit}): split into references/`,
    );
  }
  return {
    type: "skill",
    file,
    files: listMarkdownFiles(root, directory),
    sources: sources ?? [],
    problems,
  };
};

/**
 * @param {string} root
 * @param {PackageInfo[]} packages
 * @returns {DocumentFile[]}
 */
export const readDocuments = (root, packages) => [
  ...listMarkdownFiles(root, websiteDirectory).map((file) =>
    readPage(root, file),
  ),
  ...["", ...packages.map(({ directory }) => directory)]
    .filter((directory, index, all) => all.indexOf(directory) === index)
    .flatMap((directory) => {
      const skills = path.posix.join(directory, skillsDirectory);
      if (!fs.existsSync(path.join(root, skills))) return [];
      return fs
        .readdirSync(path.join(root, skills))
        .filter((name) =>
          fs.existsSync(path.join(root, skills, name, "SKILL.md")),
        )
        .toSorted()
        .map((name) => readSkill(root, `${skills}/${name}`));
    }),
];

/** @param {string} name */
const escapeRegExp = (name) => name.replaceAll("$", String.raw`\$`);

/**
 * @param {string} content
 * @param {string} name
 * @returns {boolean} whether the JSDoc of a declaration excludes it from the public documentation
 */
const isHiddenDeclaration = (content, name) => {
  const jsdoc = new RegExp(
    String.raw`/\*\*((?:(?!\*/)[\s\S])*)\*/\s*(?:export\s+)?(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(?:function\*?|const|let|class|interface|type|enum)\s+${escapeRegExp(name)}(?![\w$])`,
  ).exec(content)?.[1];
  return !!jsdoc && /@(?:deprecated|internal)\b/.test(jsdoc);
};

/**
 * The exported names of a module and of the local modules it re-exports.
 * Deprecated and internal declarations are left out.
 *
 * @param {string} file absolute
 * @param {Set<string>} [visited]
 * @returns {Set<string>}
 */
export const listExports = (file, visited = new Set()) => {
  /** @type {Set<string>} */
  const names = new Set();
  if (visited.has(file)) return names;
  visited.add(file);
  const content = fs.readFileSync(file, "utf8");
  /** @param {string} specifier */
  const resolveLocal = (specifier) => {
    if (!specifier.startsWith(".")) return undefined;
    const base = path.resolve(path.dirname(file), specifier);
    return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find(
      (candidate) =>
        fs.statSync(candidate, { throwIfNoEntry: false })?.isFile(),
    );
  };

  for (const [, name = ""] of content.matchAll(
    /^export\s+(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(?:function\*?|const|let|class|interface|type|enum)\s+([\w$]+)/gm,
  )) {
    if (!isHiddenDeclaration(content, name)) names.add(name);
  }
  for (const [, list = "", specifier] of content.matchAll(
    /^export\s+(?:type\s+)?\{([^}]*)\}(?:\s*from\s*["']([^"']+)["'])?/gm,
  )) {
    const module = specifier ? resolveLocal(specifier) : file;
    const moduleContent = module && fs.readFileSync(module, "utf8");
    for (const item of list.replaceAll(/\/\/.*$/gm, "").split(",")) {
      const [local = "", exported = local] = item
        .trim()
        .replace(/^type\s+/, "")
        .split(/\s+as\s+/);
      if (!exported || exported === "default") continue;
      if (moduleContent && isHiddenDeclaration(moduleContent, local)) continue;
      names.add(exported);
    }
  }
  for (const [, specifier = ""] of content.matchAll(
    /^export\s+(?:type\s+)?\*\s*from\s*["']([^"']+)["']/gm,
  )) {
    const module = resolveLocal(specifier);
    if (module) {
      for (const name of listExports(module, visited)) names.add(name);
    }
  }
  return names;
};

/**
 * @param {string} root
 * @param {PackageInfo[]} packages
 * @param {DocumentFile[]} documents
 * @returns {{ specifier: string; name: string }[]} the public exports no page of the site names
 */
export const findUndocumentedExports = (root, packages, documents) => {
  const pages = documents.filter(({ type }) => type === "page");
  if (pages.length === 0) return [];
  const words = new Set(
    pages.flatMap(
      ({ file }) =>
        fs.readFileSync(path.join(root, file), "utf8").match(/[\w$]+/g) ?? [],
    ),
  );
  return packages
    .filter(({ documented }) => documented)
    .flatMap(({ entries }) =>
      Object.entries(entries).flatMap(([specifier, source]) =>
        [...listExports(path.join(root, source))]
          .filter((name) => !words.has(name))
          .map((name) => ({ specifier, name })),
      ),
    );
};

/**
 * The TypeScript code blocks, except those marked `no-check`.
 *
 * @param {string} file
 * @param {string} content
 * @returns {CodeSample[]}
 */
export const extractSamples = (file, content) => {
  /** @type {CodeSample[]} */
  const samples = [];
  const lines = content.split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const opening = /^(\s*)(`{3,})([^`]*)$/.exec(lines[index] ?? "");
    if (!opening) continue;
    const [, indent = "", fence = "", info = ""] = opening;
    const [language = "", ...meta] = info.trim().split(/\s+/);
    const start = index + 1;
    index = start;
    while (
      index < lines.length &&
      !(lines[index] ?? "").trim().startsWith(fence)
    ) {
      index++;
    }
    const extension = { ts: "ts", typescript: "ts", tsx: "tsx" }[language];
    if (!extension || meta.includes("no-check")) continue;
    samples.push({
      file,
      line: start + 1,
      extension,
      code: lines
        .slice(start, index)
        .map((line) =>
          line.startsWith(indent) ? line.slice(indent.length) : line,
        )
        .join("\n"),
    });
  }
  return samples;
};

/** @param {string} root */
const findTypescriptBin = (root) =>
  ["tsrs", "tsc"]
    .map((name) => path.join(root, "node_modules/.bin", name))
    .find((bin) => fs.existsSync(bin));

/**
 * Type-checks each sample as its own module, against the sources of the
 * packages: no build needed.
 *
 * @param {string} root
 * @param {PackageInfo[]} packages
 * @param {DocumentFile[]} documents
 * @returns {{ count: number; errors: string[] }}
 */
export const checkSamples = (root, packages, documents) => {
  const samples = documents
    .flatMap(({ files }) => files)
    .flatMap((file) =>
      extractSamples(file, fs.readFileSync(path.join(root, file), "utf8")),
    );
  if (samples.length === 0) return { count: 0, errors: [] };
  const bin = findTypescriptBin(root);
  if (!bin) throw new Error("tsrs or tsc is required to check the samples");

  const directory = path.join(root, "node_modules/.cache/pob-docs");
  fs.rmSync(directory, { recursive: true, force: true });
  fs.mkdirSync(directory, { recursive: true });
  /** @type {Map<string, string>} */
  const documentByFile = new Map();
  for (const { file, line, extension, code } of samples) {
    const name = `${file.replaceAll(/[^\w.-]/g, "__")}.L${line}.${extension}`;
    documentByFile.set(name, file);
    // the code keeps its line number in the document
    fs.writeFileSync(
      path.join(directory, name),
      `${"\n".repeat(line - 1)}${code}\nexport {};\n`,
    );
  }
  fs.writeFileSync(
    path.join(directory, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "esnext",
        module: "esnext",
        moduleResolution: "bundler",
        lib: ["esnext", "dom", "dom.iterable"],
        jsx: "react-jsx",
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        allowImportingTsExtensions: true,
        types: fs.existsSync(path.join(root, "node_modules/@types/node"))
          ? ["node"]
          : [],
        paths: Object.fromEntries(
          packages.flatMap(({ entries }) =>
            Object.entries(entries).map(([specifier, source]) => [
              specifier,
              [path.join(root, source)],
            ]),
          ),
        ),
      },
      files: [...documentByFile.keys()],
    }),
  );

  const { status, stdout, stderr, error } = spawnSync(
    bin,
    ["-p", directory, "--pretty", "false"],
    { cwd: directory, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  if (error) throw error;
  /** @type {string[]} */
  const errors = [];
  let otherOutput = `${stderr}`;
  let inSample = false;
  for (const line of stdout.split("\n")) {
    const match = /^([^\s(][^(]*)\((\d+),(\d+)\): (.*)$/.exec(line);
    if (match) {
      const [, file = "", lineNumber, column, message] = match;
      const document = documentByFile.get(path.basename(file));
      // errors of the sources are reported by the tsc of the project
      inSample = !!document;
      if (document) {
        errors.push(`${document}:${lineNumber}:${column} ${message}`);
      }
    } else if (/^\s+\S/.test(line)) {
      if (inSample) errors.push(line);
    } else if (line.startsWith("error ")) {
      otherOutput += `${line}\n`;
    }
  }
  // a wrong configuration or a crash must not pass as "no error"
  if (otherOutput.trim() || (status !== 0 && !stdout.trim())) {
    throw new Error(
      `${path.basename(bin)} failed (${status}): ${otherOutput.trim()}`,
    );
  }
  return { count: samples.length, errors };
};

/**
 * @param {string} root
 * @param {string[]} args
 */
const git = (root, args) =>
  execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  }).trimEnd();

/**
 * @param {string} root
 * @returns {string} the tag of the last release
 */
export const getLastReleaseTag = (root) => {
  try {
    return git(root, ["describe", "--tags", "--abbrev=0"]);
  } catch {
    throw new Error("No tag to compare with: use --base <ref>");
  }
};

/**
 * @param {string} root
 * @param {string} base
 * @returns {Set<string>} the files changed from the merge base to the working tree, new files included
 */
export const listChangedFiles = (root, base) => {
  const mergeBase = git(root, ["merge-base", base, "HEAD"]);
  const outputs = [
    git(root, [
      "diff",
      "--name-only",
      "--no-renames",
      "--relative",
      "-z",
      mergeBase,
    ]),
    git(root, ["ls-files", "--others", "--exclude-standard", "-z"]),
  ];
  return new Set(
    outputs.flatMap((output) => output.split("\0")).filter(Boolean),
  );
};

/**
 * @param {DocumentFile[]} documents
 * @param {Set<string>} changedFiles
 * @returns {{ document: DocumentFile; changedSources: string[]; updated: boolean }[]} the documents whose sources changed
 */
export const findDocumentsToReview = (documents, changedFiles) =>
  documents.flatMap((document) => {
    const changedSources = document.sources.filter((source) =>
      changedFiles.has(source),
    );
    if (changedSources.length === 0) return [];
    return [
      {
        document,
        changedSources,
        updated: document.files.some((file) => changedFiles.has(file)),
      },
    ];
  });
