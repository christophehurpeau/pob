import childProcess from "node:child_process";
import type { Workspace } from "./packageUtils.ts";

export interface ExecResultIfFailed {
  code: number | null;
  signal: string | null;
  stdout: string;
  stderr: string;
}

export interface ExecResultIfSuccess {
  code: null;
  signal: null;
  stdout: string;
  stderr: string;
}

export type ExecResult<Strict extends boolean> = Strict extends true
  ? ExecResultIfSuccess
  : ExecResultIfFailed;

async function execvp<const Strict extends boolean>(
  command: string,
  args: string[],
  {
    cwd = process.cwd(),
    env = process.env,
    encoding,
    strict,
    stdo = "pipe",
    input,
  }: {
    cwd?: string;
    env?: typeof process.env;
    encoding?: BufferEncoding;
    strict?: Strict;
    stdo?: "inherit" | "pipe";
    input?: string;
  },
): Promise<ExecResult<Strict>> {
  const stdoutChunks: Uint8Array[] = [];
  const stderrChunks: Uint8Array[] = [];
  if (env.PWD !== undefined) {
    env = { ...env, PWD: cwd };
  }
  const subprocess = childProcess.spawn(command, args, {
    cwd,
    env,
    stdio: [input ? "pipe" : "ignore", stdo, stdo],
  });
  if (input && subprocess.stdin) {
    // write input to stdin and close it
    subprocess.stdin.write(input);
    subprocess.stdin.end();
  }
  subprocess.stdout?.on("data", (chunk) => {
    stdoutChunks.push(chunk);
  });
  subprocess.stderr?.on("data", (chunk) => {
    stderrChunks.push(chunk);
  });
  return new Promise((resolve, reject) => {
    subprocess.on("error", (err) => {
      reject(new Error(`Process ${command} failed to spawn`));
    });
    subprocess.on("close", (code, signal) => {
      const chunksToString = (chunks: Uint8Array[]): string =>
        stdo === "inherit"
          ? ""
          : Buffer.concat(chunks).toString(encoding ?? "utf8");
      const stdout = chunksToString(stdoutChunks);
      const stderr = chunksToString(stderrChunks);
      if (code === 0 || !strict) {
        resolve({
          code,
          signal,
          stdout,
          stderr,
        } as ExecResult<Strict>);
      } else {
        reject(
          new Error(
            `Process ${[command, ...args].join(" ")} exited ${code !== null ? `with code ${code}` : `with signal ${signal || ""}`}:\nstdout: ${stdout}\nstderr: ${stderr}`,
          ),
        );
      }
    });
  });
}

async function* spawnStreamStdout<const Strict extends boolean>(
  command: string,
  args: string[],
  {
    cwd = process.cwd(),
    env = process.env,
    encoding,
    strict,
    separator,
  }: {
    cwd?: string;
    env?: typeof process.env;
    encoding?: BufferEncoding;
    strict?: Strict;
    separator: string;
  },
): AsyncGenerator<string, ExecResult<Strict>, unknown> {
  const stderrChunks: Uint8Array[] = [];
  if (env.PWD !== undefined) {
    env = { ...env, PWD: cwd };
  }
  const subprocess = childProcess.spawn(command, args, {
    cwd,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });

  subprocess.stderr.on("data", (chunk) => {
    stderrChunks.push(chunk);
  });

  let chunk: Buffer;
  let payload: string[];
  let buffer = "";

  for await (chunk of subprocess.stdout) {
    buffer += chunk.toString();

    if (buffer.includes(separator)) {
      payload = buffer.split(separator);
      buffer = payload.pop() || "";

      yield* payload;
    }
  }

  if (buffer) {
    yield buffer;
  }

  return new Promise((resolve, reject) => {
    subprocess.on("error", (err) => {
      reject(new Error(`Process ${command} failed to spawn`));
    });
    subprocess.on("close", (code, signal) => {
      const chunksToString = (chunks: Uint8Array[]): string =>
        Buffer.concat(chunks).toString(encoding ?? "utf8");
      const stderr = chunksToString(stderrChunks);
      if (code === 0 || !strict) {
        resolve({
          code,
          signal,
          stderr,
        } as ExecResult<Strict>);
      } else {
        reject(
          new Error(
            `Process ${[command, ...args].join(" ")} exited ${code !== null ? `with code ${code}` : `with signal ${signal || ""}`}:\nstderr: ${stderr}`,
          ),
        );
      }
    });
  });
}

export const execCommand = (
  workspace: Workspace,
  commandAndArgs: string[],
  stdo: "inherit" | "pipe" = "pipe",
): ReturnType<typeof execvp> => {
  const [command, ...args] = commandAndArgs;
  if (command === undefined) {
    throw new Error("Command is required");
  }
  return execvp(command, args, {
    cwd: workspace.cwd,
    strict: true,
    stdo,
  });
};

export const execCommandWithInput = (
  workspace: Workspace,
  commandAndArgs: string[],
  input: string,
  stdo: "inherit" | "pipe" = "pipe",
): ReturnType<typeof execvp> => {
  const [command, ...args] = commandAndArgs;
  if (command === undefined) {
    throw new Error("Command is required");
  }
  return execvp(command, args, {
    cwd: workspace.cwd,
    strict: true,
    stdo,
    input,
  });
};

export const execCommandStreamStdout = (
  workspace: Workspace,
  commandAndArgs: string[],
  separator = "\n",
): AsyncGenerator<string, ExecResult<true>, unknown> => {
  const [command, ...args] = commandAndArgs;
  if (command === undefined) {
    throw new Error("Command is required");
  }
  return spawnStreamStdout(command, args, {
    cwd: workspace.cwd,
    strict: true,
    separator,
  });
};

/** With the terminal of the user, for a command that asks them something. */
export const execInteractiveCommand = (
  workspace: Workspace,
  commandAndArgs: string[],
): Promise<void> => {
  const [command, ...args] = commandAndArgs;
  if (command === undefined) {
    throw new Error("Command is required");
  }
  return new Promise((resolve, reject) => {
    const subprocess = childProcess.spawn(command, args, {
      cwd: workspace.cwd,
      stdio: "inherit",
    });
    subprocess.on("error", () => {
      reject(new Error(`Process ${command} failed to spawn`));
    });
    subprocess.on("close", (code) => {
      if (code === 0) resolve();
      else {
        reject(
          new Error(
            `Process ${commandAndArgs.join(" ")} exited with code ${code ?? "none"}`,
          ),
        );
      }
    });
  });
};
