import { fill, formatCount } from "../../i18n/format";
import type { PagesUi } from "../../i18n/ui-pages";
import { genesisSource, SUPPLY_ANCHOR_BLOCK, supplySource } from "../../live/derive";
import type { LiveFigure, LiveSource } from "../../live/types";
import type { AttributionSource } from "../ui/Attribution";
import { providerFor, type RpcProviderRef } from "./rpc-providers";

export interface SourcePage {
  title: string;
  href: string;
}

export interface SourcePages {
  providers: RpcProviderRef[];
  byId: Record<string, SourcePage>;
  names?: Record<string, string>;
}

export const wordedSources: Record<keyof PagesUi["stats"]["sourceNames"], string> = {
  headers: "Every block header and its uncles, read from public ETC nodes",
  archive: "Block archive",
  blockscoutCharts: "Blockscout charts",
  schedule: "ECIP-1017 reward schedule",
  blockList: "Block list from Blockscout and public nodes",
  firstBlock: genesisSource.name,
  supply: supplySource.name,
};

export function sourceNames(
  strings: PagesUi["stats"]["sourceNames"],
  locale: string,
): Record<string, string> {
  const block = formatCount(SUPPLY_ANCHOR_BLOCK, locale);
  return Object.fromEntries(
    Object.entries(wordedSources).map(([key, name]) => [
      name,
      fill(strings[key as keyof typeof strings], { block }),
    ]),
  );
}

export const sourceEntities: Record<string, string> = {
  blockscout: "blockscout",
  etcnodes: "etcnodes",
  "ecip-1017": "ecip-1017",
};

const isProvider = (source: LiveSource) => source.id.startsWith("rpc:");

export const isAgreed = (figure: LiveFigure) =>
  figure.source.id === "rpc" && (figure.sources?.length ?? 0) > 1;

function listed(source: LiveSource, pages: SourcePages): AttributionSource {
  if (isProvider(source)) {
    const provider = providerFor(source.url, pages.providers);
    return provider
      ? { name: provider.title, href: provider.url, detail: source.name }
      : { name: source.name, href: source.url, external: true };
  }
  const page = pages.byId[source.id];
  const name = pages.names?.[source.name] ?? source.name;
  if (!page) return { name, href: source.url, external: true };
  return source.name === page.title
    ? { name: page.title, href: page.href }
    : { name: page.title, href: page.href, detail: name };
}

const host = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

export function chartSources(
  backfilled: readonly { name: string; url: string }[] = [],
  figure?: LiveFigure,
  names: Record<string, string> = {},
): AttributionSource[] {
  const source = figure?.source;
  const all = [
    ...backfilled,
    ...(source?.url ? [{ name: source.name.split(",")[0] ?? source.name, url: source.url }] : []),
  ];
  const seen = new Set<string>();
  return all.flatMap(({ name, url }) => {
    const key = host(url);
    if (seen.has(key) || seen.has(name)) return [];
    seen.add(key);
    seen.add(name);
    return [{ name: names[name] ?? name, href: url, external: true }];
  });
}

export function figureSources(figure: LiveFigure, pages: SourcePages): AttributionSource[] {
  return (figure.sources?.length ? figure.sources : [figure.source]).map((s) => listed(s, pages));
}
