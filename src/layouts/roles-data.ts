import { getCollection } from "astro:content";
import { getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { collate } from "../i18n/locales";
import { isCurrent, type Role, type RoleKind, roleKinds, scopeUrl } from "../schemas/roles";

export interface RoleHolder {
  id: string;
  title: string;
  href?: string;
}

export interface RoleRow extends Role {
  holder: RoleHolder;
}

export interface RoleScopeGroup {
  scope: string;
  page?: { title: string; href: string };
  url?: string;
  rows: RoleRow[];
}

export interface RoleKindGroup {
  kind: RoleKind;
  scopes: RoleScopeGroup[];
}

export function groupRoles(
  rows: readonly RoleRow[],
  options: {
    locale?: string;
    page?: (id: string) => { title: string; href: string } | undefined;
  } = {},
): RoleKindGroup[] {
  const byTitle = collate(options.locale ?? "en");
  const order = (a: RoleRow, b: RoleRow): number => {
    const current = Number(isCurrent(b)) - Number(isCurrent(a));
    if (current !== 0) return current;
    if (!isCurrent(a) && a.until !== b.until) return (b.until ?? "").localeCompare(a.until ?? "");
    return byTitle(a.holder.title, b.holder.title) || a.holder.id.localeCompare(b.holder.id);
  };
  const out: RoleKindGroup[] = [];
  for (const kind of roleKinds) {
    const scopes = new Map<string, RoleRow[]>();
    for (const row of rows) {
      if (row.kind !== kind) continue;
      const list = scopes.get(row.scope) ?? [];
      list.push(row);
      scopes.set(row.scope, list);
    }
    if (scopes.size === 0) continue;
    out.push({
      kind,
      scopes: [...scopes]
        .sort(([a], [b]) => a.localeCompare(b, "en", { sensitivity: "base" }))
        .map(([scope, list]) => {
          const entity = list.find((r) => r.entity)?.entity;
          return {
            scope,
            page: entity ? options.page?.(entity) : undefined,
            url: scopeUrl({ kind, scope }),
            rows: [...list].sort(order),
          };
        }),
    });
  }
  return out;
}

export async function roleRows(locale: string): Promise<RoleRow[]> {
  const graph = await getGraph();
  const rows: RoleRow[] = [];
  for (const entry of await getCollection("person")) {
    if (entry.id.includes("/")) continue;
    const data = entry.data as { title: string; roles?: Role[] };
    const node = graph.node(entry.id);
    const holder: RoleHolder = {
      id: entry.id,
      title: node ? titleIn(node, locale) : data.title,
      href: node ? graph.url(node, locale) : undefined,
    };
    for (const role of data.roles ?? []) rows.push({ ...role, holder });
  }
  return rows;
}

export async function entityPages(
  locale: string,
): Promise<(id: string) => { title: string; href: string } | undefined> {
  const graph = await getGraph();
  return (id) => {
    const node = graph.node(id);
    return node ? { title: titleIn(node, locale), href: graph.url(node, locale) } : undefined;
  };
}
