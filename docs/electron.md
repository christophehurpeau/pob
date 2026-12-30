# Electron apps

`app.type: "electron"` generates a desktop app run from its TypeScript sources, without a build: Electron strips the types, like node. electron-builder packages it for macOS, Windows and Linux.

In a monorepo:

```sh
pob add @scope/desktop --app electron
pnpm --filter @scope/desktop run start
```

## What pob generates

At each run:

- `electron` in the devDependencies, at an exact version: electron-builder reads it there, `electronVersion` is not needed in its config.
- `tsconfig.json`, for the node version of Electron (the maintenance LTS).
- `main`, `productName` and the `start` script, only when they are missing. `productName` comes from the package name: `voliere` for `@voliere/desktop`, `player` for `@scope/player-desktop`.

Once, when the package has neither `main`, `src/main.ts` nor `electron-builder.yml`: the scripts `build:mac`, `build:windows` and `build:linux`, and the files below. They then belong to the app, which removes the systems it does not target.

| File                   | Role                                                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `electron-builder.yml` | targets and fuses. Check `appId` before the first installation: it can no longer change afterwards                     |
| `src/main.ts`          | single instance, menus, a profile of its own in development                                                            |
| `src/mainWindow.ts`    | the window: sandboxed, its place kept from one start to the next, links to other sites opened in the browser           |
| `src/appProtocol.ts`   | serves `web/` at `app://bundle/`: the app starts without a network, and its page has a secure origin, with its storage |
| `src/permissions.ts`   | refuses the permissions the app does not list: Electron grants all of them by default                                  |
| `src/preload.cjs`      | what the page can reach of the computer, as `window.desktop`                                                           |
| `web/index.html`       | a placeholder for the pages of the app                                                                                 |

## Showing a web app

- In development, `DESKTOP_DEV_URL=http://localhost:8081 pnpm run start` opens a dev server instead of `web/`.
- Packaged, replace `web/**/*` in `electron-builder.yml` with the export of the other package, built first:

  ```yaml
  files:
    - from: ../app/dist
      to: web
      filter: ["**/*", "!**/*.map"]
  ```

A page is looked for as `/about.html`, then `/about/index.html`, then `/index.html`. The backend sees the origin `app://bundle`, to be allowed by its CORS.

A handler added with `ipcMain` checks who asks, with `isSameOrigin(event.senderFrame?.url ?? "", url)`.

## Left to the app

- The icon: `icon` in `electron-builder.yml`, a png of at least 512 pixels.
- The signature: without one, Windows shows a SmartScreen warning, and macOS refuses a downloaded app until it is allowed in the system settings.
- The updates: `electron-updater`, with `publish` in `electron-builder.yml`. macOS only updates a signed app.
- `electron-builder`, run by `npx` at the version written in the scripts: Renovate does not update it.

## Moving an existing app

Replace `untranspiled-node` with `electron` in its `pob.json`, and remove `electronVersion` from `electron-builder.yml`. pob does not touch its sources or its scripts.
