import fs from "node:fs";

const readFileIfExists = (path) => {
  try {
    return fs.readFileSync(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
};

/**
 * The git hooks install dependencies in the middle of a rebase. Rewriting a
 * tracked file, even with the same content, makes git see it as modified: the
 * rebase then stops at the first commit that changes this file.
 */
export function writeFileIfChanged(path, content, options) {
  if (readFileIfExists(path) === content) return;
  fs.writeFileSync(path, content, options);
}
