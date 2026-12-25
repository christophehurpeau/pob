// Finds and renews npm trusted publishers that never published.
// npm expires a trusted publisher without a successful publish within 2 days,
// see https://docs.npmjs.com/trusted-publishers/
//
// Usage:
//   node scripts/npm-trust-renew.ts                       list the candidates
//   node scripts/npm-trust-renew.ts <package...>          delete and recreate
//     --release       then run the release workflow
//     --publish-only  then run it for the last tagged release, without a new
//                     version (the workflow needs the publish-only input of pob)
//     --force         even if already published by a trusted publisher
//
// npm asks for 2FA in the browser: check "skip for the next 5 minutes".
import { spawnSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

interface TrustConfig {
  id: string;
  type: string;
  file: string;
  repository: string;
  environment?: string;
  permissions?: string[];
}

interface NpmError {
  code?: string;
  summary?: string;
  authUrl?: string;
  doneUrl?: string;
}

interface PackageInfo {
  repository: string | undefined;
  publishedWithOidc: boolean;
}

const REGISTRY = "https://registry.npmjs.org/";
// recommended by `npm help trust`, to avoid rate limiting
const DELAY_BETWEEN_PACKAGES = 2000;

function run(
  command: string,
  args: string[],
  env: Record<string, string> = {},
): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    env: { ...process.env, ...env },
    maxBuffer: 100 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  return result;
}

function parseNpmError(stdout: string): NpmError | undefined {
  try {
    return (JSON.parse(stdout) as { error?: NpmError }).error;
  } catch {
    return undefined;
  }
}

async function authenticate(authUrl: string, doneUrl: string): Promise<string> {
  if (
    !authUrl.startsWith("https://www.npmjs.com/") ||
    !doneUrl.startsWith(REGISTRY)
  ) {
    throw new Error("Unexpected npm authentication url");
  }
  console.log(`Authenticate in your browser: ${authUrl}`);
  if (process.platform === "darwin") run("open", [authUrl]);

  const deadline = Date.now() + 5 * 60 * 1000;
  while (Date.now() < deadline) {
    const response = await fetch(doneUrl);
    if (response.status === 200) {
      const { token } = (await response.json()) as { token: string };
      return token;
    }
    if (response.status !== 202) {
      throw new Error(`npm authentication failed (${response.status})`);
    }
    await sleep(Number(response.headers.get("retry-after") ?? 2) * 1000);
  }
  throw new Error("npm authentication timed out");
}

async function npm(args: string[]): Promise<string> {
  // by env: `npm trust revoke` has no --json flag, and the otp stays out of argv
  const env = { NPM_CONFIG_JSON: "true", NPM_CONFIG_REGISTRY: REGISTRY };
  let result = run("npm", args, env);
  let error = result.status === 0 ? undefined : parseNpmError(result.stdout);

  if (error?.code === "EOTP" && error.authUrl && error.doneUrl) {
    const otp = await authenticate(error.authUrl, error.doneUrl);
    result = run("npm", args, { ...env, NPM_CONFIG_OTP: otp });
    error = result.status === 0 ? undefined : parseNpmError(result.stdout);
  }
  if (result.status !== 0) {
    throw new Error(
      `npm ${args.join(" ")}: ${error?.summary ?? result.stderr.trim()}`,
    );
  }
  return result.stdout.trim();
}

