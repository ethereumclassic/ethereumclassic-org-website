import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { defaultLocale, locales } from "../i18n/locales";
import { type ParsedMarkdown, parseYaml, splitFrontmatter } from "./frontmatter";

export interface SourceFile extends ParsedMarkdown {
  path: string;
  raw: string;
}

export interface RecordFolder {
  id: string;
  dir: string;
  index: SourceFile;
  translations: Map<string, SourceFile>;
  credits?: { path: string; raw: string; data: unknown };
  sidecar?: { path: string; raw: string; data: Record<string, unknown> };
  assets: string[];
}

const localeFile = /^index\.([A-Za-z-]+)\.md$/;
const knownLocales = new Set(locales.map((l) => l.code));

async function readSource(path: string): Promise<SourceFile> {
  const raw = await readFile(path, "utf8");
  return { path, raw, ...splitFrontmatter(raw, path) };
}

export interface FoundFolder {
  id: string;
  dir: string;
}

async function readDir(dir: string) {
  try {
    return (await readdir(dir, { withFileTypes: true })).filter((e) => !e.name.startsWith("."));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function listRecordFolders(dir: string): Promise<FoundFolder[]> {
  const out: FoundFolder[] = [];
  const walk = async (parent: string): Promise<void> => {
    const entries = (await readDir(parent)).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const path = join(parent, entry.name);
      const children = await readDir(path);
      const isShard =
        !children.some((c) => c.isFile() && c.name === "index.md") &&
        children.length > 0 &&
        children.every((c) => c.isDirectory());
      if (isShard) await walk(path);
      else out.push({ id: entry.name, dir: path });
    }
  };
  await walk(dir);
  return out;
}

export interface FoundFile {
  name: string;
  path: string;
}

export async function listDataFiles(
  dir: string,
  extensions: readonly string[],
): Promise<FoundFile[]> {
  const out: FoundFile[] = [];
  const walk = async (parent: string): Promise<void> => {
    const entries = (await readDir(parent)).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const path = join(parent, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.isFile() && extensions.some((ext) => entry.name.endsWith(ext))) {
        out.push({ name: entry.name, path });
      }
    }
  };
  await walk(dir);
  return out;
}

export async function readRecordFolder(
  dir: string,
  id: string,
  only?: ReadonlySet<string>,
): Promise<RecordFolder> {
  const names = (await readdir(dir)).sort();
  if (!names.includes("index.md")) {
    throw new Error(`${dir}: a record folder needs an index.md`);
  }
  const index = await readSource(join(dir, "index.md"));
  const translations = new Map<string, SourceFile>();
  const assets: string[] = [];
  let credits: RecordFolder["credits"];
  let sidecar: RecordFolder["sidecar"];
  for (const name of names) {
    if (name === "index.md" || name.startsWith(".")) continue;
    const path = join(dir, name);
    const locale = name.match(localeFile)?.[1];
    if (locale) {
      if (locale === defaultLocale || !knownLocales.has(locale)) {
        throw new Error(`${path}: "${locale}" is not a locale in src/i18n/locales.ts`);
      }
      if (!only || only.has(locale)) translations.set(locale, await readSource(path));
    } else if (name === "credits.yaml") {
      const raw = await readFile(path, "utf8");
      credits = { path, raw, data: parseYaml(raw, path) ?? [] };
    } else if (name === "data.yaml") {
      const raw = await readFile(path, "utf8");
      const data = parseYaml(raw, path) ?? {};
      if (typeof data !== "object" || Array.isArray(data)) {
        throw new Error(`${path}: data.yaml must be a YAML mapping`);
      }
      sidecar = { path, raw, data: data as Record<string, unknown> };
    } else if (name.endsWith(".md")) {
      throw new Error(`${path}: only index.md and index.<locale>.md belong in a record folder`);
    } else {
      assets.push(name);
    }
  }
  return { id, dir, index, translations, credits, sidecar, assets };
}
