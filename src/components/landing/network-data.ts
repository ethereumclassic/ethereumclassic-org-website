import { knownClients } from "../../live/clients";
import type { LiveDoc, LiveFigure } from "../../live/types";
import { clientLabels } from "../data/live-format";
import { countryPlaces } from "./world-map";

export const continentKeys = [
  "europe",
  "asia",
  "northAmerica",
  "southAmerica",
  "africa",
  "oceania",
] as const;

export type ContinentKey = (typeof continentKeys)[number];

export interface CountryCount {
  code: string;
  count: number;
  at?: [number, number];
  continent?: ContinentKey;
}

export interface ClientCount {
  client: string;
  name: string;
  count: number;
  share: number;
}

export interface ReleaseCount {
  version: string;
  count: number;
  share: number;
}

export interface NetworkView {
  total: number;
  located: number;
  countries: CountryCount[];
  continents: { key: ContinentKey; count: number }[];
  clients: ClientCount[];
  releases: ReleaseCount[];
  releasesOf: string;
  figure: LiveFigure;
}

const byCount = <T extends { count: number }>(a: T, b: T) => b.count - a.count;

export function networkView(
  doc: LiveDoc,
  { releasesOf = "core-geth", topReleases = 5 }: { releasesOf?: string; topReleases?: number } = {},
): NetworkView | undefined {
  const nodes = doc.figures.nodes;
  if (!nodes || nodes.value <= 0) return;
  const total = nodes.value;

  const countries: CountryCount[] = Object.entries(doc.figures.nodeCountries?.breakdown ?? {})
    .filter(([, count]) => count > 0)
    .map(([code, count]): CountryCount => {
      const place = countryPlaces[code];
      return place
        ? { code, count, at: [place[0], place[1]], continent: place[2] as ContinentKey }
        : { code, count };
    })
    .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));
  const located = countries.reduce((sum, c) => sum + c.count, 0);
  const continents = continentKeys
    .map((key) => ({
      key,
      count: countries.filter((c) => c.continent === key).reduce((sum, c) => sum + c.count, 0),
    }))
    .filter((c) => c.count > 0)
    .sort(byCount);

  const breakdown = nodes.breakdown ?? {};
  const clients: ClientCount[] = knownClients
    .map((client) => ({
      client,
      name: clientLabels[client] ?? client,
      count: breakdown[client] ?? 0,
      share: (breakdown[client] ?? 0) / total,
    }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);
  const unknown = total - clients.reduce((sum, c) => sum + c.count, 0);
  if (unknown > 0)
    clients.push({ client: "other", name: "other", count: unknown, share: unknown / total });

  const prefix = `${releasesOf}/`;
  const all = Object.entries(doc.figures.nodeVersions?.breakdown ?? {})
    .filter(([key, count]) => key.startsWith(prefix) && count > 0)
    .map(([key, count]) => ({ version: key.slice(prefix.length), count }));
  const ofClient = all.reduce((sum, r) => sum + r.count, 0);
  const tagged = all
    .filter((r) => r.version !== "other")
    .sort((a, b) => b.count - a.count || b.version.localeCompare(a.version));
  const named = all.find((r) => r.version === "other")?.count ?? 0;
  const rest = tagged.slice(topReleases).reduce((sum, r) => sum + r.count, 0);
  const releases: ReleaseCount[] = [
    ...tagged.slice(0, topReleases),
    ...(rest > 0 ? [{ version: "rest", count: rest }] : []),
    ...(named > 0 ? [{ version: "other", count: named }] : []),
  ].map((r) => ({ ...r, share: ofClient > 0 ? r.count / ofClient : 0 }));

  return {
    total,
    located,
    countries,
    continents,
    clients,
    releases,
    releasesOf,
    figure: nodes,
  };
}

export const bubbleRadius = (count: number, largest: number, max = 4.2, min = 0.75) =>
  Math.max(min, max * Math.sqrt(count / Math.max(largest, 1)));
