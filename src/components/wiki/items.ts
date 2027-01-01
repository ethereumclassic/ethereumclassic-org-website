import type { ContentGraph, GraphNode } from "../../graph/index";
import { titleIn } from "../../graph/index-scan";
import type { QueryItem } from "../../graph/query";
import { listed } from "../../graph/select";
import { fill } from "../../i18n/format";
import { type Ui, ui } from "../../i18n/ui";
import { uiWiki } from "../../i18n/ui-wiki";
import { type TreeIconName, tileIcon } from "../../layouts/tree-icons";

export interface LinkItem {
  key: string;
  kind: string;
  subkind?: string;
  title: string;
  url: string;
  summary?: string;
  date?: string;
  stub: boolean;
  external: boolean;
  source?: string;
  lifecycle?: { status: string; label: string };
  popular?: string;
  icon?: TreeIconName;
}

export function linkItem(node: GraphNode, title: string, url: string, locale: string): LinkItem {
  const summary = node.summaries[locale] ?? node.summaries.en;
  const icon = tileIcon(node.key, node.kind);
  return {
    key: node.key,
    kind: node.kind,
    ...(node.subkind ? { subkind: node.subkind } : {}),
    title,
    url,
    ...(summary ? { summary } : {}),
    ...(node.date ? { date: node.date } : {}),
    stub: node.stub,
    external: node.externalUrl !== undefined,
    ...(node.source ? { source: node.source } : {}),
    ...(node.lifecycle ? { lifecycle: lifecycleBadge(node, locale) } : {}),
    ...(node.popular ? { popular: uiWiki(locale).popular } : {}),
    ...(icon ? { icon } : {}),
  };
}

export function itemKindLabel(
  t: Ui,
  item: { kind: string; subkind?: string },
  { records = false }: { records?: boolean } = {},
): string | undefined {
  const types = t.types as Record<string, [string, string]>;
  return (
    types[item.kind]?.[0] ??
    (item.kind === "post"
      ? t.kinds[item.subkind ?? "post"]
      : records
        ? (t.records as Record<string, string>)[item.kind]
        : undefined)
  );
}

export function nodeLink(graph: ContentGraph, node: GraphNode, locale: string): LinkItem {
  return linkItem(node, titleIn(node, locale), graph.url(node, locale), locale);
}

export function queryLink(item: QueryItem): LinkItem {
  return linkItem(item.node, item.title, item.url, item.locale);
}

function lifecycleBadge(node: GraphNode, locale: string): { status: string; label: string } {
  const t = ui(locale);
  return {
    status: "retired",
    label: node.lifecycleSince
      ? fill(t.retired.since, { date: node.lifecycleSince })
      : t.retired.link,
  };
}

export function linkItems(items: readonly QueryItem[]): LinkItem[] {
  return items.filter((item) => listed(item.node)).map(queryLink);
}

export interface RelationGroupProps {
  name: string;
  label: string;
  inverse: boolean;
  items: LinkItem[];
}

export interface CreditProps {
  name: string;
  url?: string;
  avatar?: { src: string; srcset?: string; width: number; height: number };
  role: string;
  from?: string;
  to?: string;
  edits?: number;
}

export interface SourceProps {
  url: string;
  title?: string;
  date?: string;
}
