/**
 * The files a new Electron app starts from, written once: they then belong to
 * the app. See docs/electron.md.
 */

export const electronBuilderConfigPath = "electron-builder.yml";

/** Run through npx by the apps: it is no dependency of theirs. */
export const electronBuilderVersion = "26.18.0";

export const electronBuilderTemplate = (appId: string): string =>
  String.raw`# What the systems know the app by: never change it once it is installed.
appId: ${appId}
directories:
  output: dist
files:
  - package.json
  - src/**/*
  - "!src/**/*.test.ts"
  # The pages of the app. For the web export of another package, built first:
  # - from: ../app/dist
  #   to: web
  #   filter: ["**/*", "!**/*.map"]
  - web/**/*
# icon: assets/icon.png
electronFuses:
  runAsNode: false
  enableNodeOptionsEnvironmentVariable: false
  enableNodeCliInspectArguments: false
  enableEmbeddedAsarIntegrityValidation: true
  onlyLoadAppFromAsar: true
  resetAdHocDarwinSignature: true
mac:
  target:
    - target: dmg
      arch: universal
win:
  target:
    - target: nsis
      arch: x64
# A double click installs it for the user, without a question or an admin.
nsis:
  oneClick: true
  perMachine: false
linux:
  category: Utility
  target:
    - target: AppImage
      arch: x64
`;

const mainTemplate = `import { join } from "node:path";
import { Menu, app, dialog, session } from "electron";
import { appUrl, registerAppScheme, serveAppFiles } from "./appProtocol.ts";
import { createMainWindow } from "./mainWindow.ts";
import { restrictPermissions } from "./permissions.ts";

/** Development only: a dev server to open instead of web/. */
const { DESKTOP_DEV_URL } = process.env;

const start = (): void => {
  // In development, the default menu has the reload and the devtools.
  if (app.isPackaged) {
    // macOS takes Cmd+Q and Cmd+C from the menus; elsewhere they need none.
    Menu.setApplicationMenu(
      process.platform === "darwin"
        ? Menu.buildFromTemplate([
            { role: "appMenu" },
            { role: "editMenu" },
            { role: "windowMenu" },
          ])
        : null,
    );
  }

  const url = app.isPackaged ? appUrl : (DESKTOP_DEV_URL ?? appUrl);
  serveAppFiles(session.defaultSession, join(import.meta.dirname, "../web"));
  restrictPermissions(session.defaultSession, url);
  const window = createMainWindow(url);
  app.on("second-instance", () => {
    if (window.isMinimized()) window.restore();
    window.focus();
  });
};

if (!app.isPackaged) {
  // Apart from the installed app, which can then run at the same time.
  app.setPath(
    "userData",
    join(app.getPath("appData"), \`\${app.getName()} dev\`),
  );
}
registerAppScheme();
app.on("window-all-closed", () => {
  app.quit();
});

if (app.requestSingleInstanceLock()) {
  // Electron is only ready once this module has run: an \`await\` never ends.
  // oxlint-disable-next-line unicorn/prefer-top-level-await -- see above
  app
    .whenReady()
    .then(start)
    .catch((error: unknown) => {
      dialog.showErrorBox(
        \`\${app.getName()} could not start\`,
        error instanceof Error ? error.message : String(error),
      );
      app.exit(1);
    });
} else {
  app.quit();
}
`;

