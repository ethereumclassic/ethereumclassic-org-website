import type { QueryItem } from "../../graph/query";
import { ui } from "../../i18n/ui";
import type { IconBackground } from "../../schemas/fields";
import type { IconImage } from "../ui/primitives";
import { imageOf } from "./entity-image";
import type { LinkItem } from "./items";

export interface LinkData {
  kind: string;
  url: string;
  label?: string;
}

export const trustSignals = [
  "openSource",
  "audits",
  "verifiedContracts",
  "ipfsFrontend",
  "testSuite",
] as const;
export type TrustSignal = (typeof trustSignals)[number];

export function trustLabel(locale: string, signal: TrustSignal): string {
  const t = ui(locale).infobox;
  return {
    openSource: t.trustOpenSource,
    audits: t.trustAudits,
    verifiedContracts: t.trustContracts,
    ipfsFrontend: t.trustIpfs,
    testSuite: t.trustTests,
  }[signal];
}

export const checklist = [
  "verifiedContracts",
  "openSource",
  "audits",
  "testSuite",
  "ipfsFrontend",
] as const satisfies readonly TrustSignal[];

export function isApp(categories: readonly string[]): boolean {
  return categories.includes("dapp") || categories.includes("bridge");
}

export function mainLink(
  links: readonly LinkData[] | undefined,
  categories: readonly string[],
): LinkData | undefined {
  const all = links ?? [];
  const homepage = all.find((l) => l.kind === "homepage");
  return isApp(categories) ? (all.find((l) => l.kind === "app") ?? homepage) : homepage;
}

export interface ProjectCardProps {
  locale: string;
  item: LinkItem;
  icon?: IconImage;
  iconBackground?: IconBackground;
  monogram: string;
  categories: string[];
  platforms: string[];
  trust: TrustSignal[];
  links: LinkData[];
  lifecycle?: string;
  lifecycleSince?: string;
  reported?: boolean;
  color?: string;
  blocks?: Record<string, Record<string, unknown>>;
  release?: { tag: string; date?: string; url?: string };
  maintainers?: LinkItem[];
}

export function monogram(title: string): string {
  const words = title.split(/[\s\-_.]+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  const letters = words.slice(0, 2).map((w) => [...w].find((c) => /[\p{L}\p{N}]/u.test(c)) ?? "");
  return letters.join("").toUpperCase() || "?";
}

interface ProjectData {
  icon?: unknown;
  iconBackground?: IconBackground;
  categories?: string[];
  platforms?: string[];
  trust?: Partial<Record<TrustSignal, unknown>>;
  links?: LinkData[];
  lifecycle?: { status: string; since?: string };
  reports?: { outcome?: string }[];
  color?: string;
  pool?: Record<string, unknown>;
  rpc?: Record<string, unknown>;
  exchange?: Record<string, unknown>;
  "mining-software"?: Record<string, unknown>;
  client?: Record<string, unknown>;
  latestRelease?: ProjectCardProps["release"];
}

export function projectCardFrom(
  item: LinkItem,
  data: ProjectData,
  locale: string,
): ProjectCardProps {
  const icon = imageOf(data.icon);
  const trust = data.trust ?? {};
  const status = data.lifecycle?.status;
  return {
    locale,
    item,
    ...(icon ? { icon } : {}),
    ...(icon && data.iconBackground && data.iconBackground !== "auto"
      ? { iconBackground: data.iconBackground }
      : {}),
    monogram: monogram(item.title),
    categories: data.categories ?? [],
    platforms: data.platforms ?? [],
    trust: trustSignals.filter((s) => {
      const value = trust[s];
      return value !== undefined && !(Array.isArray(value) && value.length === 0);
    }),
    links: data.links ?? [],
    ...(status && status !== "active" ? { lifecycle: status } : {}),
    ...(status === "retired" && data.lifecycle?.since
      ? { lifecycleSince: String(data.lifecycle.since).slice(0, 10) }
      : {}),
    ...(data.color ? { color: data.color } : {}),
    ...(tableBlocks(data) ? { blocks: tableBlocks(data) } : {}),
    ...(data.latestRelease ? { release: data.latestRelease } : {}),
    ...((data.reports ?? []).some((r) => r.outcome !== "delisted" && r.outcome !== "cleared")
      ? { reported: true }
      : {}),
  };
}

export const tableCategories = ["pool", "rpc", "exchange", "mining-software", "client"] as const;

function tableBlocks(data: ProjectData): Record<string, Record<string, unknown>> | undefined {
  const out: Record<string, Record<string, unknown>> = {};
  for (const c of tableCategories) {
    const block = data[c];
    if (block && typeof block === "object" && Object.keys(block).length > 0) out[c] = block;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

export function projectCards(
  items: readonly QueryItem[],
  links: readonly LinkItem[],
): Record<string, ProjectCardProps> {
  const byKey = new Map(links.map((link) => [link.key, link]));
  const out: Record<string, ProjectCardProps> = {};
  for (const item of items) {
    const link = byKey.get(item.node.key);
    if (item.node.kind !== "project" || !link) continue;
    out[item.node.key] = projectCardFrom(link, item.entry.data as ProjectData, item.locale);
  }
  return out;
}
