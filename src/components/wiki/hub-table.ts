import { capitalise, relationLabel, ui, valueLabel } from "../../i18n/ui";
import { uiNews } from "../../i18n/ui-news";
import { uiWiki } from "../../i18n/ui-wiki";
import type { EcipFacts } from "../../layouts/hub-data";
import { pqaiClients } from "../../pqai/clients";
import { ecipStatuses, ecipTypes } from "../../schemas/ecip";
import type { HubTableColumn } from "../../schemas/hub";
import { gpuVendors } from "../../schemas/project";
import { rpcArchive } from "../data/rpc-providers";
import type { Hooks } from "../ui/primitives";
import type { Cell, Column, TableFilter } from "../ui/table";
import type { LinkItem } from "./items";
import type { ProjectCardProps } from "./project-card";

type Gpu = (typeof gpuVendors)[number];

function parse(column: HubTableColumn): { platform: string; gpu?: Gpu } {
  const gpu = gpuVendors.find((g) => column.endsWith(`-${g}`));
  return gpu ? { platform: column.slice(0, -gpu.length - 1), gpu } : { platform: column };
}

export function columnValue(card: ProjectCardProps, column: HubTableColumn): boolean | undefined {
  const { platform, gpu } = parse(column);
  if (card.platforms.length === 0) return undefined;
  const onPlatform = card.platforms.includes(platform);
  if (!gpu) return onPlatform;
  const gpus = card.blocks?.["mining-software"]?.gpus;
  if (!Array.isArray(gpus)) return undefined;
  return onPlatform && gpus.includes(gpu);
}

export interface HubTable {
  columns: Column[];
  rows: Record<string, Cell>[];
  popular: number[];
  clients?: true;
  filters?: TableFilter[];
  rowHooks?: Hooks[];
}

function cardIcon(card: ProjectCardProps | undefined, logo = true) {
  if (!card) return {};
  return {
    icon:
      card.icon && logo
        ? { image: card.icon, background: card.iconBackground ?? ("auto" as const) }
        : { monogram: card.monogram.slice(0, 1) },
  };
}

export function hubTable(
  items: readonly LinkItem[],
  cards: Record<string, ProjectCardProps>,
  columns: readonly HubTableColumn[],
  locale: string,
): HubTable {
  const t = ui(locale);
  const w = uiWiki(locale).columns;
  const label = (column: HubTableColumn): string => {
    const { platform, gpu } = parse(column);
    const name = capitalise(valueLabel(t, "platform", platform));
    return gpu ? `${name} ${w[gpu]}` : name;
  };
  const linkLabels = [
    ["docs", w.guide],
    ["repo", w.releases],
    ["homepage", w.website],
  ] as const;
  const link = (card: ProjectCardProps | undefined): Cell => {
    for (const [kind, text] of linkLabels) {
      const url = card?.links.find((l) => l.kind === kind)?.url;
      if (url) return { text, href: url, external: true };
    }
    return "";
  };
  return {
    columns: [
      { key: "name", label: w.name },
      ...columns.map((c) => ({ key: c, label: label(c), center: true })),
      { key: "links", label: w.links },
    ],
    popular: items.flatMap((it, i) => (it.popular ? [i] : [])),
    rows: items.map((item) => {
      const card = cards[item.key];
      const row: Record<string, Cell> = {
        name: {
          text: item.title,
          href: item.url,
          ...(item.popular ? { badge: item.popular } : {}),
          ...cardIcon(card),
        },
        links: link(card),
      };
      for (const column of columns) {
        const value = card ? columnValue(card, column) : undefined;
        row[column] = {
          text: value === undefined ? w.unknown : value ? t.infobox.yes : t.infobox.no,
          check: value === true,
        };
      }
      return row;
    }),
  };
}

export function ecipTable(
  items: readonly LinkItem[],
  ecips: Record<string, EcipFacts>,
  locale: string,
): HubTable | undefined {
  if (items.length < 2 || !items.every((it) => ecips[it.key])) return undefined;
  const t = ui(locale);
  const facts = (it: LinkItem) => ecips[it.key] as EcipFacts;
  const sorted = [...items].sort((a, b) => facts(a).number - facts(b).number);
  const filter = (
    key: "status" | "type",
    field: "ecipStatus" | "ecipType",
    all: readonly string[],
  ): TableFilter => ({
    key,
    label: t.infobox[field],
    total: items.length,
    values: all.flatMap((value) => {
      const count = items.filter((it) => facts(it)[field] === value).length;
      return count ? [{ value, label: capitalise(valueLabel(t, field, value)), count }] : [];
    }),
  });
  return {
    popular: [],
    filters: [filter("status", "ecipStatus", ecipStatuses), filter("type", "ecipType", ecipTypes)],
    rowHooks: sorted.map((it) => ({
      "data-status": facts(it).ecipStatus,
      "data-type": facts(it).ecipType,
    })),
    columns: [
      { key: "number", label: t.types.ecip[0], nowrap: true },
      { key: "name", label: uiWiki(locale).columns.name, class: "min-w-56" },
      { key: "status", label: t.infobox.ecipStatus, nowrap: true },
      { key: "type", label: t.infobox.ecipType, nowrap: true },
      { key: "created", label: t.infobox.created, nowrap: true },
    ],
    rows: sorted.map((it) => {
      const { number, ecipStatus, ecipType, created } = facts(it);
      return {
        number: { text: String(number), mono: true },
        name: { text: it.title, href: it.url },
        status: capitalise(valueLabel(t, "ecipStatus", ecipStatus)),
        type: ecipType ? capitalise(valueLabel(t, "ecipType", ecipType)) : "",
        created: created ? { text: created, mono: true } : "",
      };
    }),
  };
}

