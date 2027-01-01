import { isSidecar } from "../../../src/graph/sidecars";
import { git, logMeta } from "./git";

export interface Author {
  name: string;
  email: string;
  sha?: string;
}

export interface Unit {
  sha: string;
  date: string;
  pr?: number;
  authors: Author[];
  files: string[];
}

const trailer = /^co-authored-by:\s*(.+?)\s*<([^>]*)>\s*$/gim;

export function coAuthors(body: string): Author[] {
  return [...body.matchAll(trailer)].map((m) => ({ name: m[1] as string, email: m[2] as string }));
}

function uniqueAuthors(list: Author[]): Author[] {
  const seen = new Set<string>();
  return list.filter((a) => {
    const key = `${a.name}\0${a.email.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function landedUnits(dir: string, landing: string, head = "HEAD"): Promise<Unit[]> {
  const line = await logMeta(dir, ["--first-parent", `${landing}..${head}`]);
  const units: Unit[] = [];
  for (const c of line.reverse()) {
    const pr =
      c.subject.match(/^Merge pull request #(\d+)/)?.[1] ?? c.subject.match(/\(#(\d+)\)\s*$/)?.[1];
    let authors: Author[];
    let files: string[];
    if (c.parents.length > 1) {
      const inner = await logMeta(dir, ["--no-merges", `${c.parents[0]}..${c.parents[1]}`]);
      authors = inner.flatMap((m) => [
        { name: m.name, email: m.email, sha: m.sha },
        ...coAuthors(m.body),
      ]);
      files = (await git(dir, ["diff", "--name-only", "-z", c.parents[0] as string, c.sha]))
        .split("\0")
        .filter(Boolean);
    } else {
      authors = [{ name: c.name, email: c.email, sha: c.sha }, ...coAuthors(c.body)];
      files = (
        await git(dir, ["diff-tree", "--root", "--no-commit-id", "--name-only", "-r", "-z", c.sha])
      )
        .split("\0")
        .filter(Boolean);
    }
    units.push({
      sha: c.sha,
      date: c.committed,
      pr: pr ? Number(pr) : undefined,
      authors: uniqueAuthors(authors),
      files,
    });
  }
  return units;
}

export function localeOfFile(path: string): string | undefined {
  return path.match(/\/index\.([a-z]{2,3}(?:-[A-Za-z]+)?)\.md$/)?.[1];
}

export function editsPage(page: string, file: string): boolean {
  if (!file.startsWith(`${page}/`)) return false;
  const rest = file.slice(page.length + 1);
  return !isSidecar(rest);
}
