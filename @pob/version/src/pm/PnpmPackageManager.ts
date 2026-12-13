import { execCommand } from "../utils/execCommand.ts";
import type {
  PackageManager,
  PackageManagerPublishOptions,
} from "./PackageManager.ts";

export const PnpmPackageManager: PackageManager = {
  /**
   * pob-version runs each lifecycle script itself, in its own order: pnpm
   * chaining `pre<script>` would run `preversion` again from `version`, after
   * the manifests are written.
   */
  async runScript(workspace, scriptName) {
    await execCommand(
      workspace,
      ["pnpm", "run", "--config.enable-pre-post-scripts=false", scriptName],
      "inherit",
    );
  },

  async publish(workspace, options?: PackageManagerPublishOptions) {
    if (options?.provenance) {
      await execCommand(
        workspace,
        ["pnpm", "publish", "--provenance"],
        "inherit",
      );
    } else {
      await execCommand(workspace, ["pnpm", "publish"], "inherit");
    }
  },
};
