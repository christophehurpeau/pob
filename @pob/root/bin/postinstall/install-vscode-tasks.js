import fs from "node:fs";
import JSON5 from "json5";
import { format } from "oxfmt";
import { writeFileIfChanged } from "./writeFileIfChanged.js";

function readJSON5(path, defaults = null) {
  try {
    const content = fs.readFileSync(path);
    return JSON5.parse(content);
  } catch {
    return defaults;
  }
}

function getGroupNameFromScriptName(scriptName) {
  if (scriptName.startsWith("lint") || scriptName === "tsc") return "test";
  if (scriptName.startsWith("test")) return "test";
  if (scriptName.startsWith("start") || scriptName.startsWith("build")) {
    return "build";
  }
  return undefined;
}

function getProblemMatcherFromScriptName(scriptName) {
  if (scriptName === "lint:eslint") return ["$eslint-stylish"];
  if (scriptName === "tsc") return ["$tsc"];
  if (scriptName === "test:watch") {
    return {
      owner: "vitest-watch",
      pattern: {
        regexp: ".*",
      },
      background: {
        activeOnStart: true,
        beginsPattern: "RERUN",
        endsPattern: "Waiting for file changes",
      },
    };
  }
  return [];
}

export default async function installVscodeTasks({ pkg }) {
  const existingConfig = readJSON5(".vscode/tasks.json");
  const existingTasks = existingConfig?.tasks || [];

  // filter all npm tasks (and groups we create), we will recreate them right after
  const tasks = existingTasks.filter(
    (task) => task.type !== "npm" && task.label !== "lint",
  );

  // add git tasks

  // Git main
  if (tasks.every((task) => task.label !== "git: main")) {
    tasks.unshift({
      label: "git: main",
      type: "shell",
      command: "git main",
      group: { kind: "none" },
      // oxlint-disable-next-line no-template-curly-in-string
      options: { cwd: "${workspaceFolder}" },
      presentation: { close: true, panel: "dedicated" },
      problemMatcher: [],
    });
  }

  if (pkg.scripts) {
    const scriptNames = Object.keys(pkg.scripts);
    Object.entries(pkg.scripts).forEach(([scriptName, scriptCommand]) => {
      if (scriptName === "postinstall") return;
      if (scriptName === "lint") {
        tasks.push({
          label: scriptName,
          group: getGroupNameFromScriptName(scriptName),
          dependsOn: scriptNames.filter(
            (name) =>
              (name !== "lint" &&
                name.startsWith("lint") &&
                !name.endsWith(":fix")) ||
              name === "tsc",
          ),
        });
        return;
      }

      const problemMatcher = getProblemMatcherFromScriptName(scriptName);
      const task = {
        label: scriptName,
        problemMatcher,
        type: "npm",
        script: scriptName,
        group: getGroupNameFromScriptName(scriptName),
        presentation: {
          ...(problemMatcher.length > 0
            ? { close: true, revealProblems: "onProblem" }
            : {}),
          panel: "dedicated",
          group: getGroupNameFromScriptName(scriptName),
          clear: true,
          isBackground: scriptName === "start" || scriptName.endsWith(":watch"),
        },
      };

      if (scriptName === "start" || scriptName === "watch") {
        task.isBackground = true;
      }

      tasks.push(task);
    });
  }

  const { code: formattedTasksFile } = await format(
    ".vscode/tasks.json",
    `{
  // See https://go.microsoft.com/fwlink/?LinkId=733558
  // for the documentation about the tasks.json format
  "version": "2.0.0",
  "tasks": ${JSON.stringify(tasks, null, 2)}
}
`,
    { printWidth: 80 },
  );
  fs.mkdirSync(".vscode", { recursive: true });
  writeFileIfChanged(".vscode/tasks.json", formattedTasksFile);
}
