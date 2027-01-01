// The inline script in components/markdown/Timeline.tsx repeats matchesTimeline over the rendered
// filter attributes. Keep the two in step.

import type { GraphNode } from "./index";

export type TimelineEntry = Pick<GraphNode, "kind" | "subkind" | "date" | "chain">;

export function etcOnly(entry: {
  kind: string;
  subkind?: string;
  chain?: string;
  date?: string;
}): boolean {
  if (entry.subkind === "call" && !entry.chain) return true;
  return entry.chain === "etc" && (entry.kind !== "fork" || (entry.date ?? "9999") >= "2016-07-20");
}

export interface TimelineFilter {
  type?: string;
  kind?: string;
  etc?: "1";
}

export interface FacetValue {
  value: string;
  count: number;
}

export interface TimelineFacets {
  total: number;
  types: FacetValue[];
  kinds: (FacetValue & { type: string })[];
}

export const timelineParams = ["type", "kind", "etc"] as const;

function tally<T extends { value: string; count: number }>(list: T[], entry: Omit<T, "count">) {
  const found = list.find((f) => f.value === entry.value);
  if (found) found.count += 1;
  else list.push({ ...entry, count: 1 } as T);
}

export function timelineFacets(entries: readonly TimelineEntry[]): TimelineFacets {
  const facets: TimelineFacets = { total: entries.length, types: [], kinds: [] };
  for (const entry of entries) {
    tally(facets.types, { value: entry.kind });
    if (entry.subkind) tally(facets.kinds, { value: entry.subkind, type: entry.kind });
  }
  return facets;
}

export function matchesTimeline(entry: TimelineEntry, filter: TimelineFilter): boolean {
  return (
    (!filter.etc || etcOnly(entry)) &&
    (!filter.type || entry.kind === filter.type) &&
    (!filter.kind || entry.subkind === filter.kind)
  );
}

export function filterTimeline<T extends TimelineEntry>(
  entries: readonly T[],
  filter: TimelineFilter,
): T[] {
  return entries.filter((entry) => matchesTimeline(entry, filter));
}

export function parseTimelineFilter(search: string, facets: TimelineFacets): TimelineFilter {
  const params = new URLSearchParams(search);
  const pick = (name: string, values: readonly FacetValue[]) => {
    const value = params.get(name);
    return value && values.some((f) => f.value === value) ? value : undefined;
  };
  const kind = pick("kind", facets.kinds);
  const type = kind ? facets.kinds.find((k) => k.value === kind)?.type : pick("type", facets.types);
  return {
    ...(type ? { type } : {}),
    ...(kind ? { kind } : {}),
    ...(params.get("etc") === "1" ? { etc: "1" as const } : {}),
  };
}

export function timelineQuery(filter: TimelineFilter): string {
  const params = new URLSearchParams();
  for (const name of timelineParams) {
    const value = filter[name];
    if (value && !(name === "type" && filter.kind)) params.set(name, value);
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

export const timelineYearId = (year: string) => `year-${year}`;

export const plannedYear = "planned";

export function timelineYearsIn(html: string): string[] {
  return [...html.matchAll(/<li id="year-(\d{4}|planned)" data-timeline-year="\1"/g)].map(
    (m) => m[1] as string,
  );
}

export function timelineYears<T extends { date?: string }>(
  entries: readonly T[],
): { year: string; entries: T[] }[] {
  const years: { year: string; entries: T[] }[] = [];
  for (const entry of entries) {
    const year = (entry.date ?? "").slice(0, 4);
    const last = years.at(-1);
    if (last && last.year === year) last.entries.push(entry);
    else years.push({ year, entries: [entry] });
  }
  return years;
}
