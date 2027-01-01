import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { splitFrontmatter } from "../../../src/loaders/frontmatter";
import type { Person } from "./identity";

export function listPages(root: string): string[] {
  const out: string[] = [];
  const add = (dir: string) => {
    if (!existsSync(join(root, dir))) return;
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      if (entry.isDirectory() && existsSync(join(root, dir, entry.name, "index.md"))) {
        out.push(`${dir}/${entry.name}`);
      }
    }
  };
  add("content/blog");
  const wiki = join(root, "content/wiki");
  if (existsSync(wiki)) {
    for (const type of readdirSync(wiki, { withFileTypes: true })) {
      if (type.isDirectory()) add(`content/wiki/${type.name}`);
    }
  }
  return out.sort();
}

export function pageOf(path: string): string | undefined {
  const m = path.match(/^(content\/blog\/[^/]+|content\/wiki\/[^/]+\/[^/]+)(\/|$)/);
  return m?.[1];
}

export function selectPages(root: string, all: string[], paths: string[]): string[] {
  const picked = new Set<string>();
  for (const raw of paths) {
    const rel = relative(root, join(root, raw)).replace(/\\/g, "/").replace(/\/$/, "");
    const page = pageOf(rel);
    if (page) {
      if (!all.includes(page)) throw new Error(`credits: ${raw} is not a page`);
      picked.add(page);
      continue;
    }
    const inside = all.filter((p) => p.startsWith(`${rel}/`));
    if (inside.length === 0) throw new Error(`credits: ${raw} holds no page`);
    for (const p of inside) picked.add(p);
  }
  return [...picked].sort();
}

export function frontmatterOf(root: string, page: string): Record<string, unknown> {
  const file = join(root, page, "index.md");
  return splitFrontmatter(readFileSync(file, "utf8"), file).data;
}

export function readPersons(root: string): Person[] {
  const dir = "content/wiki/people";
  if (!existsSync(join(root, dir))) return [];
  const out: Person[] = [];
  for (const page of listPages(root).filter((p) => p.startsWith(`${dir}/`))) {
    const data = frontmatterOf(root, page);
    const identities = (data.identities ?? {}) as { github?: string[]; names?: string[] };
    out.push({
      id: page.slice(dir.length + 1),
      title: String(data.title ?? ""),
      aliases: Array.isArray(data.aliases) ? data.aliases.map(String) : [],
      github: identities.github ?? [],
      names: identities.names ?? [],
    });
  }
  return out;
}
