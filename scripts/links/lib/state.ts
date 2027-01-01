import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export interface CheckState {
  failDays: string[];
  lastKind?: "dead" | "blocked";
  lastCode?: number;
  lastOk?: string;
}

export interface LinkState {
  checks: Record<string, CheckState>;
  cdx: Record<string, string>;
  /** The day of the last scan of the site. */
  scanned?: string;
  spn: {
    submitted: Record<string, string>;
    day?: string;
    count: number;
    notBefore?: string;
    strikes: number;
  };
}

export const defaultStateDir = process.env.NEOCLASSIC_LINKS_STATE ?? ".cache/links";

export function emptyState(): LinkState {
  return { checks: {}, cdx: {}, spn: { submitted: {}, count: 0, strikes: 0 } };
}

export async function loadState(dir: string): Promise<LinkState> {
  try {
    const raw = JSON.parse(await readFile(join(dir, "state.json"), "utf8")) as Partial<LinkState>;
    const empty = emptyState();
    return {
      checks: raw.checks ?? empty.checks,
      cdx: raw.cdx ?? empty.cdx,
      scanned: raw.scanned,
      spn: { ...empty.spn, ...(raw.spn ?? {}) },
    };
  } catch {
    return emptyState();
  }
}

export async function saveState(dir: string, state: LinkState): Promise<void> {
  const file = join(dir, "state.json");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(state, null, 1)}\n`);
}

export function utcDay(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}
