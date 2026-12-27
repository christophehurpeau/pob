import type { PublishTimeLookup } from "./releaseAgeEntries.ts";

const timesByName = new Map<
  string,
  Promise<Record<string, string> | undefined>
>();

const fetchTimes = async (
  name: string,
): Promise<Record<string, string> | undefined> => {
  try {
    const response = await fetch(
      `https://registry.npmjs.org/${name.replaceAll("/", "%2F")}`,
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!response.ok) return undefined;
    const body = (await response.json()) as {
      time?: Record<string, string>;
    };
    return body.time;
  } catch {
    return undefined;
  }
};

/**
 * Publish time of a version, from the npm registry. Any failure gives
 * `undefined`: pob must not fail nor drop anything when offline.
 * `POB_OFFLINE` disables the lookup (harness, tests).
 */
export const fetchPublishTime: PublishTimeLookup = async (name, version) => {
  if (process.env.POB_OFFLINE) return undefined;
  let times = timesByName.get(name);
  if (!times) {
    times = fetchTimes(name);
    timesByName.set(name, times);
  }
  const allTimes = await times;
  const time = allTimes?.[version];
  if (!time) return undefined;
  const date = new Date(time);
  return Number.isNaN(date.getTime()) ? undefined : date;
};
