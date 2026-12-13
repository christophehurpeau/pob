import { UsageError } from "./UsageError.ts";
import { execCommand, execCommandWithInput } from "./execCommand.ts";
import type { Workspace } from "./packageUtils.ts";

const extractHostnameFromGheApiUrl = (gheApiUrl: string): string | null => {
  try {
    const url = new URL(gheApiUrl);
    return url.hostname || null;
  } catch {
    // fallback: try to strip protocol and path
    const m = /^https?:\/\/([^/]+)/.exec(gheApiUrl);
    return m?.[1] || null;
  }
};

const getGheHostname = (): string | null => {
  const { GHE_API_URL } = process.env;
  return GHE_API_URL ? extractHostnameFromGheApiUrl(GHE_API_URL) : null;
};

export async function ensureGhCliAvailable(
  workspace: Workspace,
  { useGhSession = false }: { useGhSession?: boolean } = {},
): Promise<void> {
  if (!useGhSession && !process.env.GH_TOKEN) {
    throw new UsageError(
      '"GH_TOKEN" environment variable required, or use --gh-session to use the gh CLI session',
    );
  }

  try {
    await execCommand(workspace, ["gh", "--version"]);
  } catch {
    throw new UsageError(
      'The "gh" CLI is required. Please install GitHub CLI: https://cli.github.com/',
    );
  }

  if (useGhSession) {
    const hostname = getGheHostname();
    try {
      await execCommand(workspace, [
        "gh",
        "auth",
        "status",
        ...(hostname ? ["--hostname", hostname] : []),
      ]);
    } catch (error) {
      throw new UsageError(
        `The gh CLI is not authenticated. Run "gh auth login", or set "GH_TOKEN".\n${String(error instanceof Error ? error.message : error)}`,
      );
    }
  }
}

interface ParsedGithubUrl {
  username: string;
  reponame: string;
}

const githubRegex = /^https?:\/\/github.com\/([^#/]+)\/([^#/]+?)(?:\.git)?$/;
export const parseGithubRepoUrl = (workspace: Workspace): ParsedGithubUrl => {
  const repository = workspace.pkg.repository;

  const url: string | undefined =
    typeof repository === "string" ? repository : repository?.url;

  if (!url) {
    throw new Error(
      "No repository URL found in manifest. Please add one and try again. https://docs.npmjs.com/cli/v9/configuring-npm/package-json#repository",
    );
  }
  const match = githubRegex.exec(url);

  if (!match) {
    throw new Error(`Invalid GitHub repository URL: "${url}"`);
  }
  const [, username, reponame] = match;
  if (!username || !reponame) {
    throw new Error(`Invalid GitHub repository URL: "${url}"`);
  }
  return { username, reponame };
};

export const createGhRelease = async (
  workspace: Workspace,
  opts: {
    parsedRepoUrl: ParsedGithubUrl;
    tag: string;
    title: string; // title is not necessary but slack release bot shows "undefined" if not provided
    body: string;
    prerelease: boolean;
    assets: string[];
  },
): Promise<void> => {
  const { parsedRepoUrl, tag, title, body, prerelease, assets } = opts;

  const args: string[] = [
    "release",
    "create",
    tag,
    ...assets,
    "--title",
    title,
    "--repo",
    `${parsedRepoUrl.username}/${parsedRepoUrl.reponame}`,
  ];

  if (prerelease) {
    args.push("--prerelease");
  }

  const hostname = getGheHostname();
  if (hostname) {
    args.push("--hostname", hostname);
  }

  try {
    await execCommandWithInput(
      workspace,
      ["gh", ...args, "--notes-file", "-"],
      body,
    );
  } catch (error) {
    // execCommandWithInput will include stdout/stderr in its error message when strict
    throw new Error(
      `gh release create failed: ${String(error instanceof Error ? error.message : error)}`,
      { cause: error },
    );
  }
};
