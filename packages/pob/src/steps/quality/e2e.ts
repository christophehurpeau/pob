import type { PackageContext } from "../../engine/context.ts";
import type { JsonObject } from "../../engine/model.ts";
import { defineStep } from "../../engine/step.ts";
import { hasVitestBrowserPlaywright } from "../settings.ts";
import { getE2eEnabled } from "./settings.ts";

const e2ePrepareScript = "test:e2e:prepare";
const playwrightConfigPath = "e2e/playwright.config.ts";
/** where playwright looks for its config when no -c is given */
const packageRootPlaywrightConfigPath = "playwright.config.ts";

/**
 * A playwright config wins over the vitest browser tests (like the stories of
 * storybook) which otherwise run as e2e tests. The config pob expects is in
 * e2e/, a package that keeps it at its root runs playwright without -c.
 */
const getE2eCommand = (ctx: PackageContext, initialPkg: JsonObject): string => {
  if (ctx.initial.exists(playwrightConfigPath)) {
    return `playwright test -c ${playwrightConfigPath}`;
  }
  if (ctx.initial.exists(packageRootPlaywrightConfigPath)) {
    return "playwright test";
  }
  return hasVitestBrowserPlaywright(initialPkg)
    ? "vitest run"
    : `playwright test -c ${playwrightConfigPath}`;
};

/**
 * The playwright library without the e2e runner pob installs with it: the
 * project uses it for something else (a screenshots script).
 */
const usesPlaywrightOutsideE2e = (pkg: JsonObject): boolean => {
  const devDependencies = (pkg.devDependencies ?? {}) as JsonObject;
  return !!devDependencies.playwright && !devDependencies["@playwright/test"];
};

/**
 * Playwright e2e tests. The .gitignore entries are written by the gitignore
 * step, gated on the same e2e flag.
 */
export const e2eStep = defineStep<PackageContext>({
  name: "e2e",
  when: (ctx) => !ctx.facts.isMonorepoRoot,
  writes: [
    "pkg.devDependencies",
    `pkg.scripts.${e2ePrepareScript}`,
    "pkg.scripts.test:e2e",
  ],
  run: (ctx) => {
    const enable = !!getE2eEnabled(ctx);
    const { pkg } = ctx;
    const initialPkg = ctx.initial.readJson<JsonObject>("package.json") ?? {};
    pkg.addOrRemoveDevDependencies(enable, ["@playwright/test"]);
    if (enable || hasVitestBrowserPlaywright(initialPkg)) {
      pkg.addDevDependencies(["playwright"]);
    } else if (!usesPlaywrightOutsideE2e(initialPkg)) {
      pkg.removeDevDependencies(["playwright"]);
    }
    const currentPrepare = pkg.get<string>(["scripts", e2ePrepareScript]);
    pkg.addOrRemoveScripts(enable, {
      // keeps the browsers added by hand, like webkit for iPhone projects
      [e2ePrepareScript]: currentPrepare?.startsWith("playwright install ")
        ? currentPrepare
        : "playwright install chromium",
      "test:e2e": getE2eCommand(ctx, initialPkg),
    });
  },
});
