import type { PackageContext } from "../../engine/context.ts";
import { parseRepositoryUrl } from "../../utils/misc.ts";
import { escapeHtml as e } from "./escapeHtml.ts";
import { getReviewtoolsReports } from "./reviewtools.ts";

/**
 * The badges of a README, in html, of what the workflow reports. None for a
 * private repository, known by its license as when pob creates it: the server
 * only answers for the public ones.
 */
export const listReviewtoolsBadges = (ctx: PackageContext): string[] => {
  const license = ctx.pkg.get<string>("license");
  const repository = parseRepositoryUrl(ctx.pkg.get("repository"));
  const reports = getReviewtoolsReports(ctx);
  if (
    !reports ||
    !license ||
    license === "UNLICENSED" ||
    repository?.gitHost !== "github"
  ) {
    return [];
  }
  const name = `${repository.gitAccount}/${repository.repoName}`;
  const workflow = `https://github.com/${name}/actions/workflows/reviewtools.yml`;
  const server = reports.url.replace(/\/$/, "");
  return [
    ...(reports.testRunner ? [{ tool: "coverage", label: "coverage" }] : []),
    ...(reports.bundledLibraries.length > 0
      ? [{ tool: "size", label: "bundle size" }]
      : []),
  ].map(
    ({ tool, label }) =>
      `<a href="${e(workflow)}"><img src="${e(`${server}/api/badges/github/${name}/${tool}.svg?project=${reports.project}`)}" alt="${label}"></a>`,
  );
};
