import fs from "node:fs/promises";
import path from "node:path";

export interface ReleaseAssetsPlaceholders {
  version: string;
  tag: string;
}

export const formatReleaseAssetsPattern = (
  pattern: string,
  { version, tag }: ReleaseAssetsPlaceholders,
): string => pattern.replaceAll("%v", version).replaceAll("%s", tag);

export const resolveReleaseAssets = async (
  cwd: string,
  pattern: string,
): Promise<string[]> => {
  const files: string[] = [];
  for await (const entry of fs.glob(pattern, { cwd, withFileTypes: true })) {
    if (entry.isFile()) {
      files.push(path.join(entry.parentPath, entry.name));
    }
  }
  return files.toSorted();
};
