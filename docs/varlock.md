# varlock

`app.envLoader: "varlock"` loads and validates the env of a node app with [varlock](https://varlock.dev), from a committed `.env.schema`. For the app types `node`, `alp-node` and `untranspiled-node`:

```json
{
  "app": { "type": "node", "envLoader": "varlock" }
}
```

An app that already has `varlock` in its `dependencies` gets `"envLoader": "varlock"` on the next `pob update`.

## What pob generates

- `varlock` in `dependencies`: the app needs it at runtime.
- `.env.schema`, only when it is missing: then it belongs to the project.
- `scripts.dev`: `varlock run -- <package manager> run start`, when there is a `start` script and no other `dev` script. The env is resolved once, not on each restart by the watcher.
- `.gitignore`: `/.env*`, except `.env.schema`.

`"envLoader": false` removes the dependency and the generated `dev` script, and keeps `.env.schema`.

## What the project provides

- `import "varlock/auto-load";`, first in the entry of the app.
- Its variables in `.env.schema`, in place of `.env.example`: pob keeps an existing `.env.example`, delete it once its variables are moved.

A vite app needs `@varlock/vite-integration` instead, which pob does not set up. Its `.gitignore` still gets the env entries once it has a `.env.schema`.
