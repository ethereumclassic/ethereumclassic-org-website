import { existsSync, readFileSync } from "node:fs";
import { rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import {
  creditsText,
  type Entry,
  mergeRecompute,
  PageCredits,
  parseEntries,
  targetOf,
} from "./entries";
import { type Filters, loadFilters } from "./filters";
import { BlobReader, git } from "./git";
import { commitLogin, readCommitLogins, siteRepo, writeCommitLogins } from "./github";
import { Identities, type Person } from "./identity";
import { frontmatterOf, pageOf, readPersons } from "./pages";
import { editsPage, landedUnits, localeOfFile } from "./prs";

export interface ComputeOptions {
  root: string;
  pages: string[];
  landing: string;
  dryRun?: boolean;
  network?: boolean;
  saveLogins?: boolean;
  filters?: Filters;
  persons?: Person[];
  commitLogins?: Map<string, string | null>;
  commitLoginsFile?: string;
  log?: (line: string) => void;
}

export interface FileChange {
  page: string;
  before: string;
  after: string;
}

export interface ComputeResult {
  changes: FileChange[];
  credits: Map<string, Entry[]>;
  report: {
    pages: number;
    pagesWithCredits: number;
    entries: Record<string, number>;
    contributors: number;
    nameOnly: string[];
    turnedManual: number;
    conflicts: string[];
    unresolved: string[];
    lookups: { asked: number; found: number; failed: number };
  };
}

export async function computeCredits(options: ComputeOptions): Promise<ComputeResult> {
  const { root } = options;
  const log = options.log ?? (() => {});
  const filters = options.filters ?? loadFilters();
  const persons = options.persons ?? readPersons(root);
  const personIds = new Set(persons.map((p) => p.id));
  const commitLogins = options.commitLogins ?? readCommitLogins(options.commitLoginsFile);
  const identities = new Identities(persons, filters, commitLogins);

  const landed = new Map<string, Entry[]>();
  const blobs = new BlobReader(root);
  try {
    for (const page of options.pages) {
      const text = await blobs.read(`${options.landing}:${page}/credits.yaml`);
      const entries = text ? parseEntries(parse(text)).filter((e) => e.origin !== "manual") : [];
      landed.set(page, entries);
      for (const e of entries) identities.addTarget(targetOf(e));
    }
  } finally {
    blobs.close();
  }

  const text = await git(root, [
    "log",
    "--no-merges",
    "--format=%H%x1f%an%x1f%ae",
    options.landing,
  ]);
  for (const line of text.split("\n")) {
    const [sha, name, email] = line.split("\x1f");
    if (sha && name !== undefined && email !== undefined) {
      identities.add(name, email, { sha, repo: siteRepo }, false);
    }
  }

  const units = await landedUnits(root, options.landing);
  const selected = new Set(options.pages);
  for (const u of units) {
    const used = u.files.some((f) => {
      const page = pageOf(f);
      return page !== undefined && selected.has(page) && editsPage(page, f);
    });
    for (const a of u.authors) {
      identities.add(a.name, a.email, a.sha ? { sha: a.sha, repo: siteRepo } : undefined, used);
    }
  }

  const lookups = { asked: 0, found: 0, failed: 0 };
  if (options.network) {
    const candidates = identities.lookupCandidates();
    if (candidates.length) log(`credits: asking GitHub about ${candidates.length} commits`);
    const learned = new Map<string, string | null>();
    for (const c of candidates) {
      lookups.asked++;
      const login = await commitLogin(c.repo, c.sha);
      if (login === undefined) {
        lookups.failed++;
        continue;
      }
      if (login) lookups.found++;
      learned.set(c.sha, login);
    }
    if (learned.size) {
      identities.learn(learned);
      if (!options.dryRun && options.saveLogins !== false)
        writeCommitLogins(commitLogins, options.commitLoginsFile);
    }
  }

  const changes: FileChange[] = [];
  const credits = new Map<string, Entry[]>();
  let turnedManual = 0;
  const entryCounts: Record<string, number> = {};
  const people = new Set<string>();
  const nameOnly = new Set<string>();
  for (const page of options.pages) {
    const acc = new PageCredits();
    const data = frontmatterOf(root, page);
    const authors = Array.isArray(data.authors) ? (data.authors as string[]) : [];
    for (const id of authors)
      if (personIds.has(id)) acc.add({ person: id }, "author", { origin: "git" });

    for (const e of landed.get(page) ?? []) {
      const target = identities.targetOfLanded(targetOf(e));
      if (target)
        acc.seed({ ...e, person: undefined, github: undefined, name: undefined, ...target });
    }
    for (const unit of units) {
      const touched = unit.files.filter((f) => editsPage(page, f));
      if (touched.length === 0) continue;
      const locales = [...new Set(touched.map(localeOfFile))];
      for (const a of unit.authors) {
        const target = identities.target(a.name, a.email);
        if (!target) continue;
        for (const locale of locales) {
          acc.add(target, locale ? "translator" : "editor", {
            date: unit.date,
            edits: 1,
            origin: "pr",
            locale,
          });
        }
      }
    }

    const file = join(root, page, "credits.yaml");
    const before = existsSync(file) ? readFileSync(file, "utf8") : "";
    const existing = before ? parseEntries(parse(before)) : [];
    const merged = mergeRecompute(existing, acc.entries());
    turnedManual += merged.turnedManual;
    const after = merged.entries.length ? creditsText(merged.entries, `${page}/credits.yaml`) : "";
    credits.set(page, merged.entries);
    for (const e of merged.entries) {
      entryCounts[e.origin] = (entryCounts[e.origin] ?? 0) + 1;
      people.add(
        e.person
          ? `person:${e.person}`
          : e.github
            ? `github:${e.github.toLowerCase()}`
            : `name:${e.name}`,
      );
      if (e.name) nameOnly.add(e.name);
    }
    if (before !== after) {
      changes.push({ page, before, after });
      if (!options.dryRun) {
        if (after) await writeFile(file, after);
        else await rm(file, { force: true });
      }
    }
  }

  return {
    changes,
    credits,
    report: {
      pages: options.pages.length,
      pagesWithCredits: [...credits.values()].filter((e) => e.length).length,
      entries: entryCounts,
      contributors: people.size,
      nameOnly: [...nameOnly].sort(),
      turnedManual,
      conflicts: [...identities.report.conflicts].sort(),
      unresolved: [...identities.report.unresolved].sort(),
      lookups,
    },
  };
}
