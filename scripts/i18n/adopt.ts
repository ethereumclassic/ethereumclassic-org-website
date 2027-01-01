import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { englishFiles } from "../../src/i18n/catalog";
import { splitFrontmatter } from "../../src/loaders/frontmatter";
import { type Lock, stampPage } from "./lock";
import { type PageReport, type StringReport, schemaParts } from "./status";
import { pageUnits } from "./units";

const run = promisify(execFile);

async function git(cwd: string, args: string[]): Promise<string | undefined> {
  try {
    return (await run("git", args, { cwd, maxBuffer: 512 * 1024 * 1024 })).stdout;
  } catch {
    return undefined;
  }
}

async function lastCommits(cwd: string, dir: string): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const log = await git(cwd, ["log", "--format=%x00%H", "--name-only", "--relative", "--", dir]);
  let commit = "";
  for (const line of (log ?? "").split("\n")) {
    if (line.startsWith("\u0000")) commit = line.slice(1);
    else if (line.trim() && !out.has(line.trim())) out.set(line.trim(), commit);
  }
  return out;
}

async function dirtyPaths(cwd: string, dir: string): Promise<Set<string>> {
  const status = await git(cwd, ["status", "--porcelain", "--untracked-files=all", "--", dir]);
  const prefix = ((await git(cwd, ["rev-parse", "--show-prefix"])) ?? "").trim();
  const out = new Set<string>();
  for (const line of (status ?? "").split("\n")) {
    let path = line.slice(3).trim();
    if (!path) continue;
    if (path.includes(" -> ")) path = path.split(" -> ")[1] ?? path;
    out.add(path.startsWith(prefix) ? path.slice(prefix.length) : path);
  }
  return out;
}

async function blobs(cwd: string, specs: string[]): Promise<Map<string, string | null>> {
  const out = new Map<string, string | null>();
  if (!specs.length) return out;
  const prefix = ((await git(cwd, ["rev-parse", "--show-prefix"])) ?? "").trim();
  const child = spawn("git", ["cat-file", "--batch"], { cwd });
  const chunks: Buffer[] = [];
  child.stdout.on("data", (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<void>((ok, fail) => {
    child.on("error", fail);
    child.on("close", () => ok());
  });
  for (const spec of specs) {
    const [commit, path] = spec.split(/:(.*)/s);
    child.stdin.write(`${commit}:${prefix}${path}\n`);
  }
  child.stdin.end();
  await done;
  const data = Buffer.concat(chunks);
  let at = 0;
  for (const spec of specs) {
    const end = data.indexOf(10, at);
    const header = data.subarray(at, end).toString();
    at = end + 1;
    if (header.endsWith(" missing")) {
      out.set(spec, null);
      continue;
    }
    const size = Number(header.split(" ")[2]);
    out.set(spec, data.subarray(at, at + size).toString("utf8"));
    at += size + 1;
  }
  return out;
}

export async function adoptPages(opts: {
  cwd: string;
  rootRel: string;
  report: PageReport;
  lock: Lock;
  translated: (target: string) => Promise<{ data: Record<string, unknown>; body: string }>;
}): Promise<number> {
  const { cwd, report, lock } = opts;
  const todo = report.pages.filter((p) => Object.values(p.units).includes("unlocked"));
  if (!todo.length) return 0;
  const commits = await lastCommits(cwd, opts.rootRel);
  const dirty = await dirtyPaths(cwd, opts.rootRel);
  const specs = todo.flatMap((p) => {
    const commit = commits.get(p.target);
    return commit && !dirty.has(p.target) ? [`${commit}:${p.file}`] : [];
  });
  const then = await blobs(cwd, specs);
  let count = 0;
  for (const page of todo) {
    const commit = commits.get(page.target);
    const spec = commit && !dirty.has(page.target) ? `${commit}:${page.file}` : undefined;
    const text = spec ? then.get(spec) : undefined;
    if (text === null) continue;
    let english = page.english;
    if (text !== undefined) {
      const parsed = splitFrontmatter(text, page.file);
      english = pageUnits(parsed.data, parsed.body, schemaParts(page.type).keys);
    }
    const translation = await opts.translated(page.target);
    const hasBody = translation.body.trim() !== "";
    const fields = Object.keys(english.fields).filter(
      (f) => page.units[f] === "unlocked" || (hasBody && page.units[f] === "missing"),
    );
    lock.pages[page.key] = stampPage(lock.pages[page.key], english, {
      fields,
      body: hasBody && page.units.body === "unlocked",
    });
    count++;
  }
  return count;
}

/**
 * A block is locked only when no English string file changed since the locale file's last commit,
 * since an older English table cannot be read back. trust locks it anyway.
 */
export async function adoptStrings(opts: {
  cwd: string;
  report: StringReport;
  lock: Lock;
  trust?: boolean;
}): Promise<{ locked: number; skipped: string[] }> {
  const { cwd, report, lock } = opts;
  const files = [
    ...new Set(report.strings.filter((s) => s.state === "unlocked").map((s) => s.file)),
  ];
  const skipped: string[] = [];
  const ok = new Set<string>();
  const dirty = await dirtyPaths(cwd, ".");
  const englishDirty = englishFiles.some((f) => dirty.has(f));
  for (const file of files) {
    if (opts.trust) {
      ok.add(file);
      continue;
    }
    const commit = (await git(cwd, ["log", "-1", "--format=%H", "--", file]))?.trim();
    const since = commit
      ? (
          (await git(cwd, ["log", "--format=%h", `${commit}..HEAD`, "--", ...englishFiles])) ?? ""
        ).trim()
      : "";
    if (since || englishDirty) skipped.push(file);
    else ok.add(file);
  }
  let locked = 0;
  for (const s of report.strings) {
    if (s.state !== "unlocked" || !ok.has(s.file)) continue;
    lock.strings[s.key] = s.hash;
    locked++;
  }
  return { locked, skipped };
}
