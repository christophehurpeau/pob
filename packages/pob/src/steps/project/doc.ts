import type { PackageContext } from "../../engine/context.ts";
import { defineStep } from "../../engine/step.ts";
import { getProjectKind } from "../settings.ts";
import type { AgentDocsOptions, SiteOptions } from "./docTemplates.ts";
import {
  renderDocsRule,
  renderDocsSkill,
  renderHomePage,
  renderRspressConfig,
} from "./docTemplates.ts";
import { parseGitRepository } from "./readme.ts";
import { getProjectLibSettings } from "./settings.ts";

const rspressConfigPath = "rspress.config.mjs";
// named after pob: a project can have its own rule or skill about documentation
const rulePath = ".claude/rules/pob-docs.md";
const skillPath = ".claude/skills/pob-docs/SKILL.md";

const getSiteOptions = (ctx: PackageContext): SiteOptions => {
  const { gitHost, gitAccount, gitName } = parseGitRepository(
    ctx.pkg.get("repository"),
  );
  return {
    title: (ctx.pkg.get<string>("name") ?? "").replace(/-monorepo$/, ""),
    description: ctx.pkg.get<string>("description") || undefined,
    github:
      gitHost === "github" && gitAccount && gitName
        ? { account: gitAccount, name: gitName }
        : undefined,
  };
};

const getAgentDocsOptions = (ctx: PackageContext): AgentDocsOptions => {
  const { documentation, skills } = ctx.facts.isMonorepoRoot
    ? {
        documentation: !!ctx.config.monorepo?.documentation,
        skills: !!ctx.config.monorepo?.skills,
      }
    : getProjectLibSettings(ctx);
  return {
    documentation,
    skills,
    workspaces: ctx.facts.isMonorepoRoot
      ? (ctx.pkg.get<string[]>("workspaces") ?? [])
      : undefined,
    packageManager: ctx.facts.packageManager,
  };
};

/**
 * The documentation site and the published agent skills, for libs and monorepo
 * roots: what builds and checks them, and tells the agents to keep them up to
 * date.
 */
export const docStep = defineStep<PackageContext>({
  name: "doc",
  when: (ctx) => getProjectKind(ctx) !== "app",
  reads: ["pkg.name", "pkg.description", "pkg.repository", "pkg.workspaces"],
  writes: [
    "pkg.devDependencies",
    "pkg.scripts.docs:dev",
    "pkg.scripts.docs:build",
    "pkg.scripts.docs:check",
    `files:${rspressConfigPath}`,
    "files:website/index.md",
    `files:${rulePath}`,
    `files:${skillPath}`,
  ],
  run(ctx) {
    const { pkg, output } = ctx;
    const options = getAgentDocsOptions(ctx);
    const { documentation, skills } = options;

    if (documentation) {
      const siteOptions = getSiteOptions(ctx);
      output.owned(rspressConfigPath, renderRspressConfig(siteOptions), {
        format: "oxfmt",
      });
      output.seed("website/index.md", renderHomePage(siteOptions), {
        format: "oxfmt",
      });
    } else {
      output.removed(rspressConfigPath);
    }

    if (documentation || skills) {
      output.owned(rulePath, renderDocsRule(options), { format: "oxfmt" });
      output.owned(skillPath, renderDocsSkill(options), { format: "oxfmt" });
    } else {
      output.removed(rulePath);
      output.removed(skillPath);
    }

    pkg.addOrRemoveDevDependencies(documentation, ["@rspress/core"]);
    pkg.addOrRemoveScripts(documentation, {
      "docs:dev": "rspress dev",
      "docs:build": "rspress build",
    });
    pkg.addOrRemoveScripts(documentation || skills, {
      "docs:check": "pob-docs check",
    });
  },
});
