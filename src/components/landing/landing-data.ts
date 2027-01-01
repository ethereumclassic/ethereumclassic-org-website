import type { LandingUi } from "../../i18n/landing";
import { localizePath } from "../../i18n/paths";
import { type FigureSparks, figureSparks, historyHref, SPARK_DAYS } from "../../live/history-view";
import type { FigureKey } from "../../live/types";
import {
  type DoorConfig,
  type DoorIcon,
  decade,
  doors,
  numbers,
  principles,
} from "./landing.config";

export interface Door {
  key: string;
  title: string;
  text: string;
  href: string;
  icon: DoorIcon;
}

export interface Principle {
  key: string;
  title: string;
  before: string;
  claim: string;
  after: string;
  href: string;
}

export interface NumbersData {
  live: FigureKey[];
  history: Partial<Record<FigureKey, string>>;
  sparks: FigureSparks & { days: number };
  genesis?: string;
}

export function splitClaim(text: string): { before: string; claim: string; after: string } {
  const hit = text.match(/^([\s\S]*?)\[\[(.+?)\]\]([\s\S]*)$/);
  if (!hit) throw new Error(`landing copy has no [[claim]]: ${text}`);
  return { before: hit[1] ?? "", claim: hit[2] ?? "", after: hit[3] ?? "" };
}

export const lenient = () => Boolean(process.env.NEOCLASSIC_CONTENT);

export async function graphLinks() {
  const { getGraph } = await import("../../graph/index");
  const { titleIn } = await import("../../graph/index-scan");
  const graph = await getGraph();
  return (id: string, locale: string) => {
    const node = graph.node(id);
    if (!node) {
      if (lenient()) return undefined;
      throw new Error(`landing.config.ts names ${id}, no such entity`);
    }
    return { node, title: titleIn(node, locale), href: graph.url(node, locale) };
  };
}

export async function doorsData(
  locale: string,
  t: LandingUi,
  list: readonly DoorConfig[] = doors,
): Promise<Door[]> {
  const link = await graphLinks();
  return list.flatMap((door) => {
    const target = link(door.target, locale);
    if (!target) return [];
    const { title, text } = t.doors[door.key];
    return [{ key: door.key, title, text, href: target.href, icon: door.icon }];
  });
}

export async function principlesData(locale: string, t: LandingUi): Promise<Principle[]> {
  const link = await graphLinks();
  return principles.flatMap((p) => {
    const target = link(p.claim, locale);
    if (!target) return [];
    const { title, text } = t.principles[p.key];
    const href = p.anchor ? `${target.href}#${p.anchor}` : target.href;
    const parts = splitClaim(text);
    return [{ key: p.key, title, ...parts, href }];
  });
}

export async function decadeHistory(locale: string): Promise<string | undefined> {
  const link = await graphLinks();
  return link(decade.history, locale)?.href;
}

export async function circuitMore(locale: string): Promise<string | undefined> {
  const link = await graphLinks();
  return link("why-classic", locale)?.href;
}

export async function numbersData(locale: string): Promise<NumbersData> {
  const link = await graphLinks();
  return {
    live: numbers.live,
    history: Object.fromEntries(
      numbers.live.map((key) => [key, localizePath(historyHref(key), locale)]),
    ),
    sparks: { ...(await figureSparks(numbers.live)), days: SPARK_DAYS },
    genesis: link(numbers.genesis, locale)?.node.date,
  };
}