async function listTrustConfigs(packageName: string): Promise<TrustConfig[]> {
  const output = await npm(["trust", "list", packageName]);
  if (!output) return [];
  // npm prints one indented JSON object per configuration, not an array
  return output
    .split(/\n(?=\{)/)
    .map((json) => JSON.parse(json) as TrustConfig);
}

async function fetchPackageInfo(packageName: string): Promise<PackageInfo> {
  const response = await fetch(REGISTRY + packageName.replace("/", "%2f"));
  if (!response.ok) {
    throw new Error(`${packageName}: registry answered ${response.status}`);
  }
  const { repository, versions } = (await response.json()) as {
    repository?: { url?: string };
    versions: Record<string, { _npmUser?: { trustedPublisher?: unknown } }>;
  };
  return {
    repository: /github\.com[/:]([^/]+\/[^/]+?)(?:\.git)?$/.exec(
      repository?.url ?? "",
    )?.[1],
    publishedWithOidc: Object.values(versions).some(
      (version) => version._npmUser?.trustedPublisher,
    ),
  };
}

function describe(config: TrustConfig): string {
  return [
    config.repository,
    config.file,
    config.environment && `env ${config.environment}`,
    config.permissions?.join("+"),
  ]
    .filter(Boolean)
    .join(", ");
}

async function listCandidates(): Promise<void> {
  const user = JSON.parse(await npm(["whoami"])) as string;
  const packages = JSON.parse(
    await npm(["search", "--searchlimit=250", `maintainer:${user}`]),
  ) as { name: string }[];

  const neverPublished: string[] = [];
  for (const { name } of packages) {
    const { publishedWithOidc } = await fetchPackageInfo(name);
    if (!publishedWithOidc) neverPublished.push(name);
  }
  console.log(
    `${neverPublished.length} of ${packages.length} packages never published by a trusted publisher, reading their configuration...`,
  );

  const candidates: string[] = [];
  for (const name of neverPublished) {
    for (const config of await listTrustConfigs(name)) {
      candidates.push(`${name} (${describe(config)})`);
    }
    await sleep(DELAY_BETWEEN_PACKAGES);
  }
  console.log(
    candidates.length === 0
      ? "No unused trusted publisher."
      : `Unused trusted publishers, expired if older than 2 days:\n${candidates.join("\n")}`,
  );
}

async function renew(
  packageName: string,
  force: boolean,
): Promise<TrustConfig | undefined> {
  const info = await fetchPackageInfo(packageName);
  if (info.publishedWithOidc && !force) {
    console.log(
      `${packageName}: skipped, already published by a trusted publisher (--force to renew anyway)`,
    );
    return undefined;
  }

  const configs = await listTrustConfigs(packageName);
  if (configs.length > 1) {
    throw new Error(`${packageName}: several trusted publishers, not handled`);
  }
  const [existing] = configs;
  if (existing && existing.type !== "github") {
    throw new Error(`${packageName}: ${existing.type} is not handled`);
  }
  const repository = existing?.repository ?? info.repository;
  if (!repository) {
    throw new Error(`${packageName}: no GitHub repository in its package.json`);
  }
  // without configuration (a previous run failed after the revoke): defaults
  const config: TrustConfig = existing ?? {
    id: "",
    type: "github",
    file: "release.yml",
    repository,
    permissions: ["createPackage", "createStagedPackage"],
  };

  const permissions = config.permissions ?? ["createPackage"];
  const createArgs = [
    "trust",
    "github",
    packageName,
    `--repo=${config.repository}`,
    `--file=${config.file}`,
    ...(config.environment ? [`--env=${config.environment}`] : []),
    ...(permissions.includes("createPackage") ? ["--allow-publish"] : []),
    ...(permissions.includes("createStagedPackage")
      ? ["--allow-stage-publish"]
      : []),
    "--yes",
  ];

  if (existing) {
    await npm(["trust", "revoke", packageName, `--id=${existing.id}`]);
  }
  try {
    await npm(createArgs);
  } catch (error) {
    throw new Error(
      `${packageName} has no trusted publisher anymore, create it with: npm ${createArgs.join(" ")}`,
      { cause: error },
    );
  }
  console.log(`${packageName}: renewed (${describe(config)})`);
  return config;
}

function release(
  { repository, file }: TrustConfig,
  publishOnly: boolean,
): void {
  const { status, stderr } = run("gh", [
    "workflow",
    "run",
    file,
    "-R",
    repository,
    ...(publishOnly ? ["-f", "publish-only=true"] : []),
  ]);
  if (status !== 0) {
    throw new Error(`${repository}: release not started: ${stderr.trim()}`);
  }
  console.log(
    `Release started: https://github.com/${repository}/actions/workflows/${file}`,
  );
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    release: { type: "boolean", default: false },
    "publish-only": { type: "boolean", default: false },
    force: { type: "boolean", default: false },
  },
});

if (positionals.length === 0) {
  await listCandidates();
} else {
  const releases = new Map<string, TrustConfig>();
  for (const [index, packageName] of positionals.entries()) {
    if (index > 0) await sleep(DELAY_BETWEEN_PACKAGES);
    const config = await renew(packageName, values.force);
    if (config) releases.set(`${config.repository}/${config.file}`, config);
  }
  if (values.release || values["publish-only"]) {
    for (const config of releases.values()) {
      release(config, values["publish-only"]);
    }
  } else if (releases.size > 0) {
    console.log("Publish within 2 days, or it expires again.");
  }
}
