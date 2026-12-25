import { statSync } from "node:fs";
import path from "node:path";
import { transform } from "esbuild";

const sourceExtensionPattern = /\.[jt]sx?$/;

export const getLoader = (id, extensions) => {
  const extension = path.extname(id);
  return extensions.includes(extension) ? extension.slice(1) : undefined;
};

export const getFileCandidates = (importPath, extensions) => {
  const pathWithoutExtension = importPath.replace(sourceExtensionPattern, "");
  return extensions.map((extension) => `${pathWithoutExtension}${extension}`);
};

export const getIndexCandidates = (directoryPath, extensions) =>
  extensions.map((extension) => path.join(directoryPath, `index${extension}`));

const isFile = (filePath) =>
  statSync(filePath, { throwIfNoEntry: false })?.isFile() ?? false;

const isDirectory = (filePath) =>
  statSync(filePath, { throwIfNoEntry: false })?.isDirectory() ?? false;

const findFile = (candidates) => candidates.find(isFile);

const resolveRelativeImport = (importPath, extensions) =>
  findFile(getFileCandidates(importPath, extensions)) ??
  (isDirectory(importPath)
    ? findFile(getIndexCandidates(importPath, extensions))
    : undefined);

/**
 * Compiles the source files of a pob package with esbuild, one file at a time:
 * rollup does the bundling. `extensions` are the source extensions of the env,
 * in resolution order (`.web.ts` before `.ts`).
 *
 * The tsconfig is not read: pob generates it from the same config, and the
 * only option it writes that changes esbuild's output is `"jsx": "react-jsx"`
 * when `jsx` is enabled, which is `jsx: "automatic"` here.
 */
export const createEsbuildPlugin = ({ extensions, target, jsx = false }) => ({
  name: "@pob/rollup-esbuild/esbuild-plugin",

  resolveId(source, importer) {
    if (!importer || !source.startsWith(".")) return null;
    return (
      resolveRelativeImport(
        path.resolve(path.dirname(importer), source),
        extensions,
      ) ?? null
    );
  },

  // The id of a module imported with attributes (`with { type: "json" }`)
  // ends with them, encoded as a query: the file is `rawId`.
  async transform(code, id, { rawId }) {
    if (rawId.includes("\0")) return null;
    const loader = getLoader(rawId, extensions);
    if (!loader) return null;

    const result = await transform(code, {
      loader,
      format: loader === "json" ? "esm" : undefined,
      target,
      jsx: jsx ? "automatic" : undefined,
      sourcefile: rawId,
      sourcemap: true,
    });

    for (const warning of result.warnings) {
      this.warn(
        warning.text,
        warning.location
          ? { line: warning.location.line, column: warning.location.column }
          : undefined,
      );
    }

    return { code: result.code, map: result.map };
  },
});
