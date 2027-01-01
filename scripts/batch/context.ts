import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path";
import { type ContentScan, scanContent } from "../../src/graph/index-scan";
import type { Http } from "./http";

export interface BatchReport {
  lines: string[];
  held: string[];
  failed: string[];
  /** Lines for the end of the commit message, which later runs read back. */
  trailers: string[];
}

export interface BatchContext {
  repo: string;
  content: string;
  now: Date;
  http: Http;
  cacheDir: string;
  report: BatchReport;
  log: (line: string) => void;
  env: Record<string, string | undefined>;
  scan(): Promise<ContentScan>;
}

export const today = (now: Date) => now.toISOString().slice(0, 10);

export function newReport(): BatchReport {
  return { lines: [], held: [], failed: [], trailers: [] };
}

export function scanner(content: string): () => Promise<ContentScan> {
  return () => scanContent(content);
}

export async function writeIfChanged(path: string, text: string): Promise<boolean> {
  const old = await readFile(path, "utf8").catch(() => undefined);
  if (old === text) return false;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, text);
  return true;
}

export async function removePath(path: string): Promise<void> {
  await rm(path, { recursive: true, force: true });
}

export const repoPath = (ctx: Pick<BatchContext, "repo">, path: string) =>
  relative(ctx.repo, path).split("\\").join("/");