const mainWindowTemplate = `import { join } from "node:path";
import { BrowserWindow, shell } from "electron";
import { externalUrl } from "./externalUrl.ts";
import { isSameOrigin } from "./origin.ts";

const retryMs = 1000;
const abortedCode = -3;

const openOutside = (url: string): void => {
  const opened = externalUrl(url);
  if (opened !== null) shell.openExternal(opened).catch(console.error);
};

export const createMainWindow = (url: string): BrowserWindow => {
  const window = new BrowserWindow({
    name: "main",
    windowStatePersistence: true,
    width: 1280,
    height: 800,
    webPreferences: {
      preload: join(import.meta.dirname, "preload.cjs"),
      sandbox: true,
      contextIsolation: true,
    },
  });
  const { webContents } = window;

  webContents.setWindowOpenHandler(({ url: opened }) => {
    openOutside(opened);
    return { action: "deny" };
  });
  // The page has what preload.cjs gives: no other site may take its place.
  webContents.on("will-navigate", (event) => {
    if (isSameOrigin(event.url, url)) return;
    event.preventDefault();
    openOutside(event.url);
  });

  const load = (): void => {
    if (window.isDestroyed()) return;
    // Told by \`did-fail-load\` too.
    window.loadURL(url).catch(() => {});
  };
  // In development, the dev server may start after the window.
  webContents.on("did-fail-load", (_event, code, _text, _url, isMainFrame) => {
    if (isMainFrame && code !== abortedCode) setTimeout(load, retryMs);
  });
  load();
  return window;
};
`;

const appProtocolTemplate = `import { pathToFileURL } from "node:url";
import type { Session } from "electron";
import { net, protocol } from "electron";
import { getAppFileCandidates } from "./appFiles.ts";
import { isSameOrigin } from "./origin.ts";

const scheme = "app";

/** What the page stores belongs to this address: changing it loses it. */
export const appUrl = \`\${scheme}://bundle/\`;

/** A page of the app is then like one of an https site. Before it is ready. */
export const registerAppScheme = (): void => {
  protocol.registerSchemesAsPrivileged([
    {
      scheme,
      privileges: { standard: true, secure: true, supportFetchAPI: true },
    },
  ]);
};

const fetchAppFile = async (
  directory: string,
  url: string,
): Promise<Response> => {
  if (isSameOrigin(url, appUrl)) {
    for (const file of getAppFileCandidates(directory, url)) {
      try {
        return await net.fetch(pathToFileURL(file).href);
      } catch {
        // Not there: the next one may be.
      }
    }
  }
  return new Response(undefined, { status: 404 });
};

export const serveAppFiles = (session: Session, directory: string): void => {
  session.protocol.handle(scheme, ({ url }) => fetchAppFile(directory, url));
};
`;

const appFilesTemplate = `import { join, sep } from "node:path";

const decodePath = (pathname: string): string | undefined => {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
};

/** Not a script nor an image, whose absence is to be told. */
const isPagePath = (path: string): boolean => !/\\.\\w+$/.test(path);

/** The files that may answer, the first found wins. None out of the directory. */
export const getAppFileCandidates = (
  directory: string,
  url: string,
): string[] => {
  const path = decodePath(new URL(url).pathname);
  if (path === undefined) return [];
  const names = [
    ...(path === "/" ? [] : [\`\${path}.html\`, \`\${path}/index.html\`, path]),
    ...(isPagePath(path) ? ["/index.html"] : []),
  ];
  return names
    .map((name) => join(directory, name))
    .filter((file) => file.startsWith(\`\${directory}\${sep}\`));
};
`;

const appFilesTestTemplate = `import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { getAppFileCandidates } from "./appFiles.ts";

const directory = join("/", "app", "web");

describe("getAppFileCandidates", () => {
  test("looks for the page before the file, then for the index", () => {
    expect(getAppFileCandidates(directory, "app://bundle/about?a=1")).toEqual([
      join(directory, "about.html"),
      join(directory, "about/index.html"),
      join(directory, "about"),
      join(directory, "index.html"),
    ]);
  });

  test("answers the root with the index", () => {
    expect(getAppFileCandidates(directory, "app://bundle/")).toEqual([
      join(directory, "index.html"),
    ]);
  });

  test("does not answer a missing script with a page", () => {
    expect(
      getAppFileCandidates(directory, "app://bundle/old.js"),
    ).not.toContain(join(directory, "index.html"));
  });

  test("decodes the name of a file", () => {
    expect(
      getAppFileCandidates(directory, "app://bundle/a%20b.png"),
    ).toContain(join(directory, "a b.png"));
  });

  test.each([
    "app://bundle/..%2F..%2Fetc%2Fpasswd.txt",
    "app://bundle/..%2Fweb-secrets.txt",
    "app://bundle/%E0%A4%A",
  ])("never leaves the directory: %s", (url) => {
    expect(getAppFileCandidates(directory, url)).toEqual([]);
  });
});
`;

