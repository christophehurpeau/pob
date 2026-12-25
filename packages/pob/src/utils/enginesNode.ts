/**
 * engines.node for each min major. Only the last major is open-ended: an odd
 * major in between misses features backported to the LTS below it.
 */
export const createEnginesNodeForMajor = (
  minVersions: Readonly<Record<string, string>>,
): ReadonlyMap<string, string> => {
  const versions = Object.entries(minVersions).toSorted(
    ([a], [b]) => Number(a) - Number(b),
  );
  return new Map(
    versions.map(([minMajor], index) => [
      minMajor,
      versions
        .slice(index)
        .map(([, version], i, { length }) =>
          i === length - 1 ? `>=${version}` : `^${version}`,
        )
        .join(" || "),
    ]),
  );
};
