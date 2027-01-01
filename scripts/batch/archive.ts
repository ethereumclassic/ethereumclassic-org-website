import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";
import type { BatchContext } from "./context";
import { git } from "./git";

export const artifactName = "archive-records";
export const patchName = "archive-records.patch";
export const archiveTrailer = "Batch-Archive:";
export const archivePrefix = "content/data/archive/";
const pageSize = 10;

interface Artifact {
  id: number;
  name: string;
  expired: boolean;
  created_at: string;
  archive_download_url: string;
  workflow_run?: { head_branch?: string };
}

export interface FilePatch {
  path: string;
  text: string;
}

export function splitPatch(patch: string, prefix = archivePrefix): FilePatch[] {
  const parts = patch.split(/^(?=diff --git )/m).filter((part) => part.startsWith("diff --git "));
  return parts.map((text) => {
    const header = text.slice(0, text.indexOf("\n"));
    const paths = [...header.matchAll(/ [ab]\/(\S+)/g)].map((m) => m[1] as string);
    const renamed = [...text.matchAll(/^(?:rename|copy) (?:from|to) (.+)$/gm)].map(
      (m) => m[1] as string,
    );
    const all = [...paths, ...renamed];
    const outside = all.find((p) => !p.startsWith(prefix) || p.includes(".."));
    if (!all.length || outside) {
      throw new Error(`${patchName} touches ${outside ?? header}, outside ${prefix}`);
    }
    return { path: paths.at(-1) as string, text: text.endsWith("\n") ? text : `${text}\n` };
  });
}

export function unzipFile(zip: Uint8Array, name: string): Uint8Array | undefined {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  let end = -1;
  for (let i = zip.length - 22; i >= Math.max(0, zip.length - 22 - 65_535); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("the artifact is not a zip archive");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const decoder = new TextDecoder();
  for (let n = 0; n < count; n++) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new Error("broken zip central directory");
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extra = view.getUint16(at + 30, true);
    const comment = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const entry = decoder.decode(zip.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + extra + comment;
    if (entry !== name) continue;
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const data = zip.subarray(start, start + size);
    if (method === 0) return data;
    if (method === 8) return new Uint8Array(inflateRawSync(data));
    throw new Error(`${name} uses zip method ${method}`);
  }
  return undefined;
}

/** The patches main already holds, from the commits that brought them in. */
export async function appliedPatches(repo: string): Promise<number[]> {
  const out = await git(repo, [
    "log",
    "--first-parent",
    "-50",
    "--format=%B",
    `--grep=^${archiveTrailer}`,
    "HEAD",
  ]).catch(() => "");
  return [...out.matchAll(/^Batch-Archive:((?: \d+)+)\s*$/gm)].flatMap((m) =>
    (m[1] as string).trim().split(" ").map(Number),
  );
}

async function gitApply(repo: string, file: string, args: string[]): Promise<boolean> {
  try {
    await git(repo, ["apply", ...args, file]);
    return true;
  } catch {
    return false;
  }
}

export interface ApplyResult {
  applied: string[];
  present: string[];
  held: string[];
}

export async function applyArchivePatch(
  repo: string,
  patch: string,
  scratch: string,
): Promise<ApplyResult> {
  const parts = splitPatch(patch);
  const result: ApplyResult = { applied: [], present: [], held: [] };
  await mkdir(scratch, { recursive: true });
  const file = join(scratch, "part.patch");
  try {
    for (const part of parts) {
      await writeFile(file, part.text);
      if (await gitApply(repo, file, ["--check"])) {
        await git(repo, ["apply", file]);
        result.applied.push(part.path);
      } else if (await gitApply(repo, file, ["--check", "--reverse"])) {
        result.present.push(part.path);
      } else {
        result.held.push(part.path);
      }
    }
  } finally {
    await rm(file, { force: true });
  }
  return result;
}

export function pending(artifacts: Artifact[], applied: number[], branch: string): Artifact[] {
  const done = new Set(applied);
  return artifacts
    .filter(
      (a) =>
        a.name === artifactName &&
        !a.expired &&
        !done.has(a.id) &&
        (a.workflow_run?.head_branch ?? branch) === branch,
    )
    .sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id - b.id);
}

export async function runArchive(ctx: BatchContext): Promise<string> {
  const token = ctx.env.GITHUB_TOKEN;
  const repository = ctx.env.GITHUB_REPOSITORY;
  if (!token || !repository) {
    return "archive: skipped, GITHUB_TOKEN and GITHUB_REPOSITORY are needed for the daily patch";
  }
  const branch = ctx.env.GITHUB_REF_NAME || "main";
  const listing = await ctx.http.json<{ artifacts: Artifact[] }>(
    `https://api.github.com/repos/${repository}/actions/artifacts?name=${artifactName}&per_page=${pageSize}`,
  );
  const todo = pending(listing.artifacts ?? [], await appliedPatches(ctx.repo), branch);
  if (!todo.length) return "archive: no new daily patch";
  const patches: { id: number; parts: FilePatch[]; text: string }[] = [];
  for (const artifact of todo) {
    const zip = await ctx.http.bytes(artifact.archive_download_url);
    const bytes = unzipFile(zip, patchName);
    const text = bytes ? new TextDecoder().decode(bytes) : "";
    patches.push({ id: artifact.id, parts: splitPatch(text), text });
  }
  const totals: ApplyResult = { applied: [], present: [], held: [] };
  const held = new Set<string>();
  for (const [i, patch] of patches.entries()) {
    const result = await applyArchivePatch(ctx.repo, patch.text, join(ctx.cacheDir, "archive"));
    totals.applied.push(...result.applied);
    totals.present.push(...result.present);
    const later = new Set(patches.slice(i + 1).flatMap((p) => p.parts.map((part) => part.path)));
    for (const path of result.held) if (!later.has(path)) held.add(path);
  }
  for (const path of held) {
    ctx.report.held.push(
      `archive: ${path} changed since the daily link run, transition not applied`,
    );
  }
  totals.held = [...held];
  // Recorded even with parts held, which wait for a later link check.
  ctx.report.trailers.push(`${archiveTrailer} ${patches.map((p) => p.id).join(" ")}`);
  const applied = new Set(totals.applied).size;
  return `archive: ${todo.length} daily patch${todo.length === 1 ? "" : "es"}, ${applied} record${applied === 1 ? "" : "s"} changed, ${new Set(totals.present).size} already in, ${new Set(totals.held).size} held`;
}
