import { getCollection } from "astro:content";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";
import { type AvatarImage, monogramOf, squarePx } from "../components/ui/primitives";
import { contentRoot } from "../content-root";
import { getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { listed } from "../graph/select";
import { collate } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { servedForm } from "../legacy/routes";
import { type PeopleView, peopleViewRoute } from "../links/people";
import { isCurrent, type Role } from "../schemas/roles";
import { type Contributor, contributors } from "./contributors-data";
import { savedAvatar } from "./credit-data";

const avatarPx = squarePx.sm;

export interface PersonEntry {
  key: string;
  name: string;
  href?: string;
  external: boolean;
  avatar?: AvatarImage;
  monogram: string;
  roles: Role[];
  credit?: Contributor;
}

export interface PeopleData {
  people: PersonEntry[];
  organizations: PersonEntry[];
}

export const peopleHref = (view: PeopleView, locale: string): string =>
  localizePath(servedForm(peopleViewRoute(view)), locale);

function organizationAccounts(): Map<string, string | undefined> {
  const file = resolve(contentRoot(), "data/accounts/organizations.yaml");
  if (!existsSync(file)) return new Map();
  const data = (parse(readFileSync(file, "utf8")) ?? {}) as Record<string, string | null>;
  return new Map(
    Object.entries(data).map(([login, page]) => [login.toLowerCase(), page ?? undefined]),
  );
}

const pages = (c: Contributor | undefined): number => (c ? c.authored + c.credited : 0);

const byWork =
  (locale: string) =>
  (a: PersonEntry, b: PersonEntry): number =>
    pages(b.credit) - pages(a.credit) ||
    (b.credit?.edits ?? 0) - (a.credit?.edits ?? 0) ||
    collate(locale)(a.name, b.name) ||
    a.key.localeCompare(b.key);

const cache = new WeakMap<object, Map<string, Promise<PeopleData>>>();

export async function peopleData(locale: string): Promise<PeopleData> {
  const graph = await getGraph();
  // The dev server keeps modules across content edits, so it reads afresh.
  if (import.meta.env?.DEV) return readPeople(locale);
  let byLocale = cache.get(graph);
  if (!byLocale) {
    byLocale = new Map();
    cache.set(graph, byLocale);
  }
  let data = byLocale.get(locale);
  if (!data) {
    data = readPeople(locale);
    byLocale.set(locale, data);
  }
  return data;
}

async function readPeople(locale: string): Promise<PeopleData> {
  const graph = await getGraph();
  const credited = new Map((await contributors(locale)).map((c) => [c.key, c]));
  const people: PersonEntry[] = [];
  const seen = new Set<string>();

  for (const entry of await getCollection("person")) {
    if (entry.id.includes("/")) continue;
    const node = graph.node(entry.id);
    if (!node || !listed(node)) continue;
    const data = entry.data as { roles?: Role[] };
    const name = titleIn(node, locale);
    seen.add(entry.id);
    people.push({
      key: entry.id,
      name,
      href: graph.url(node, locale),
      external: false,
      avatar: await savedAvatar({ person: entry.id }, avatarPx),
      monogram: monogramOf(name),
      roles: [...(data.roles ?? [])].sort((a, b) => Number(isCurrent(b)) - Number(isCurrent(a))),
      credit: credited.get(entry.id),
    });
  }

  const accounts = organizationAccounts();
  const organizations: PersonEntry[] = [];
  for (const c of credited.values()) {
    if (seen.has(c.key)) continue;
    const base = {
      key: c.key,
      name: c.name,
      href: c.url,
      external: Boolean(c.url && !c.url.startsWith("/")),
      monogram: monogramOf(c.name),
      roles: [],
      credit: c,
    };
    if (c.kind && c.kind !== "person") {
      organizations.push(base);
      continue;
    }
    if (c.kind === "person") continue;
    const login = c.key.startsWith("github:") ? c.key.slice("github:".length) : undefined;
    if (login && accounts.has(login.toLowerCase())) {
      const page = accounts.get(login.toLowerCase());
      const node = page ? graph.node(page) : undefined;
      const name = node ? titleIn(node, locale) : c.name;
      organizations.push({
        ...base,
        name,
        monogram: monogramOf(name),
        ...(node ? { href: graph.url(node, locale), external: false } : {}),
        avatar: await savedAvatar({ github: login }, avatarPx),
      });
      continue;
    }
    people.push({
      ...base,
      avatar: login ? await savedAvatar({ github: login }, avatarPx) : undefined,
    });
  }

  const byName = collate(locale);
  people.sort((a, b) => byName(a.name, b.name) || a.key.localeCompare(b.key));
  organizations.sort(byWork(locale));
  return { people, organizations };
}

export const creditedPeople = (data: PeopleData, locale: string): PersonEntry[] =>
  data.people.filter((p) => p.credit).sort(byWork(locale));

export const authors = (data: PeopleData, locale: string): PersonEntry[] =>
  data.people
    .filter((p) => (p.credit?.authored ?? 0) > 0)
    .sort(
      (a, b) =>
        (b.credit?.authored ?? 0) - (a.credit?.authored ?? 0) ||
        collate(locale)(a.name, b.name) ||
        a.key.localeCompare(b.key),
    );

export const roleHolders = (data: PeopleData): PersonEntry[] =>
  data.people.filter((p) => p.roles.length > 0);

/** The number the People page shows, for the lists that link to it. */
export async function listedPeople(locale: string): Promise<[href: string, count: number]> {
  return [peopleHref("all", locale), peopleCounts(await peopleData(locale)).all];
}

export function peopleCounts(data: PeopleData): Record<PeopleView, number> {
  return {
    all: data.people.length,
    roles: roleHolders(data).length,
    contributors: data.people.filter((p) => p.credit).length,
    authors: data.people.filter((p) => (p.credit?.authored ?? 0) > 0).length,
    organizations: data.organizations.length,
  };
}
