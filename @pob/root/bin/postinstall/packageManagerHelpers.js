export const getPackageManagerCommands = (pm, isYarnBerry) => {
  if (pm.name === "yarn") {
    return {
      lockfile: "yarn.lock",
      pmRun: "yarn run",
      pmExec: "yarn",
      pmDlx: "npx",
      ciPreStep: `name: Enable Corepack
        run: corepack enable`,
      installOnCICommand: "yarn install --immutable",
      installMutableCommand: "yarn install",
      installOnDiffCommand: `yarn install ${
        isYarnBerry
          ? "--immutable"
          : "--prefer-offline --pure-lockfile --ignore-optional"
      }`,
      beforeDiffCommand: isYarnBerry
        ? `yarn config set logFilters --json '[
    {"code": "YN0002","level": "discard"},
    {"code": "YN0007","level": "discard"},
    {"code": "YN0008","level": "discard"},
    {"code": "YN0013","level": "discard"},
    {"code": "YN0018","level": "discard"},
    {"code": "YN0060","level": "discard"},
    {"code": "YN0061","level": "discard"}
  ]' > /dev/null`
        : "",
      afterDiffCommand: isYarnBerry
        ? "yarn config unset logFilters > /dev/null"
        : "",
    };
  }
  if (pm.name === "npm") {
    return {
      lockfile: "package-lock.json",
      pmRun: "npm run",
      pmExec: "npx --no-install",
      pmDlx: "npx",
      ciPreStep: "",
      installOnCICommand: "npm i",
      installMutableCommand: "npm i",
      installOnDiffCommand: "npm i",
    };
  }
  if (pm.name === "bun") {
    return {
      lockfile: "bun.lock",
      pmRun: "bun run",
      pmExec: "bun run",
      // npx sets npm_config_user_agent to npm, and bun install keeps it for
      // lifecycle scripts: pob-root-postinstall would then detect npm.
      pmDlx: "bunx",
      ciPreStep: `name: Install bun
        uses: oven-sh/setup-bun@v2`,
      installOnCICommand: "bun i --frozen-lockfile",
      installMutableCommand: "bun i",
      installOnDiffCommand: "bun i --frozen-lockfile",
    };
  }
  if (pm.name === "pnpm") {
    return {
      lockfile: "pnpm-lock.yaml",
      pmRun: "pnpm run",
      pmExec: "pnpm exec",
      // npx fails when devEngines.packageManager is pnpm.
      pmDlx: "pnpm dlx",
      // the version is read from devEngines.packageManager in package.json
      ciPreStep: `name: Install pnpm
        uses: pnpm/action-setup@v6`,
      installOnCICommand: "pnpm install --frozen-lockfile",
      // pnpm installs with --frozen-lockfile by default in CI
      installMutableCommand: "pnpm install --no-frozen-lockfile",
      installOnDiffCommand: "pnpm install --frozen-lockfile",
    };
  }

  throw new Error(
    `Package manager not supported: ${pm.name}. Please run with yarn, npm, bun or pnpm !`,
  );
};