const originTemplate = `/** \`URL.origin\` is "null" for a scheme that is not of the web, like app: */
const getOrigin = (url: string): string | null => {
  const parsed = URL.parse(url);
  return parsed && \`\${parsed.protocol}//\${parsed.host}\`;
};

export const isSameOrigin = (url: string, otherUrl: string): boolean => {
  const origin = getOrigin(url);
  return origin !== null && origin === getOrigin(otherUrl);
};
`;

const originTestTemplate = `import { expect, test } from "vitest";
import { isSameOrigin } from "./origin.ts";

test.each([
  ["app://bundle/about", "app://bundle/", true],
  ["app://other/", "app://bundle/", false],
  ["http://localhost:8081/a", "http://localhost:8081", true],
  ["http://localhost:8082/a", "http://localhost:8081", false],
  ["https://bundle/", "app://bundle/", false],
  ["", "", false],
])("isSameOrigin(%j, %j) is %s", (url, otherUrl, expected) => {
  expect(isSameOrigin(url, otherUrl)).toBe(expected);
});
`;

const externalUrlTemplate = `const openedProtocols: ReadonlySet<string> = new Set([
  "http:",
  "https:",
  "mailto:",
]);

/**
 * What may be handed to the system, or null: it would start an application for
 * some links.
 */
export const externalUrl = (url: string): string | null => {
  const parsed = URL.parse(url);
  return parsed !== null && openedProtocols.has(parsed.protocol)
    ? parsed.href
    : null;
};
`;

const externalUrlTestTemplate = `import { expect, test } from "vitest";
import { externalUrl } from "./externalUrl.ts";

test.each(["https://example.com/a?b#c", "mailto:someone@example.com"])(
  "opens %s",
  (url) => {
    expect(externalUrl(url)).toBe(url);
  },
);

test.each([
  "file:///Applications/Calculator.app",
  "ms-settings:display",
  "smb://server/share",
  "not a url",
])("does not open %s", (url) => {
  expect(externalUrl(url)).toBeNull();
});
`;

const permissionsTemplate = `import type { Session } from "electron";
import { isSameOrigin } from "./origin.ts";

/** What the app needs, and nothing else: "notifications", "media"... */
const allowed: ReadonlySet<string> = new Set(["clipboard-sanitized-write"]);

/** Without it, Electron grants everything to every page. */
export const restrictPermissions = (session: Session, url: string): void => {
  session.setPermissionRequestHandler(
    (_contents, permission, answer, { requestingUrl }) => {
      answer(allowed.has(permission) && isSameOrigin(requestingUrl, url));
    },
  );
  session.setPermissionCheckHandler(
    (_contents, permission, requestingOrigin) =>
      allowed.has(permission) && isSameOrigin(requestingOrigin, url),
  );
};
`;

const preloadTemplate = `"use strict";

// CommonJS: the preload of a sandboxed page can be nothing else.
const { contextBridge } = require("electron");

// All that the page can reach of the computer, as \`window.desktop\`.
contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});
`;

const indexHtmlTemplate = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Desktop app</title>
  </head>
  <body>
    <h1>Desktop app</h1>
  </body>
</html>
`;

export const electronSourceTemplates: Readonly<Record<string, string>> = {
  "src/main.ts": mainTemplate,
  "src/mainWindow.ts": mainWindowTemplate,
  "src/appProtocol.ts": appProtocolTemplate,
  "src/appFiles.ts": appFilesTemplate,
  "src/appFiles.test.ts": appFilesTestTemplate,
  "src/origin.ts": originTemplate,
  "src/origin.test.ts": originTestTemplate,
  "src/externalUrl.ts": externalUrlTemplate,
  "src/externalUrl.test.ts": externalUrlTestTemplate,
  "src/permissions.ts": permissionsTemplate,
  "src/preload.cjs": preloadTemplate,
  "web/index.html": indexHtmlTemplate,
};
