#!/usr/bin/env node

/**
 * PreToolUse hook (Bash): rewrites `npx eslint`, `npx vitest`, `npm test`...
 * to the project's package manager and scripts.
 * Set POB_CLAUDE_REWRITE_BASH=0 to disable it.
 */

import { rewriteBashCommand } from "../lib/rewriteBashCommand.js";

try {
  if (process.env.POB_CLAUDE_REWRITE_BASH === "0") process.exit(0);

  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  const input = JSON.parse(chunks.join(""));

  const command = input.tool_input?.command;
  if (
    input.tool_name !== "Bash" ||
    typeof command !== "string" ||
    typeof input.cwd !== "string"
  ) {
    process.exit(0);
  }

  const result = rewriteBashCommand(command, { cwd: input.cwd });
  if (result.rewrites.length === 0 && result.askReasons.length === 0) {
    process.exit(0);
  }

  const hookSpecificOutput = { hookEventName: "PreToolUse" };
  if (result.rewrites.length > 0) {
    hookSpecificOutput.updatedInput = {
      ...input.tool_input,
      command: result.command,
    };
    hookSpecificOutput.additionalContext = [
      "pob rewrote this command to use the project's package manager and scripts:",
      ...result.rewrites.map(({ from, to }) => `- \`${from}\` → \`${to}\``),
    ].join("\n");
  }
  if (result.askReasons.length > 0) {
    hookSpecificOutput.permissionDecision = "ask";
    hookSpecificOutput.permissionDecisionReason = result.askReasons.join("\n");
  }

  process.stdout.write(`${JSON.stringify({ hookSpecificOutput })}\n`);
} catch {
  // Never block a command because of this hook.
  process.exit(0);
}
