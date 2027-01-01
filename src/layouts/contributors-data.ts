import { type CollectionKey, getCollection } from "astro:content";
import type { EntityRowProps } from "../components/ui/primitives";
import { itemKindLabel, type LinkItem } from "../components/wiki/items";
import { getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { fill, formatCount } from "../i18n/format";
import { collate } from "../i18n/locales";
import { capitalise, ui } from "../i18n/ui";
import { uiWiki } from "../i18n/ui-wiki";
import { entityTypes } from "../schemas/entity-types";
import type { CreditInput } from "./credit-data";
import { linkFor } from "./entity-data";

export interface Contributor {
  key: string;
  name: string;
  url?: string;
  kind?: string;
  authored: number;
  credited: number;
  edits: number;
  roles: string[];
  first?: string;
  last?: string;
}

interface PageCredits {
  key: string;
  credits: CreditInput[];
}

const creditsCache = new WeakMap<object, Promise<PageCredits[]>>();

async function allPageCredits(): Promise<PageCredits[]> {
  const graph = await getGraph();
  let credits = creditsCache.get(graph);
  if (!credits) {
    credits = readPageCredits(new Set([...graph.nodes.values()].map((node) => node.kind)));
    creditsCache.set(graph, credits);
  }
  return credits;
}

async function readPageCredits(kinds: ReadonlySet<string>): Promise<PageCredits[]> {
  const out: PageCredits[] = [];
  // Types with no pages are skipped, since reading an empty collection logs a warning.
  const collections: CollectionKey[] = [...entityTypes.filter((type) => kinds.has(type)), "blog"];
  for (const collection of collections) {
    for (const entry of await getCollection(collection)) {
      if (entry.id.includes("/")) continue;
      const credits = ((entry.data as { credits?: CreditInput[] }).credits ?? []) as CreditInput[];
      const key = collection === "blog" ? `post/${entry.id}` : entry.id;
      if (credits.length) out.push({ key, credits });
    }
  }
  return out;
}

const creditKey = (c: CreditInput) =>
  c.person ?? (c.github ? `github:${c.github.toLowerCase()}` : `name:${c.name}`);

export async function contributors(locale: string): Promise<Contributor[]> {
  const graph = await getGraph();
  const people = new Map<
    string,
    Contributor & { authoredIn: Set<string>; creditedIn: Set<string> }
  >();
  const get = (key: string, credit?: CreditInput) => {
    let c = people.get(key);
    if (c) return c;
    const node = credit?.person || !credit ? graph.node(key) : undefined;
    if (!credit || credit.person) {
      if (!node) return undefined;
      c = {
        key,
        name: titleIn(node, locale),
        url: graph.url(node, locale),
        kind: node.kind,
        authored: 0,
        credited: 0,
        edits: 0,
        roles: [],
        authoredIn: new Set(),
        creditedIn: new Set(),
      };
    } else {
      c = {
        key,
        name: credit.github ?? credit.name ?? "",
        url: credit.github ? `https://github.com/${credit.github}` : undefined,
        authored: 0,
        credited: 0,
        edits: 0,
        roles: [],
        authoredIn: new Set(),
        creditedIn: new Set(),
      };
    }
    people.set(key, c);
    return c;
  };

  for (const edge of graph.edges) {
    if (edge.relation !== "author") continue;
    const c = get(edge.to);
    if (!c) continue;
    c.authoredIn.add(edge.from);
    if (!c.roles.includes("author")) c.roles.push("author");
  }

  for (const page of await allPageCredits()) {
    for (const credit of page.credits) {
      const c = get(creditKey(credit), credit);
      if (!c) continue;
      if (credit.role === "author") c.authoredIn.add(page.key);
      else c.creditedIn.add(page.key);
      c.edits += credit.edits ?? 0;
      const from = (credit.from ?? credit.to)?.slice(0, 4);
      const to = (credit.to ?? credit.from)?.slice(0, 4);
      if (from && (!c.first || from < c.first)) c.first = from;
      if (to && (!c.last || to > c.last)) c.last = to;
      if (!c.roles.includes(credit.role)) c.roles.push(credit.role);
    }
  }

  return [...people.values()]
    .map(({ authoredIn, creditedIn, ...c }) => ({
      ...c,
      authored: authoredIn.size,
      credited: [...creditedIn].filter((k) => !authoredIn.has(k)).length,
    }))
    .sort(
      (a, b) =>
        b.authored + b.credited - (a.authored + a.credited) ||
        b.edits - a.edits ||
        collate(locale)(a.name, b.name) ||
        a.key.localeCompare(b.key),
    );
}

export interface PersonCredit {
  page: LinkItem;
  roles: string[];
  edits: number;
  from?: string;
  to?: string;
}

export async function creditsOfPerson(id: string, locale: string): Promise<PersonCredit[]> {
  const out: PersonCredit[] = [];
  for (const page of await allPageCredits()) {
    const mine = page.credits.filter((c) => c.person === id);
    if (mine.length === 0) continue;
    const link = await linkFor(page.key, locale);
    if (!link) continue;
    const froms = mine.map((c) => c.from).filter((d): d is string => Boolean(d));
    const tos = mine.map((c) => c.to).filter((d): d is string => Boolean(d));
    out.push({
      page: link,
      roles: [...new Set(mine.map((c) => c.role))],
      edits: mine.reduce((n, c) => n + (c.edits ?? 0), 0),
      from: froms.sort()[0],
      to: tos.sort().at(-1),
    });
  }
  return out.sort(
    (a, b) =>
      (b.to ?? "").localeCompare(a.to ?? "") ||
      b.edits - a.edits ||
      collate(locale)(a.page.title, b.page.title),
  );
}

export interface ContributionRole {
  role: string;
  label: string;
  rows: EntityRowProps[];
}

export async function contributionRows(id: string, locale: string): Promise<ContributionRole[]> {
  const t = ui(locale);
  const w = uiWiki(locale);
  const contributions = await creditsOfPerson(id, locale);
  const roles = [...new Set(contributions.map((c) => c.roles[0]).filter((r) => r !== undefined))];
  return roles.map((role) => ({
    role,
    label: t.credits.roles[role] ?? capitalise(role),
    rows: contributions
      .filter((c) => c.roles[0] === role)
      .map((c) => ({
        title: c.page.title,
        href: c.page.url,
        ...(c.page.date ? { date: c.page.date } : {}),
        label: itemKindLabel(t, c.page, { records: true }),
        stub: c.page.stub,
        ...(c.edits
          ? { aside: fill(w.edits[c.edits === 1 ? 0 : 1], { n: formatCount(c.edits, locale) }) }
          : {}),
        hooks: { "data-kind": c.page.kind },
      })),
  }));
}
