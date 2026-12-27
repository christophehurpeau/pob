export const npmRegistry = "https://registry.npmjs.org";

/** What npm publishes to hold the name of a package staged before it exists. */
const placeholderVersion = "0.0.0-stage";

/** Whether npm has a version of the package, its placeholder aside. */
export const isPublishedOnNpm = async (
  packageName: string,
): Promise<boolean> => {
  const response = await fetch(
    `${npmRegistry}/${encodeURIComponent(packageName)}`,
    { headers: { accept: "application/vnd.npm.install-v1+json" } },
  );
  if (response.status === 404) return false;
  if (!response.ok) {
    throw new Error(
      `Failed to read "${packageName}" on npm: ${response.status} ${response.statusText}`,
    );
  }
  const { versions = {} } = (await response.json()) as {
    versions?: Record<string, unknown>;
  };
  return Object.keys(versions).some(
    (version) => version !== placeholderVersion,
  );
};
