// node scripts/batch/publish.ts <dir> daily|weekly
//
// Commits the patch a collecting job left in <dir> and pushes it, daily to main
// and weekly to the branch of its pull request. It runs beside a key that can
// push, so it loads nothing from node_modules and trusts nothing in <dir>. What
// the patch may touch is read from this checkout, which is main.

import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { git } from "./git.ts";
import { outsideBotPaths } from "./paths.ts";

export type Kind = "daily" | "weekly";

export const weeklyBranch = "weekly-updates";

const weeklyPaths = /^(content\/.+|i18n\/[A-Za-z-]+\.lock\.json)$/;

/** The staged paths, refusing links, submodules and executables. */
async function stagedPaths(repo: string): Promise<string[]> {
  const raw = await git(repo, ["diff", "--cached", "--raw", "-z", "--no-renames", "HEAD"]);
  const parts = raw.split("\0").filter(Boolean);
  const paths: string[] = [];
  for (let i = 0; i < parts.length; i += 2) {
    const mode = parts[i]?.split(" ")[1];
    const path = parts[i + 1] ?? "";
    if (mode !== "100644" && mode !== "000000") {
      throw new Error(`${path} is not a plain file (mode ${mode}), nothing pushed`);
    }
    paths.push(path);
  }
  return paths;
}

export async function applyChecked(repo: string, patch: string, kind: Kind): Promise<string[]> {
  await git(repo, ["apply", "--index", "--whitespace=nowarn", patch]);
  const paths = await stagedPaths(repo);
  const outside =
    kind === "daily"
      ? await outsideBotPaths(repo, paths)
      : paths.filter((path) => !weeklyPaths.test(path));
  if (outside.length) {
    throw new Error(
      `the ${kind} patch touches paths it may not, nothing pushed:\n${outside.join("\n")}`,
    );
  }
  return paths;
}

export function checkMessage(message: string, kind: Kind): string {
  const subject =
    kind === "daily" ? /^Batch: \d+ files? from the daily run\n/ : /^Weekly updates, /;
  if (!subject.test(message)) throw new Error("the commit message has the wrong subject");
  // Credits count co-authors, and the body quotes text from other sites.
  if (/^\s*co-authored-by:/im.test(message)) throw new Error("the commit message names an author");
  return message;
}

export async function publish(
  repo: string,
  dir: string,
  kind: Kind,
  log: (line: string) => void = console.log,
): Promise<string> {
  const patch = resolve(dir, "changes.patch");
  const message = checkMessage(await readFile(join(dir, "message.txt"), "utf8"), kind);
  for (let attempt = 1; ; attempt++) {
    const paths = await applyChecked(repo, patch, kind);
    await git(repo, ["commit", "--quiet", "-m", message]);
    const sha = (await git(repo, ["rev-parse", "HEAD"])).trim();
    const target =
      kind === "daily" ? ["HEAD:refs/heads/main"] : ["--force", `HEAD:refs/heads/${weeklyBranch}`];
    try {
      await git(repo, ["push", "--quiet", "origin", ...target]);
      log(`pushed ${sha.slice(0, 12)}, ${paths.length} files`);
      return sha;
    } catch (error) {
      if (attempt === 3) throw error;
      log(`push ${attempt} failed, starting again from the newest main`);
      await git(repo, ["fetch", "--quiet", "--depth=1", "origin", "main"]);
      await git(repo, ["reset", "--quiet", "--hard", "FETCH_HEAD"]);
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [dir, kind] = process.argv.slice(2);
  if (!dir || (kind !== "daily" && kind !== "weekly")) {
    console.error("usage: node scripts/batch/publish.ts <dir> daily|weekly");
    process.exit(1);
  }
  publish(process.cwd(), dir, kind).catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
