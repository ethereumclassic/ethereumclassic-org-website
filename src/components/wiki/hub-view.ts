import { type Ui, ui } from "../../i18n/ui";
import type { HubProps, HubSectionProps } from "../../layouts/hub-data";
import { kindIcon } from "../../layouts/tree-icons";
import type { SubmitKind } from "../../links/repo";
import { hubLayouts, type SectionLayout } from "./hub-layout";
import { categoryTable, ecipTable, type HubTable } from "./hub-table";
import { itemKindLabel, type LinkItem } from "./items";

export interface HubSectionView {
  section: HubSectionProps;
  items: LinkItem[];
  table?: HubTable;
  layout?: SectionLayout;
  head: boolean;
  labels: (item: LinkItem) => string | undefined;
}

export interface HubView {
  sections: HubSectionView[];
  videoHub: boolean;
  featured: LinkItem[];
  submitKind?: SubmitKind;
}

const submitKinds: Record<string, SubmitKind> = { videos: "video", apps: "app" };

const postLabel = (t: Ui, item: LinkItem) =>
  item.kind === "post" ? itemKindLabel(t, item) : undefined;

const doorsUpTo = 12;

function doors(items: readonly LinkItem[]): boolean {
  const held = items.filter(
    (it) => it.icon !== undefined || it.kind === "hub" || it.kind === "faq",
  ).length;
  if (items.length === 0) return false;
  if (held === items.length) return true;
  return items.length <= doorsUpTo && held * 2 >= items.length && items.every((it) => !it.external);
}

function withIcons(items: readonly LinkItem[]): LinkItem[] {
  if (!items.some((it) => it.icon)) return [...items];
  return items.map((it) => {
    const icon = it.icon ?? kindIcon(it.kind);
    return icon ? { ...it, icon } : it;
  });
}

export function hubView(
  hub: HubProps,
  {
    id,
    title,
    headings,
    body = "",
    locale,
  }: { id: string; title: string; headings: readonly unknown[]; body?: string; locale: string },
): HubView {
  const t = ui(locale);
  const featured = new Set(hub.featured.map((f) => f.key));
  const order = (it: LinkItem, records: boolean): number => {
    if (hub.cards[it.key]?.lifecycle === "retired") return 2;
    return (featured.has(it.key) || it.popular) && !records ? 0 : 1;
  };
  const sorted = (section: HubSectionProps) =>
    section.items
      .map((it, i) => ({ it, i }))
      .sort((a, b) => order(a.it, section.records) - order(b.it, section.records) || a.i - b.i)
      .map(({ it }) => it);
  const members = hub.sections.map(sorted);
  const tables = members.map(
    (items) => categoryTable(items, hub.cards, locale) ?? ecipTable(items, hub.ecips, locale),
  );
  const layouts = hubLayouts(
    hub.sections.map((section, i) => ({
      count: section.items.length,
      cards: section.items.every((it) => hub.cards[it.key]),
      hubs: doors(section.items),
      links:
        section.items.length > 1 &&
        (section.items.every((it) => !it.summary && !it.date && !it.popular) ||
          section.items.filter((it) => it.external).length * 4 >= section.items.length * 3),
      ...(tables[i] || section.table
        ? { display: "rows" as const }
        : section.display
          ? { display: section.display }
          : {}),
      ...(section.grid ? { grid: section.grid } : {}),
    })),
  );
  const sameTitle = (a: string) => a.trim().toLowerCase() === title.trim().toLowerCase();
  const endsOnHeading = /(^|\n)#{1,6}[ \t][^\n]*\s*$/.test(body);
  const headless = (section: HubSectionProps) =>
    hub.sections.length === 1 &&
    (headings.length === 0 || endsOnHeading) &&
    sameTitle(section.title);
  const only = (kind: string) =>
    hub.sections.length > 0 && hub.sections.every((s) => s.items.every((i) => i.kind === kind));
  return {
    sections: hub.sections.map((section, i) => {
      const mixed = new Set(section.items.map((it) => it.kind)).size > 1;
      const table = tables[i];
      const layout = layouts[i];
      return {
        section,
        items: layout?.display === "tiles" ? withIcons(members[i] ?? []) : (members[i] ?? []),
        ...(table ? { table } : {}),
        ...(layout ? { layout } : {}),
        head: !headless(section),
        labels: (item: LinkItem) =>
          mixed ? itemKindLabel(t, item, { records: true }) : postLabel(t, item),
      };
    }),
    videoHub: only("video"),
    featured: hub.featured.some((f) => f.kind === "video") ? hub.featured : [],
    ...(submitKinds[id] ? { submitKind: submitKinds[id] } : {}),
  };
}
