import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createGitTag } from "./gitUtils.ts";
import type { Workspace } from "./packageUtils.ts";

describe("createGitTag", () => {
  let directory: string;
  let workspace: Workspace;

  const git = (...args: string[]): string =>
    execFileSync("git", args, { cwd: workspace.cwd, encoding: "utf8" });

  const signingAttempts = (): number => {
    const file = path.join(directory, "attempts");
    return existsSync(file) ? readFileSync(file, "utf8").length : 0;
  };

  /** Signs tags with a fake gpg, whose first `failures` signatures fail. */
  const signTagsWithFailures = (failures: number): void => {
    const signer = path.join(directory, "signer.sh");
    writeFileSync(
      signer,
      `#!/bin/sh
cat > /dev/null
printf x >> "${directory}/attempts"
if [ "$(wc -c < "${directory}/attempts")" -le ${failures} ]; then
  echo "agent refused operation" >&2
  exit 1
fi
echo "[GNUPG:] SIG_CREATED " >&2
echo "-----BEGIN PGP SIGNATURE-----"
echo "-----END PGP SIGNATURE-----"
`,
      { mode: 0o755 },
    );
    git("config", "gpg.format", "openpgp");
    git("config", "gpg.program", signer);
    git("config", "tag.gpgsign", "true");
  };

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), "pob-version-tag-"));
    workspace = {
      cwd: path.join(directory, "repo"),
      pkg: { name: "test", version: "1.0.0" },
    };
    execFileSync("git", ["init", "--quiet", workspace.cwd]);
    git("config", "user.name", "test");
    git("config", "user.email", "test@example.com");
    git("config", "commit.gpgsign", "false");
    git("config", "core.hooksPath", "/dev/null");
    git("commit", "--quiet", "--allow-empty", "-m", "feat: initial");
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it("retries when the signature fails", async () => {
    signTagsWithFailures(2);
    const onRetry = vi.fn();

    await createGitTag(workspace, "v1.0.0", { retryDelayMs: 0, onRetry });

    expect(git("tag").trim()).toBe("v1.0.0");
    expect(onRetry).toHaveBeenCalledTimes(2);
  });

  it("throws the git error once every attempt failed", async () => {
    signTagsWithFailures(10);

    await expect(
      createGitTag(workspace, "v1.0.0", { retryDelayMs: 0 }),
    ).rejects.toThrow("agent refused operation");

    expect(signingAttempts()).toBe(3);
    expect(git("tag").trim()).toBe("");
  });
});
