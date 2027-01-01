import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import type { PageUnits } from "./units";

export interface Lock {
  pages: Record<string, PageUnits>;
  strings: Record<string, string>;
}

export const lockPath = (cwd: string, locale: string) =>
  resolve(process.env.NEOCLASSIC_LOCK_DIR ?? resolve(cwd, "i18n"), `${locale}.lock.json`);

export async function readLock(cwd: string, locale: string): Promise<Lock> {
  try {
    const data = JSON.parse(await readFile(lockPath(cwd, locale), "utf8")) as Partial<Lock>;
    return { pages: data.pages ?? {}, strings: data.strings ?? {} };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { pages: {}, strings: {} };
    throw error;
  }
}

const sorted = <T>(record: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(record).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

export async function writeLock(cwd: string, locale: string, lock: Lock): Promise<void> {
  const path = lockPath(cwd, locale);
  await mkdir(dirname(path), { recursive: true });
  const pages = sorted(
    Object.fromEntries(
      Object.entries(lock.pages).map(([key, units]) => [
        key,
        { ...units, fields: sorted(units.fields) },
      ]),
    ),
  );
  await writeFile(path, `${JSON.stringify({ pages, strings: sorted(lock.strings) }, null, 2)}\n`);
}

export function stampPage(
  previous: PageUnits | undefined,
  english: PageUnits,
  translated: { fields: readonly string[]; body: boolean },
): PageUnits {
  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(english.fields)) {
    const next = translated.fields.includes(key) ? value : previous?.fields[key];
    if (next) fields[key] = next;
  }
  const out: PageUnits = { fields };
  const body = translated.body ? english : previous;
  if (body?.body) {
    out.body = body.body;
    if (body.parts) out.parts = body.parts;
  }
  return out;
}
