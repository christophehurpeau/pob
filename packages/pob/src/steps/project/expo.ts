import { isDeepStrictEqual } from "node:util";
import semver from "semver";
import type { JsonObject } from "../../engine/model.ts";

/** expo-router/html has no useServerDocumentContext before */
const serverDocumentSdk = 58;

export const isExpoBeforeServerDocument = (range: unknown): boolean => {
  if (typeof range !== "string" || !semver.validRange(range)) return false;
  const major = semver.minVersion(range)?.major;
  return major !== undefined && major < serverDocumentSdk;
};

/** the default document of expo-router */
export const htmlTemplate = `import { ScrollViewStyleReset, useServerDocumentContext } from "expo-router/html";
import type { PropsWithChildren } from "react";

export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <ScrollViewStyleReset />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
`;

export const createAppJson = (packageName: string): string => {
  const name = packageName.slice(packageName.indexOf("/") + 1);
  return `${JSON.stringify(
    {
      expo: {
        name,
        slug: name,
        plugins: ["expo-router"],
      },
    },
    null,
    2,
  )}\n`;
};

const isObject = (value: unknown): value is JsonObject =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const toNumericWeight = (definition: unknown): unknown =>
  isObject(definition) &&
  typeof definition.weight === "string" &&
  /^\d+$/.test(definition.weight)
    ? { ...definition, weight: Number(definition.weight) }
    : definition;

/** SDK 58 rejects a font weight written as a string */
const fixFontWeights = (options: unknown): unknown => {
  if (!isObject(options) || !isObject(options.android)) return options;
  const { fonts } = options.android;
  if (!Array.isArray(fonts)) return options;
  return {
    ...options,
    android: {
      ...options.android,
      fonts: fonts.map((font: unknown) =>
        isObject(font) && Array.isArray(font.fontDefinitions)
          ? {
              ...font,
              fontDefinitions: font.fontDefinitions.map(toNumericWeight),
            }
          : font,
      ),
    },
  };
};

const updatePlugin = (plugin: unknown): unknown => {
  if (!Array.isArray(plugin)) return plugin;
  const [name, options] = plugin as unknown[];
  if (name === "expo-font") {
    const fixed = fixFontWeights(options);
    return isDeepStrictEqual(fixed, options) ? plugin : [name, fixed];
  }
  return plugin;
};

export const updateExpoPlugins = (plugins: unknown[]): unknown[] =>
  plugins.map(updatePlugin);
