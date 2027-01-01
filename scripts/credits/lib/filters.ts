import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

export interface Filters {
  bots: { names: string[]; emails: string[] };
  sharedNames: string[];
}

export const filtersFile = resolve(
  fileURLToPath(new URL(".", import.meta.url)),
  "../data/filters.yaml",
);

export function loadFilters(file = filtersFile): Filters {
  const raw = (parse(readFileSync(file, "utf8")) ?? {}) as Partial<Filters>;
  return {
    bots: { names: raw.bots?.names ?? [], emails: raw.bots?.emails ?? [] },
    sharedNames: raw.sharedNames ?? [],
  };
}

function globMatch(pattern: string, value: string): boolean {
  const re = new RegExp(
    `^${pattern
      .toLowerCase()
      .split("*")
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join(".*")}$`,
  );
  return re.test(value.toLowerCase());
}

export function isBot(filters: Filters, name: string, email: string): boolean {
  return (
    filters.bots.names.some((p) => globMatch(p, name)) ||
    filters.bots.emails.some((p) => globMatch(p, email))
  );
}

export function isSharedName(filters: Filters, name: string): boolean {
  const n = name.trim().toLowerCase();
  return filters.sharedNames.some((s) => s.toLowerCase() === n);
}
