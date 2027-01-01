import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";
import { promisify } from "node:util";

export interface FileState {
  size: number;
  mtime: number;
  hash?: string;
}

export interface WorkManifest<Item = unknown> {
  job: string;
  name: string;
  created: string;
  root: string;
  options: import("./job").Options;
  items: Item[];
  allowed: Record<string, string | null>;
  snapshot: Record<string, FileState>;
  outside?: Record<string, string | null>;
}

const textExtensions = new Set([".md", ".yaml", ".yml", ".json", ".txt", ".svg"]);

export function sha(text: string | Buffer): string {
  return createHash("sha256").update(text).digest("hex").slice(0, 16);
}

async function walk(dir: string, out: string[] = []): Promise<string[]> {
  let entries: import("node:fs").Dirent[];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return out;
    throw error;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path, out);
    else if (entry.isFile()) out.push(path);
  }
  return out;
}

export async function snapshotTree(
  root: string,
  cwd = process.cwd(),
): Promise<Record<string, FileState>> {
  const files = (await walk(root)).sort();
  const out: Record<string, FileState> = {};
  for (const file of files) {
    const info = await stat(file);
    const state: FileState = { size: info.size, mtime: Math.round(info.mtimeMs) };
    if (textExtensions.has(extname(file))) state.hash = sha(await readFile(file));
    out[projectPath(file, cwd)] = state;
  }
  return out;
}

export async function changedFiles(
  snapshot: Record<string, FileState>,
  root: string,
  cwd = process.cwd(),
): Promise<string[]> {
  const now = await snapshotTree(root, cwd);
  const changed = new Set<string>();
  for (const [path, state] of Object.entries(now)) {
    const before = snapshot[path];
    if (!before) changed.add(path);
    else if (before.hash !== undefined && state.hash !== undefined) {
      if (before.hash !== state.hash) changed.add(path);
    } else if (before.size !== state.size || before.mtime !== state.mtime) changed.add(path);
  }
  for (const path of Object.keys(snapshot)) if (!now[path]) changed.add(path);
  return [...changed].sort();
}

export function projectPath(path: string, cwd = process.cwd()): string {
  return relative(cwd, resolve(cwd, path)).split("\\").join("/");
}

export function agentDir(cwd = process.cwd()): string {
  return resolve(cwd, process.env.NEOCLASSIC_AGENT_DIR ?? ".agent");
}

export function workDirFor(name: string, cwd = process.cwd()): string {
  return join(agentDir(cwd), "work", name);
}

export function outDir(cwd = process.cwd()): string {
  return join(agentDir(cwd), "out");
}

export async function readText(path: string): Promise<string | null> {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function writeWork<Item>(
  manifest: WorkManifest<Item>,
  readable: string,
  cwd = process.cwd(),
): Promise<string> {
  const dir = workDirFor(manifest.name, cwd);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "work.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(join(dir, "work.md"), readable);
  return dir;
}

export async function readWork<Item>(
  name: string,
  cwd = process.cwd(),
): Promise<WorkManifest<Item>> {
  const file = join(workDirFor(name, cwd), "work.json");
  if (!existsSync(file)) {
    throw new Error(`no work list at ${projectPath(file, cwd)}, run pnpm agent:prepare first`);
  }
  return JSON.parse(await readFile(file, "utf8")) as WorkManifest<Item>;
}

export async function restore(
  manifest: WorkManifest,
  path: string,
  cwd = process.cwd(),
): Promise<void> {
  const original = manifest.allowed[path];
  const abs = resolve(cwd, path);
  if (original === undefined) throw new Error(`${path} is not in the work list`);
  if (original === null) await rm(abs, { force: true });
  else await writeFile(abs, original);
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function writeReport(cwd: string, name: string, text: string): Promise<string> {
  const dir = outDir(cwd);
  await mkdir(dir, { recursive: true });
  const file = join(dir, name);
  await writeFile(file, text);
  return projectPath(file, cwd);
}

const execFileP = promisify(execFile);

async function git(cwd: string, args: string[]): Promise<string | undefined> {
  try {
    const { stdout } = await execFileP("git", ["-C", cwd, ...args], {
      maxBuffer: 64 * 1024 * 1024,
    });
    return stdout;
  } catch {
    return undefined;
  }
}

export async function gitDirty(dir: string): Promise<string[] | undefined> {
  const top = (await git(dir, ["rev-parse", "--show-toplevel"]))?.trim();
  if (!top) return undefined;
  const out = await git(dir, [
    "status",
    "--porcelain=v1",
    "-z",
    "--untracked-files=all",
    "--",
    ".",
  ]);
  if (out === undefined) return undefined;
  const paths: string[] = [];
  const entries = out.split("\0");
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i] ?? "";
    if (entry.length < 4) continue;
    paths.push(resolve(top, entry.slice(3)));
    if (entry[0] === "R" || entry[0] === "C") i++;
  }
  return paths;
}

export async function outsideState(
  root: string,
  cwd = process.cwd(),
): Promise<Record<string, string | null> | undefined> {
  const dirty = await gitDirty(cwd);
  if (!dirty) return undefined;
  const skip = [resolve(root), agentDir(cwd)];
  const out: Record<string, string | null> = {};
  for (const abs of dirty.sort()) {
    if (skip.some((dir) => abs === dir || abs.startsWith(`${dir}/`))) continue;
    let hash: string | null = null;
    try {
      const info = await stat(abs);
      hash = info.isFile() ? sha(await readFile(abs)) : `dir ${Math.round(info.mtimeMs)}`;
    } catch {
      hash = null;
    }
    out[projectPath(abs, cwd)] = hash;
  }
  return out;
}

export function outsideChanges(
  before: Record<string, string | null>,
  now: Record<string, string | null>,
): string[] {
  const paths = new Set([...Object.keys(before), ...Object.keys(now)]);
  return [...paths].filter((p) => before[p] !== now[p]).sort();
}

export async function trackedByGit(dir: string): Promise<boolean> {
  if ((await git(dir, ["rev-parse", "--show-toplevel"])) === undefined) return false;
  return (await git(dir, ["check-ignore", "-q", resolve(dir)])) === undefined;
}

export async function writeChecked(
  name: string,
  snapshot: Record<string, FileState>,
  cwd = process.cwd(),
): Promise<void> {
  await writeFile(join(workDirFor(name, cwd), "checked.json"), `${JSON.stringify(snapshot)}\n`);
}

export async function readChecked(
  name: string,
  cwd = process.cwd(),
): Promise<Record<string, FileState> | undefined> {
  const text = await readText(join(workDirFor(name, cwd), "checked.json"));
  return text === null ? undefined : (JSON.parse(text) as Record<string, FileState>);
}
