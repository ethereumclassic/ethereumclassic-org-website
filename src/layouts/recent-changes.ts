import { execFileSync } from "node:child_process";
import { basename, dirname, relative, resolve } from "node:path";
import { type LinkItem, nodeLink } from "../components/wiki/items";
import { contentRoot } from "../content-root";
import { getGraph } from "../graph/index";
import { listed } from "../graph/select";
import { isSidecar } from "../graph/sidecars";
import { collate } from "../i18n/locales";
import { commitsUrl, commitUrl } from "../links/repo";
import { isEntityType } from "../schemas/entity-types";

export interface RecentChange {
  item: LinkItem;
  created: string;
  updated: string;
  commit: { subject: string; url: string };
}

const git = (cwd: string, args: string[]): string =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    env: { ...process.env, TZ: "UTC" },
  });

interface Commit {
  hash: string;
  subject: string;
  date: string;
  time: number;
}

export interface FolderChange {
  created: Commit;
  updated: Commit;
}

const bulk = 50;

let cached: { root: string; dates: Map<string, FolderChange> } | undefined;

export function folderDates(root: string = contentRoot()): Map<string, FolderChange> {
  if (cached?.root === root) return cached.dates;
  const dates = new Map<string, FolderChange>();
  try {
    const top = git(root, ["rev-parse", "--show-toplevel"]).trim();
    if (git(root, ["rev-parse", "--is-shallow-repository"]).trim() === "true") {
      console.warn("recent changes: the clone is shallow, the explore index lists none");
    } else {
      const wiki = relative(top, resolve(root, "wiki")) || ".";
      const log = git(top, [
        "log",
        "--no-renames",
        "--format=%x00%H%x1f%ct%x1f%cd%x1f%s",
        "--date=format-local:%Y-%m-%d %H:%M",
        "--name-only",
        "--",
        wiki,
      ]);
      const upkeep = new Set<Commit>();
      for (const entry of log.split("\u0000").slice(1)) {
        const [head = "", ...files] = entry.split("\n");
        const [hash = "", time = "", date = "", subject = ""] = head.split("\u001f");
        const commit: Commit = { hash, subject, date, time: Number(time) };
        const folders = new Set(
          files.filter((f) => f && !isSidecar(basename(f))).map((f) => dirname(f)),
        );
        if (folders.size > bulk) upkeep.add(commit);
        for (const folder of folders) {
          const seen = dates.get(folder);
          const newer =
            !seen ||
            (upkeep.has(seen.updated) === upkeep.has(commit)
              ? commit.time > seen.updated.time
              : upkeep.has(seen.updated));
          dates.set(folder, {
            created: seen && seen.created.time <= commit.time ? seen.created : commit,
            updated: newer ? commit : seen.updated,
          });
        }
      }
    }
  } catch {
    // Not a git checkout, such as a fixture tree in tests.
  }
  cached = { root, dates };
  return dates;
}

const remoteOf = (root: string): string =>
  git(root, ["config", "--default", "", "--get", "remote.origin.url"]).trim();

export const commitHistoryUrl = (): string => commitsUrl(remoteOf(contentRoot()));

export async function recentChanges(locale: string, limit = 30): Promise<RecentChange[]> {
  const graph = await getGraph();
  const root = contentRoot();
  const dates = folderDates(root);
  if (dates.size === 0) return [];
  const top = git(root, ["rev-parse", "--show-toplevel"]).trim();
  const remote = remoteOf(root);
  const out: (RecentChange & { time: number })[] = [];
  for (const node of graph.nodes.values()) {
    if (!isEntityType(node.kind) || !listed(node)) continue;
    const folder = relative(top, resolve(dirname(node.file)));
    const change = dates.get(folder);
    if (!change) continue;
    out.push({
      item: nodeLink(graph, node, locale),
      created: change.created.date.slice(0, 10),
      updated: change.updated.date,
      commit: {
        subject: change.updated.subject,
        url: commitUrl(change.updated.hash, remote),
      },
      time: change.updated.time,
    });
  }
  return out
    .sort((a, b) => b.time - a.time || collate(locale)(a.item.title, b.item.title))
    .slice(0, limit)
    .map(({ time: _time, ...change }) => change);
}
