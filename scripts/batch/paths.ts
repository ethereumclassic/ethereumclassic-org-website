// The paths the daily batch may write. Nothing on GitHub repeats this limit (docs/repo-config.md).
// publish.ts loads this file with plain node, so its imports carry their .ts ending.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { git } from "./git.ts";

export const botFolders = ["content/news/", "content/videos/", "content/data/"] as const;

export const botSidecars = ["credits.yaml", "data.yaml"] as const;

export const managedEventPrefix = "content/wiki/events/";

const managedMark = /^managed:\s*cc\s*$/m;

/**
 * A folder in HEAD counts only when HEAD marks it managed, so the batch's own write never vouches
 * for a folder a person made.
 */
async function isManaged(repo: string, folder: string): Promise<boolean> {
  const dir = `${managedEventPrefix}${folder}/`;
  const inHead = (await git(repo, ["ls-tree", "--name-only", "HEAD", "--", dir])).trim() !== "";
  if (inHead) {
    const before = await git(repo, ["show", `HEAD:${dir}index.md`]).catch(() => undefined);
    return before !== undefined && managedMark.test(before);
  }
  const now = await readFile(join(repo, `${dir}index.md`), "utf8").catch(() => undefined);
  return now !== undefined && managedMark.test(now);
}

export function isBotPath(path: string, managed: (folder: string) => boolean): boolean {
  if (botFolders.some((folder) => path.startsWith(folder))) return true;
  const name = path.slice(path.lastIndexOf("/") + 1);
  if (path.startsWith("content/") && (botSidecars as readonly string[]).includes(name)) {
    return true;
  }
  if (path.startsWith(managedEventPrefix)) {
    const folder = path.slice(managedEventPrefix.length).split("/")[0];
    return Boolean(folder) && managed(folder as string);
  }
  return false;
}

/** The changed paths the batch has no business with, read against HEAD and the working tree. */
export async function outsideBotPaths(repo: string, paths: readonly string[]): Promise<string[]> {
  const outside: string[] = [];
  for (const path of paths) {
    const folder = path.startsWith(managedEventPrefix)
      ? path.slice(managedEventPrefix.length).split("/")[0]
      : undefined;
    const managed = folder ? await isManaged(repo, folder) : false;
    if (!isBotPath(path, () => managed)) outside.push(path);
  }
  return outside;
}
