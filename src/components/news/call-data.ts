import { graphLinks, lenient } from "../landing/landing-data";

export const calls = { series: "community-calls", hub: "events" };

export interface CallCard {
  when: "next" | "latest";
  title: string;
  href: string;
  date: string;
  time?: string;
  summary?: string;
  join?: string;
  all?: string;
}

export interface CallSource {
  title: string;
  href: string;
  date: string;
  time?: string;
  summary?: string;
  join?: string;
  video?: { provider: string; id: string; offset?: number };
}

export function pickCall(
  list: CallSource[],
  now: string,
): CallSource & { when: "next" | "latest" } {
  const sorted = [...list].sort((a, b) =>
    `${a.date} ${a.time ?? ""}`.localeCompare(`${b.date} ${b.time ?? ""}`),
  );
  const at = (c: CallSource) => (now.length > 10 ? `${c.date} ${c.time ?? "23:59"}` : c.date);
  const next = sorted.find((c) => !c.video && at(c) >= now);
  if (next) return { ...next, when: "next" };
  const latest = sorted.at(-1);
  if (!latest) throw new Error("no community calls in the graph");
  return { ...latest, when: "latest" };
}

export async function callData(locale: string, now: string): Promise<CallCard | undefined> {
  const link = await graphLinks();
  const { byType } = await import("../../graph/query");
  const items = (await byType("event", { locale })).filter(
    (item) => (item.entry.data as { series?: string }).series === calls.series,
  );
  const list: CallSource[] = items.map((item) => {
    const d = item.entry.data as {
      date: string;
      time?: string;
      summary?: string;
      join?: string;
      video?: CallSource["video"];
    };
    return {
      title: item.title,
      href: item.url,
      date: d.date,
      time: d.time,
      summary: d.summary,
      join: d.join,
      video: d.video,
    };
  });
  if (!list.length && lenient()) return undefined;
  const call = pickCall(list, now);
  return {
    when: call.when,
    title: call.title,
    href: call.href,
    date: call.date,
    time: call.time,
    summary: call.summary,
    join: call.when === "next" ? call.join : undefined,
    all: link(calls.hub, locale)?.href,
  };
}
