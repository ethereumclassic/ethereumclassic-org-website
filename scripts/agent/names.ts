import type { ContentIndex, IndexEntry } from "../../src/graph/index-scan";
import type { EntityType } from "../../src/schemas/entity-types";

export interface NameMatch {
  id: string;
  type: EntityType;
  name: string;
}

const taggable: readonly EntityType[] = [
  "project",
  "person",
  "org",
  "fork",
  "ecip",
  "concept",
  "event",
  "network",
];

const commonWords = new Set(
  [
    "edge",
    "mess",
    "hens",
    "alex",
    "abra",
    "mainnet",
    "classic",
    "ethereum",
    "mining",
    "wallet",
    "bridge",
    "exchange",
    "status",
    "trust",
    "guard",
    "jaxx",
    "zero",
    "nova",
    "pool",
    "mint",
    "core",
    "block",
    "chain",
    "proof",
  ].map((w) => w.toLowerCase()),
);

interface Pattern {
  match: NameMatch;
  regex: RegExp;
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function namesOf(entry: IndexEntry): string[] {
  const en = [entry.titles.en, ...(entry.aliases.en ?? [])].filter(
    (n): n is string => typeof n === "string" && n.trim().length > 0,
  );
  return [...new Set(en)];
}

export function buildMatcher(index: ContentIndex): (text: string) => NameMatch[] {
  const patterns: Pattern[] = [];
  for (const entry of index.entries.values()) {
    if (!taggable.includes(entry.type)) continue;
    for (const name of namesOf(entry)) {
      const owners = index.names.get(name.toLowerCase()) ?? [];
      if (owners.length !== 1) continue;
      if (name.length < 3) continue;
      const words = name.split(/\s+/);
      const plainWord = words.length === 1 && /^[A-Za-z]+$/.test(name);
      if (plainWord && (commonWords.has(name.toLowerCase()) || name.length < 4)) continue;
      const flags = plainWord ? "gu" : "giu";
      const regex = new RegExp(
        `(?<![\\p{L}\\p{N}-])${escapeRegex(name)}(?![\\p{L}\\p{N}]|-\\p{L})`,
        flags,
      );
      patterns.push({ match: { id: entry.id, type: entry.type, name }, regex });
    }
  }
  patterns.sort((a, b) => b.match.name.length - a.match.name.length);
  return (text: string) => {
    const out = new Map<string, NameMatch>();
    let rest = text;
    for (const { match, regex } of patterns) {
      regex.lastIndex = 0;
      if (!regex.test(rest)) continue;
      if (!out.has(match.id)) out.set(match.id, match);
      rest = rest.replace(new RegExp(regex.source, regex.flags), (m) => " ".repeat(m.length));
    }
    return [...out.values()];
  };
}

export function catalogue(index: ContentIndex, types: readonly EntityType[] = taggable): string {
  const lines: string[] = [];
  for (const type of types) {
    for (const entry of index.byType.get(type) ?? []) {
      const aliases = (entry.aliases.en ?? []).filter((a) => a !== entry.titles.en);
      lines.push(
        `${entry.id}\t${type}\t${entry.titles.en ?? entry.id}${aliases.length ? `\t${aliases.join("; ")}` : ""}`,
      );
    }
  }
  return `${lines.join("\n")}\n`;
}

export function isTaggable(index: ContentIndex, id: string): boolean {
  const entry = index.entries.get(id);
  return Boolean(entry && taggable.includes(entry.type));
}