export function categoryTable(
  items: readonly LinkItem[],
  cards: Record<string, ProjectCardProps>,
  locale: string,
): HubTable | undefined {
  if (items.length < 2) return undefined;
  const t = ui(locale);
  const w = uiWiki(locale).columns;
  const rowCards = items.map((it) => cards[it.key]);
  const popular = items.flatMap((it, i) => (it.popular ? [i] : []));
  const name = (i: number) => ({
    text: items[i]?.title ?? "",
    href: items[i]?.url,
    ...(items[i]?.popular ? { badge: items[i]?.popular } : {}),
  });
  for (const category of ["pool", "rpc", "client"] as const) {
    if (!rowCards.every((c) => c?.blocks?.[category])) continue;
    if (category === "client") {
      const letters = new Set(pqaiClients.filter((c) => c.logo === false).map((c) => c.id));
      const docs = new Map(pqaiClients.map((c) => [c.id, c.docs]));
      return {
        popular,
        clients: true,
        columns: [
          { key: "name", label: w.name },
          { key: "maintainer", label: relationLabel(t, "Maintained by") },
          { key: "release", label: t.infobox.latestRelease, nowrap: true },
          { key: "date", label: uiNews(locale).post.published, nowrap: true },
          { key: "language", label: t.infobox.blocksFields.language, nowrap: true },
          { key: "links", label: w.links },
        ],
        rows: rowCards.map((c, i) => {
          const id = items[i]?.key ?? "";
          const release = c?.release;
          const language = c?.blocks?.client?.language;
          const maintainers = c?.maintainers ?? [];
          const links = [
            {
              text: valueLabel(t, "linkKind", "github"),
              href: c?.links.find((l) => l.kind === "repo")?.url,
            },
            { text: capitalise(valueLabel(t, "linkKind", "docs")), href: docs.get(id) },
          ];
          return {
            name: { ...name(i), ...cardIcon(c, !letters.has(id)) },
            maintainer: {
              text: maintainers.map((m) => m.title).join(", "),
              ...(maintainers.length === 1 ? { href: maintainers[0]?.url } : {}),
            },
            release: release
              ? {
                  text: release.tag,
                  href: release.url,
                  external: true,
                  hooks: { "data-release-tag": id },
                }
              : "",
            date: release?.date
              ? { text: release.date, mono: true, hooks: { "data-release-date": id } }
              : "",
            language: typeof language === "string" ? language : "",
            links: {
              text: "",
              links: links.flatMap(({ text, href }) =>
                href ? [{ text, href, label: `${text}, ${items[i]?.title ?? ""}` }] : [],
              ),
            },
          };
        }),
      };
    }
    if (category === "pool") {
      return {
        popular,
        columns: [
          { key: "name", label: w.pool },
          { key: "fee", label: w.fee, numeric: true },
          { key: "payout", label: w.payout },
          { key: "min", label: w.minPayout, numeric: true },
          { key: "regions", label: w.regions },
        ],
        rows: rowCards.map((c, i) => {
          const b = c?.blocks?.pool ?? {};
          return {
            name: name(i),
            fee: typeof b.fee === "number" ? `${b.fee}%` : "",
            payout: Array.isArray(b.payoutScheme) ? b.payoutScheme.join(", ") : "",
            min: typeof b.minPayout === "number" ? `${b.minPayout} ETC` : "",
            regions: Array.isArray(b.regions)
              ? b.regions.map((r) => String(r).toUpperCase()).join(", ")
              : "",
          };
        }),
      };
    }
    const yesNo = (v: boolean | undefined) =>
      v === undefined ? "" : v ? t.infobox.yes : t.infobox.no;
    return {
      popular,
      columns: [
        { key: "name", label: w.endpoint },
        { key: "url", label: w.url },
        { key: "archive", label: w.archive },
      ],
      rows: rowCards.map((c, i) => {
        const b = c?.blocks?.rpc ?? {};
        const endpoints = Array.isArray(b.endpoints) ? (b.endpoints as { url: string }[]) : [];
        return {
          name: name(i),
          url: endpoints[0]
            ? { text: endpoints[0].url, href: endpoints[0].url, mono: true, external: true }
            : "",
          archive: yesNo(rpcArchive(b)),
        };
      }),
    };
  }
  return undefined;
}
