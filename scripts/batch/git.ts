import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

export async function git(
  cwd: string,
  args: string[],
  env: Record<string, string> = {},
): Promise<string> {
  const { stdout } = await run("git", ["-C", cwd, ...args], {
    maxBuffer: 256 * 1024 * 1024,
    env: { ...process.env, ...env },
  });
  return stdout;
}

export async function changedPaths(cwd: string, under: string[] = ["content"]): Promise<string[]> {
  const out = await git(cwd, [
    "status",
    "--porcelain=v1",
    "-z",
    "--untracked-files=all",
    "--",
    ...under,
  ]);
  const paths: string[] = [];
  const parts = out.split("\0").filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i] as string;
    const status = entry.slice(0, 2);
    paths.push(entry.slice(3));
    if (status.startsWith("R") || status.startsWith("C")) i++;
  }
  return [...new Set(paths)].sort();
}

export async function commitPaths(cwd: string, paths: string[], message: string): Promise<string> {
  await git(cwd, ["add", "--all", "--", ...paths]);
  await git(cwd, ["commit", "--quiet", "-m", message, "--", ...paths]);
  return (await git(cwd, ["rev-parse", "HEAD"])).trim();
}

/** Writes the changes to `paths` since HEAD as one patch, through an index of its own. */
export async function writePatch(cwd: string, paths: string[], file: string): Promise<void> {
  const scratch = await mkdtemp(join(tmpdir(), "neoclassic-index-"));
  const env = { GIT_INDEX_FILE: join(scratch, "index") };
  try {
    await git(cwd, ["read-tree", "HEAD"], env);
    if (paths.length) await git(cwd, ["add", "--all", "--", ...paths], env);
    const patch = await git(
      cwd,
      ["diff", "--cached", "--binary", "--full-index", "--no-renames", "--no-ext-diff", "HEAD"],
      env,
    );
    await writeFile(file, patch);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}
