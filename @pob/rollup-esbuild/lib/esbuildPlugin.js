import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { transform } from "esbuild";
import { parseTsconfig } from "get-tsconfig";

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

const readTsconfig = (tsconfigPath) =>
  existsSync(tsconfigPath) ? parseTsconfig(tsconfigPath) : undefined;

/**
 * Compiles the source files of a pob package with esbuild, one file at a time:
 * rollup does the bundling. `extensions` are the source extensions of the env,
 * in resolution order (`.web.ts` before `.ts`).
 */
export const createEsbuildPlugin = ({ extensions, target, tsconfigPath }) => {
  let tsconfigRaw;

  return {
    name: "@pob/rollup-esbuild/esbuild-plugin",

    buildStart() {
      tsconfigRaw = readTsconfig(tsconfigPath);
    },

    resolveId(source, importer) {
      if (!importer || !source.startsWith(".")) return null;
      return (
        resolveRelativeImport(
          path.resolve(path.dirname(importer), source),
          extensions,
        ) ?? null
      );
    },

    async transform(code, id) {
      if (id.includes("\0")) return null;
      const loader = getLoader(id, extensions);
      if (!loader) return null;

      const result = await transform(code, {
        loader,
        format: loader === "json" ? "esm" : undefined,
        target,
        tsconfigRaw,
        sourcefile: id,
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
  };
};
