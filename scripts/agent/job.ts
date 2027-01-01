import type { ContentIndex } from "../../src/graph/index-scan";
import type { Llm } from "../lib/llm";
import type { WorkManifest } from "./work";

export type Options = Record<string, string | boolean | undefined>;

export interface Context {
  cwd: string;
  root: string;
  index: ContentIndex;
  options: Options;
  log: (line: string) => void;
}

export interface Prepared<Item> {
  items: Item[];
  allowed: string[];
  readable: string;
  extras?: Record<string, string>;
}

export interface Issue {
  file: string;
  message: string;
}

export interface Job<Item = unknown> {
  name: string;
  description: string;
  workName(options: Options): string;
  prepare(ctx: Context): Promise<Prepared<Item>>;
  check(ctx: Context, manifest: WorkManifest<Item>, changed: string[]): Promise<Issue[]>;
  group(manifest: WorkManifest<Item>, file: string): string[];
  stamp?(
    ctx: Context,
    manifest: WorkManifest<Item>,
    kept: string[],
    issues: Issue[],
  ): Promise<string>;
  api(ctx: Context, manifest: WorkManifest<Item>, llm: Llm): Promise<string>;
  offline(ctx: Context, manifest: WorkManifest<Item>): Promise<string>;
}

export const option = (options: Options, key: string): string | undefined => {
  const value = options[key];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
};

export const listOption = (options: Options, key: string): string[] =>
  (option(options, key) ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export function limitOption(options: Options, fallback: number): number {
  const raw = option(options, "limit");
  if (raw === undefined) return fallback;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) throw new Error(`--limit wants a whole number, got "${raw}"`);
  return n;
}

export function englishLineIssues(text: string, max = 200): string[] {
  const out: string[] = [];
  if (!text.trim()) out.push("is empty");
  if (/\n/.test(text)) out.push("spans several lines, write one");
  if (text.length > max) out.push(`is ${text.length} characters, keep it under ${max}`);
  if (/[—]/.test(text)) out.push("uses an em dash, use a comma or a period");
  if (/;/.test(text)) out.push("uses a semicolon, use a period");
  if (/\b(delve|tapestry|game-changer|groundbreaking|revolutionary|seamless)\b/i.test(text)) {
    out.push("uses a word the style guide bans");
  }
  return out;
}

export const sameJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
