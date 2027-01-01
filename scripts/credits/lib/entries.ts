import { createHash } from "node:crypto";
import { stringify } from "yaml";
import { type CreditEntry, creditRoles, creditsFile } from "../../../src/schemas/credits";
import { type CreditTarget, targetKey } from "./identity";

export type Role = (typeof creditRoles)[number];

export interface Entry {
  person?: string;
  github?: string;
  name?: string;
  role: Role;
  locale?: string;
  from?: string;
  to?: string;
  edits?: number;
  origin: "git" | "pr" | "manual";
  hash?: string;
}

export function targetOf(e: Entry): CreditTarget {
  if (e.person) return { person: e.person };
  if (e.github) return { github: e.github };
  return { name: e.name ?? "" };
}

export function entryKey(e: Entry): string {
  return `${targetKey(targetOf(e))}|${e.role}|${e.locale ?? ""}`;
}

export function entryHash(e: Entry): string {
  const fields = [
    e.person ?? "",
    e.github ?? "",
    e.name ?? "",
    e.role,
    e.locale ?? "",
    e.from ?? "",
    e.to ?? "",
    e.edits ?? "",
  ];
  return createHash("sha256").update(JSON.stringify(fields)).digest("hex").slice(0, 6);
}

export function handEdited(e: Entry): boolean {
  return e.origin !== "manual" && e.hash !== entryHash(e);
}

export function sealed(e: Entry): Entry {
  return { ...e, hash: entryHash(e) };
}

export class PageCredits {
  private map = new Map<string, Entry>();

  add(
    target: CreditTarget,
    role: Role,
    opts: { date?: string; edits?: number; origin: "git" | "pr"; locale?: string },
  ): void {
    const draft: Entry = { ...target, role, origin: opts.origin };
    if (opts.locale) draft.locale = opts.locale;
    const key = entryKey(draft);
    let e = this.map.get(key);
    if (!e) {
      e = draft;
      this.map.set(key, e);
    }
    if (opts.origin === "git") e.origin = "git";
    if (opts.edits) e.edits = (e.edits ?? 0) + opts.edits;
    if (opts.date) {
      const day = opts.date.slice(0, 10);
      if (!e.from || day < e.from) e.from = day;
      if (!e.to || day > e.to) e.to = day;
    }
  }

  seed(entry: Entry): void {
    const { hash: _hash, edits, from, to, ...rest } = entry;
    const target = targetOf(entry);
    const origin = entry.origin === "pr" ? "pr" : "git";
    this.add(target, rest.role, { origin, locale: rest.locale, date: from, edits });
    if (to) this.add(target, rest.role, { origin, locale: rest.locale, date: to });
  }

  entries(): Entry[] {
    return [...this.map.values()];
  }
}

const roleOrder = new Map(creditRoles.map((r, i) => [r, i]));

function displayKey(e: Entry): string {
  return (e.person ?? e.github ?? e.name ?? "").toLowerCase();
}

export function sortEntries(entries: Entry[]): Entry[] {
  return [...entries].sort(
    (a, b) =>
      (roleOrder.get(a.role) ?? 99) - (roleOrder.get(b.role) ?? 99) ||
      (b.edits ?? 0) - (a.edits ?? 0) ||
      (a.from ?? "").localeCompare(b.from ?? "") ||
      displayKey(a).localeCompare(displayKey(b)) ||
      (a.locale ?? "").localeCompare(b.locale ?? ""),
  );
}

export interface MergeResult {
  entries: Entry[];
  turnedManual: number;
}

export function mergeRecompute(existing: Entry[], derived: Entry[]): MergeResult {
  const kept: Entry[] = [];
  let turnedManual = 0;
  for (const e of existing) {
    if (e.origin === "manual") kept.push(e);
    else if (handEdited(e)) {
      const { hash: _hash, ...rest } = e;
      kept.push({ ...rest, origin: "manual" });
      turnedManual++;
    }
  }
  const taken = new Set(kept.map(entryKey));
  const fresh = derived.filter((e) => !taken.has(entryKey(e))).map(sealed);
  return { entries: sortEntries([...kept, ...fresh]), turnedManual };
}

const fieldOrder = [
  "person",
  "github",
  "name",
  "role",
  "locale",
  "from",
  "to",
  "edits",
  "origin",
  "hash",
] as const;

export function creditsText(entries: Entry[], file: string): string {
  const rows = entries.map((e) => {
    const row: Record<string, unknown> = {};
    for (const k of fieldOrder) if (e[k] !== undefined) row[k] = e[k];
    return row;
  });
  const parsed = creditsFile.safeParse(rows);
  if (!parsed.success) {
    throw new Error(`${file}: invalid credits, ${parsed.error.issues[0]?.message}`);
  }
  const lines = rows.map(
    (row) =>
      `- ${stringify(row, { flow: true, lineWidth: 0 })
        .trim()
        .replace(/^\{(\S)/, "{ $1")
        .replace(/(\S)\}$/, "$1 }")}`,
  );
  return `${lines.join("\n")}\n`;
}

export function parseEntries(data: unknown): Entry[] {
  if (!Array.isArray(data)) return [];
  return (data as CreditEntry[]).map((e) => ({ ...e, origin: e.origin ?? "manual" }) as Entry);
}
