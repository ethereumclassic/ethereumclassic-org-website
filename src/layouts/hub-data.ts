import { type GridOverride, gridOverride } from "../components/wiki/hub-layout";
import { type LinkItem, linkItems } from "../components/wiki/items";
import { type ProjectCardProps, projectCards } from "../components/wiki/project-card";
import { contentRoot } from "../content-root";
import { getGraph } from "../graph/index";
import { getIndex } from "../graph/index-scan";
import { related, resolveHub } from "../graph/query";
import { retired as retiredNode } from "../graph/select";
import { fill } from "../i18n/format";
import { defaultLocale } from "../i18n/locales";
import { ui } from "../i18n/ui";
import { directiveNodes, findDirectives } from "../markdown/directive-inputs";
import { englishSectionIds, sectionIds } from "../markdown/heading-ids";
import { isEntityType } from "../schemas/entity-types";
import type { HubTableColumn, SectionDisplay } from "../schemas/hub";
import type { Query } from "../schemas/query";

export interface HubSectionProps {
  title: string;
  id: string;
  description?: string;
  items: LinkItem[];
  records: boolean;
  /** The tag a section lists, where its query is by tag. */
  tag?: string;
  table?: HubTableColumn[];
  display?: SectionDisplay;
  grid?: GridOverride;
}

export interface HubProps {
  featured: LinkItem[];
  cards: Record<string, ProjectCardProps>;
  sections: HubSectionProps[];
  ecips: Record<string, EcipFacts>;
  retired?: { url: string; label: string; text: string; count: number };
}

export interface EcipFacts {
  number: number;
  ecipStatus: string;
  ecipType?: string;
  created?: string;
}

export interface HubData {
  id?: string;
  featured: readonly string[];
  sections: readonly {
    title: string;
    description?: string;
    query: Query;
    except?: readonly string[];
    table?: readonly HubTableColumn[];
    display?: SectionDisplay;
    columns?: number;
    wideFrom?: number;
    wide?: boolean;
  }[];
}

export async function hubProps(data: HubData, body: string, locale: string): Promise<HubProps> {
  const hub = await resolveHub({ data }, { locale });
  const featured = linkItems(hub.featured);
  const graph = await getGraph();
  const drawn = new Set(
    findDirectives(body).flatMap((d) => directiveNodes(d, graph, locale).nodes.map((n) => n.key)),
  );
  const sections = hub.sections
    .map((s, i) => {
      const { display, table, except = [], ...over } = data.sections[i] ?? {};
      const tag = over.query?.tag;
      const items = s.items.filter(
        ({ node }) => !drawn.has(node.key) && !except.includes(node.key),
      );
      const grid = gridOverride(over);
      return {
        ...s,
        index: i,
        items,
        links: linkItems(items),
        ...(tag ? { tag } : {}),
        ...(display ? { display } : {}),
        ...(table ? { table: [...table] } : {}),
        ...(grid ? { grid } : {}),
      };
    })
    .filter((s, i) => s.items.length > 0 || (hub.sections[i]?.items.length ?? 0) === 0);
  const cards: Record<string, ProjectCardProps> = {
    ...projectCards(hub.featured, featured),
    ...Object.assign({}, ...sections.map((s) => projectCards(s.items, s.links))),
  };
  await Promise.all(
    Object.entries(cards)
      .filter(([, card]) => card.blocks?.client)
      .map(async ([key, card]) => {
        card.maintainers = linkItems(await related(key, "maintainedBy", { locale }));
      }),
  );
  const ecips = Object.fromEntries(
    sections
      .flatMap((s) => s.items)
      .filter(({ node }) => node.kind === "ecip")
      .map(({ node, entry }) => {
        const { number, ecipStatus, ecipType, created } = entry.data as unknown as EcipFacts;
        return [node.key, { number, ecipStatus, ecipType, created }];
      }),
  );
  const english =
    locale !== defaultLocale && data.id
      ? englishSectionIds(
          await getIndex(contentRoot()),
          data.id,
          sections.map((s) => s.index),
        )
      : undefined;
  const ids =
    english ??
    sectionIds(
      body,
      sections.map((s) => s.title),
    );
  return {
    featured,
    cards,
    ecips,
    sections: sections.map((s, i) => ({
      title: s.title,
      id: ids[i] ?? "",
      ...(s.description ? { description: s.description } : {}),
      items: s.links,
      records: s.items.some((item) => !isEntityType(item.node.kind)),
      ...(s.tag ? { tag: s.tag } : {}),
      ...(s.table ? { table: s.table } : {}),
      ...(s.display ? { display: s.display } : {}),
      ...(s.grid ? { grid: s.grid } : {}),
    })),
    ...(await retiredLink(data.sections, locale).then((r) => (r ? { retired: r } : {}))),
  };
}

export const retiredHubId = "retired";

async function retiredLink(
  sections: readonly { query: Query }[],
  locale: string,
): Promise<HubProps["retired"]> {
  if (sections.some((s) => s.query.lifecycle === "retired")) return undefined;
  const live = sections;
  const categories = new Set(live.filter((s) => s.query.category).map((s) => s.query.category));
  const types = new Set(
    live
      .filter((s) => !s.query.category && s.query.type && s.query.type !== "project")
      .map((s) => s.query.type as string),
  );
  if (!categories.size && !types.size) return undefined;
  const graph = await getGraph();
  const hub = graph.node(retiredHubId);
  if (!hub) return undefined;
  const count = [...graph.nodes.values()].filter(
    (n) =>
      retiredNode(n) &&
      (types.has(n.kind) ||
        (n.kind === "project" && n.categories.some((c) => categories.has(c as never)))),
  ).length;
  if (!count) return undefined;
  const t = ui(locale).retired;
  return {
    url: graph.url(hub, locale),
    label: t.link,
    text: count === 1 ? t.linkCountOne : fill(t.linkCount, { n: count }),
    count,
  };
}
