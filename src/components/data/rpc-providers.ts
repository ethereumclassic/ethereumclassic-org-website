import { endpointKey } from "../../live/rpc-state";

export interface RpcProviderRef {
  title: string;
  url: string;
  endpoints: string[];
  hosts: string[];
  retired?: true;
}

const httpKey = (url: string) => endpointKey(url.replace(/^ws(s?):/i, "http$1:"));

const hostOf = (url: string): string | undefined => {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return undefined;
  }
};

const siteOf = (host: string) => host.split(".").slice(-2).join(".");

export function providerFor(
  url: string,
  providers: readonly RpcProviderRef[],
): RpcProviderRef | undefined {
  const key = httpKey(url);
  const host = hostOf(url);
  return (
    providers.find((p) => p.endpoints.includes(key)) ??
    (host ? providers.find((p) => p.hosts.includes(host)) : undefined) ??
    (host ? providers.find((p) => p.hosts.some((h) => siteOf(h) === siteOf(host))) : undefined)
  );
}

export const isListed = (
  check: { url: string; up: boolean },
  providers: readonly RpcProviderRef[],
): boolean =>
  check.up || !providers.some((p) => p.retired && p.endpoints.includes(httpKey(check.url)));

function hasLiveSection(data: Record<string, unknown>, category: string): boolean {
  return (
    Array.isArray(data.sections) &&
    data.sections.some((s) => {
      const query = (s as { query?: { category?: unknown; lifecycle?: unknown } } | null)?.query;
      return query?.category === category && query.lifecycle !== "retired";
    })
  );
}

export function rpcStatusPlace(
  kind: string,
  data: Record<string, unknown>,
): "hub" | "project" | undefined {
  if (kind === "hub") return hasLiveSection(data, "rpc") ? "hub" : undefined;
  if (kind === "project" && Array.isArray(data.categories) && data.categories.includes("rpc"))
    return "project";
  return undefined;
}

export function poolSharesPlace(kind: string, data: Record<string, unknown>): boolean {
  return kind === "hub" && hasLiveSection(data, "pool");
}

export const endpointHost = (url: string) => hostOf(url) ?? url;

interface ProjectLike {
  title: string;
  url: string;
  data: Record<string, unknown>;
}

const urls = (list: unknown, pick: (item: Record<string, unknown>) => boolean = () => true) =>
  Array.isArray(list)
    ? list.flatMap((item) =>
        typeof item === "object" && item !== null && typeof item.url === "string" && pick(item)
          ? [item.url as string]
          : [],
      )
    : [];

export function rpcProviderRefs(items: readonly ProjectLike[]): RpcProviderRef[] {
  return items.flatMap(({ title, url, data }) => {
    const categories = Array.isArray(data.categories) ? data.categories : [];
    if (!categories.includes("rpc")) return [];
    const rpc =
      typeof data.rpc === "object" && data.rpc !== null
        ? (data.rpc as { endpoints?: unknown })
        : {};
    const endpoints = urls(rpc.endpoints);
    const sites = urls(data.links, (l) => l.kind === "homepage" || l.kind === "app");
    const hosts = [...new Set([...endpoints, ...sites].flatMap((u) => hostOf(u) ?? []))];
    const retired = (data.lifecycle as { status?: unknown } | undefined)?.status === "retired";
    return [
      {
        title,
        url,
        endpoints: endpoints.map(httpKey),
        hosts,
        ...(retired ? { retired: true as const } : {}),
      },
    ];
  });
}

export function rpcArchive(block: Record<string, unknown>): boolean | undefined {
  const endpoints = Array.isArray(block.endpoints)
    ? (block.endpoints as { archive?: unknown }[])
    : [];
  if (endpoints.some((e) => e?.archive === true)) return true;
  if (typeof block.archive === "boolean") return block.archive;
  if (endpoints.some((e) => e?.archive === false)) return false;
  return undefined;
}
