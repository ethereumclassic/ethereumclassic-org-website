import { fillOrEmpty, formatDay, formatMonth, formatQuarter } from "../../../i18n/format";
import { intlLocale } from "../../../i18n/locales";
import { ERA_LENGTH, eraOf, eraReward } from "../../../live/derive";
import { lenient } from "../landing-data";
import { type CircuitConfig, circuitConfig as defaultConfig } from "./circuit.config";
import { captionHeights, type Tier } from "./circuit-text";
import { monthsOf } from "./circuit-time";

export interface Spec {
  label: string;
  href: string;
}

export interface SourceFork {
  id: string;
  chain: "etc" | "eth";
  title: string;
  url: string;
  date?: string;
  planned?: number;
  target?: string;
  block?: number;
  caption?: string;
  spec?: Spec;
  adopts: string[];
  symbol: boolean;
}

export interface SourceEvent {
  id: string;
  kind: string;
  chain?: "etc" | "eth";
  title: string;
  url: string;
  date: string;
  dateEnd?: string;
  block?: number;
  reorgDepth?: number;
  caption?: string;
  spec?: Spec;
}

export interface SourceMonth {
  month: string;
  hashrate: number;
  endBlock?: number;
  blockTime?: number;
}

export interface CircuitInput {
  forks: SourceFork[];
  events: SourceEvent[];
  months: SourceMonth[];
  head: { block: number; time: string };
  eraSpec?: Spec;
  locale: string;
  strings: CircuitStrings;
  planned: string;
  lenient?: boolean;
}

export interface CircuitStrings {
  heading: string;
  intro: string;
  hashrateUnit: string;
  hashrateAlt: string;
  hashratePeak: string;
  hashrateStart: string;
  block: (n: string) => string;
  range: (from: string, to: string) => string;
  secondWave: string;
  era: (n: number) => string;
  reward: (reward: string) => string;
  expected: (date: string) => string;
  head: string;
  headLine: string;
  now: string;
}

export type ItemKind = "fork" | "incident" | "milestone" | "era";

export interface CircuitItem {
  id: string;
  lane: "etc" | "eth";
  kind: ItemKind;
  title: string;
  url?: string;
  date: string;
  planned?: string;
  dateEnd?: string;
  block?: number;
  meta: string;
  text?: string;
  spec?: Spec;
  reorgDepth?: number;
  symbol?: string;
  patched?: boolean;
  off?: boolean;
  future?: boolean;
}

export interface CircuitData {
  items: CircuitItem[];
  patches: { from: string; to: string }[];
  months: { month: string; hashrate: number }[];
  scrub: { month: string; label: string }[];
  scrubStart: string;
  head: { block: number; date: string; seconds: string };
  split: string;
  merge: string;
  tunnel?: { from: string; to: string };
  hashrateMax: number;
  peak?: { month: string; hashrate: number; label: string; date: string };
  marks: { month: string; hashrate: number; label: string; date: string }[];
  hashrateAlt: string;
  heights: Record<Tier, Record<string, number>>;
  strings: {
    heading: string;
    intro: string;
    hashrateUnit: string;
    head: string;
    headLine: string;
    now: string;
  };
}

export { eraOf, eraReward };

export const eraStart = (era: number) => (era - 1) * ERA_LENGTH + 1;

export function monthHashrate(file: {
  summary?: { hashrate: number };
  days?: { hashrate?: number }[];
}): number | undefined {
  if (file.summary) return file.summary.hashrate;
  const rates = (file.days ?? [])
    .map((d) => d.hashrate)
    .filter((h): h is number => h !== undefined);
  return rates.length ? rates.reduce((a, b) => a + b, 0) / rates.length : undefined;
}

export function monthBlockTime(file: {
  summary?: { blockTime?: number };
  days?: { date: string; height?: number }[];
}): number | undefined {
  if (file.summary?.blockTime) return file.summary.blockTime;
  const days = (file.days ?? [])
    .filter((d): d is { date: string; height: number } => d.height !== undefined)
    .sort((a, b) => a.date.localeCompare(b.date));
  const first = days[0];
  const last = days.at(-1);
  if (!first || !last) return undefined;
  const seconds = (Date.parse(last.date) - Date.parse(first.date)) / 1000;
  const blocks = last.height - first.height;
  if (seconds < 7 * 86400 || blocks <= 0) return undefined;
  return seconds / blocks;
}

const addSeconds = (iso: string, seconds: number) =>
  new Date(Date.parse(iso) + seconds * 1000).toISOString();

export function buildCircuitData(
  input: CircuitInput,
  config: CircuitConfig = defaultConfig,
): CircuitData {
  const { strings, locale } = input;
  const number = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 });
  const reward = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 4 });
  const day = (date: string) => formatDay(date, locale);
  const meta = (date: string, dateEnd?: string, block?: number) =>
    dateEnd
      ? strings.range(day(date), day(dateEnd))
      : [day(date), block !== undefined ? strings.block(number.format(block)) : undefined]
          .filter(Boolean)
          .join(" · ");

  const forks = input.forks.filter((f): f is SourceFork & { date: string } => Boolean(f.date));
  const forkById = new Map(forks.map((f) => [f.id, f]));
  const events = new Map(input.events.map((e) => [e.id, e]));
  const mergeDate = forkById.get(config.merge)?.date;
  const items: CircuitItem[] = [];

  for (const fork of forks) {
    items.push({
      id: fork.id,
      lane: fork.chain,
      kind: "fork",
      title: fork.title,
      url: fork.url,
      date: fork.date,
      block: fork.block,
      meta: meta(fork.date, undefined, fork.block),
      text: fork.caption,
      spec: fork.chain === "etc" ? fork.spec : undefined,
      symbol: fork.chain === "etc" && fork.symbol ? `cx-sym-${fork.id}` : undefined,
      patched: fork.chain === "etc" && fork.adopts.some((id) => forkById.has(id)),
      off: fork.chain === "eth" && mergeDate !== undefined && fork.date > mergeDate,
    });
  }

  const inSeries = new Set(config.series.flatMap((s) => s.members));
  const skip = new Set(config.skip);
  for (const event of input.events) {
    if (event.chain === "eth" || skip.has(event.id) || inSeries.has(event.id)) continue;
    const drawn =
      event.kind === "incident" ||
      (event.kind === "milestone" && config.milestones.includes(event.id));
    if (!drawn) continue;
    items.push({
      id: event.id,
      lane: "etc",
      kind: event.kind === "incident" ? "incident" : "milestone",
      title: event.title,
      url: event.url,
      date: event.date,
      dateEnd: event.dateEnd,
      block: event.block,
      meta: meta(event.date, event.dateEnd, event.block),
      text: event.caption,
      spec: event.spec,
      reorgDepth: event.reorgDepth,
    });
  }

  for (const series of config.series) {
    const members = series.members
      .map((id) => {
        const event = events.get(id);
        if (!event && !input.lenient) {
          throw new Error(`circuit.config.ts, series ${series.id} names ${id}, no such event`);
        }
        return event;
      })
      .filter((e): e is SourceEvent => Boolean(e));
    const [first] = members;
    const last = members[members.length - 1];
    if (!first || !last) continue;
    const depth = Math.max(...members.map((m) => m.reorgDepth ?? 0));
    items.push({
      id: series.id,
      lane: "etc",
      kind: "incident",
      title: strings[series.label],
      url: first.url,
      date: first.date,
      dateEnd: last.date,
      block: first.block,
      meta: meta(first.date, last.date, first.block),
      text: first.caption,
      reorgDepth: depth || undefined,
    });
  }

  const latest = [...input.months]
    .sort((a, b) => b.month.localeCompare(a.month))
    .find((m) => m.blockTime);
  const blockTime = latest?.blockTime ?? 13;
  const current = eraOf(input.head.block);
  const eraItem = (n: number, date: string, future: boolean): CircuitItem => {
    const block = eraStart(n);
    return {
      id: `era-${n}`,
      lane: "etc",
      kind: "era",
      title: `${strings.era(n)} · ${strings.reward(reward.format(eraReward(n)))}`,
      url: events.get(`era-${n}`)?.url,
      date,
      block,
      meta: future
        ? `${strings.expected(formatMonth(date.slice(0, 7), locale))} · ${strings.block(number.format(block))}`
        : [day(date), strings.block(number.format(block))].join(" · "),
      spec: input.eraSpec,
      future: future || undefined,
    };
  };
  for (let n = config.eras.first; n <= current; n++) {
    const from = config.eras.dateFrom[n];
    const date = from ? forkById.get(from)?.date : events.get(`era-${n}`)?.date;
    if (date) items.push(eraItem(n, date, false));
    else if (!input.lenient)
      throw new Error(`era ${n} has no date, add an era-${n} milestone event`);
  }

  const order = (a: CircuitItem, b: CircuitItem) =>
    monthsOf(a.date) - monthsOf(b.date) ||
    (a.block ?? 0) - (b.block ?? 0) ||
    (a.lane === b.lane ? 0 : a.lane === "etc" ? -1 : 1);
  items.sort(order);

  const planned = input.forks
    .filter((f) => !f.date && f.planned !== undefined)
    .sort((a, b) => (a.planned ?? 0) - (b.planned ?? 0));
  for (const fork of planned) {
    items.push({
      id: fork.id,
      lane: fork.chain,
      kind: "fork",
      title: fork.title,
      url: fork.url,
      date: "",
      planned: fork.target ? `${input.planned} ${formatQuarter(fork.target)}` : input.planned,
      meta: "",
      text: fork.caption,
      spec: fork.chain === "etc" ? fork.spec : undefined,
      symbol: fork.chain === "etc" && fork.symbol ? `cx-sym-${fork.id}` : undefined,
      future: true,
    });
  }

  for (let n = current + 1; n <= current + config.eras.future; n++) {
    const seconds = (eraStart(n) - input.head.block) * blockTime;
    items.push(eraItem(n, addSeconds(input.head.time, seconds).slice(0, 10), true));
  }

  const patches = forks
    .filter((f) => f.chain === "etc")
    .flatMap((f) => f.adopts.filter((id) => forkById.has(id)).map((id) => ({ from: id, to: f.id })))
    .sort((a, b) =>
      (forkById.get(a.from)?.date ?? "").localeCompare(forkById.get(b.from)?.date ?? ""),
    );

  const scrub = [...input.months]
    .filter((m) => m.endBlock !== undefined)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      month: m.month,
      label: `${formatMonth(m.month, locale)} · ${strings.block(number.format(m.endBlock ?? 0))}`,
    }));
  const genesis = items.find((i) => i.lane === "etc" && !i.future);
  const scrubStart = genesis
    ? `${formatMonth(genesis.date.slice(0, 7), locale)} · ${strings.block(number.format(genesis.block ?? 0))}`
    : "";

  const months = input.months
    .filter((m) => Number.isFinite(m.hashrate))
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({ month: m.month, hashrate: m.hashrate }));

  const th = (h: number) =>
    new Intl.NumberFormat(intlLocale(locale), {
      maximumSignificantDigits: h < 1e12 ? 2 : 3,
    }).format(h / 1e12);
  const top = months.reduce<(typeof months)[number] | undefined>(
    (best, m) => (!best || m.hashrate > best.hashrate ? m : best),
    undefined,
  );
  const peak = top && {
    ...top,
    label: fillOrEmpty(strings.hashratePeak, {
      value: th(top.hashrate),
      unit: strings.hashrateUnit,
    }),
    date: formatMonth(top.month, locale),
  };
  const first = months[0];
  const last = months.at(-1);
  const mark = (m: (typeof months)[number], template: string) => ({
    ...m,
    label: fillOrEmpty(template, { value: th(m.hashrate), unit: strings.hashrateUnit }),
    date: formatMonth(m.month, locale),
  });
  const marks = first ? [mark(first, strings.hashrateStart)] : [];
  const topIndex = top ? months.indexOf(top) : -1;
  let lastMark = 0;
  months.forEach((m, i) => {
    if (i < 6 || i - lastMark < 12 || Math.abs(i - topIndex) < 12) return;
    if (months.length - 1 - i < 12) return;
    const before = Math.max(...months.slice(i - 6, i).map((b) => b.hashrate));
    if (m.hashrate < 2 * before) return;
    marks.push(mark(m, "{value} {unit}"));
    lastMark = i;
  });
  if (last && last !== first && last !== top) marks.push(mark(last, "{value} {unit}"));
  const hashrateAlt =
    first && last && peak
      ? fillOrEmpty(strings.hashrateAlt, {
          from: th(first.hashrate),
          fromYear: first.month.slice(0, 4),
          to: th(last.hashrate),
          toYear: last.month.slice(0, 4),
          peak: th(peak.hashrate),
          peakMonth: peak.date,
          unit: strings.hashrateUnit,
        })
      : "";

  const tunnel =
    items.some((i) => i.id === config.tunnel.from) && items.some((i) => i.id === config.tunnel.to)
      ? config.tunnel
      : undefined;

  return {
    items,
    patches,
    months,
    marks,
    scrub,
    scrubStart,
    head: {
      block: input.head.block,
      date: input.head.time.slice(0, 10),
      seconds: new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 1 }).format(
        blockTime,
      ),
    },
    split: config.split,
    merge: config.merge,
    tunnel,
    hashrateMax: config.hashrateMax,
    peak,
    hashrateAlt,
    heights: captionHeights(items, locale),
    strings: {
      heading: strings.heading,
      intro: strings.intro,
      hashrateUnit: strings.hashrateUnit,
      head: strings.head,
      headLine: strings.headLine,
      now: strings.now,
    },
  };
}

export function ecipLabel(aliases: readonly string[], number?: number, prefer?: string): string {
  const named = aliases.filter((a) => /^EC(IP|BP)-\d+$/.test(a));
  if (prefer) {
    const hit = named.find((a) => a.startsWith(prefer));
    if (hit) return hit;
  }
  return named[0] ?? `ECIP-${number ?? "?"}`;
}

export function eipSpec(sources: readonly string[]): Spec | undefined {
  for (const href of sources) {
    const hit = href.match(/eips\.ethereum\.org\/EIPS\/eip-(\d+)/);
    if (hit) return { label: `EIP-${hit[1]}`, href };
  }
  return undefined;
}

export type EcipLookup = (id: string) => Spec | undefined;

type Data = Record<string, unknown>;
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
const str = (v: unknown): string | undefined => (typeof v === "string" && v ? v : undefined);
const num = (v: unknown): number | undefined => (typeof v === "number" ? v : undefined);
/** YAML reads a bare date as a Date. */
const day = (v: unknown): string | undefined =>
  v instanceof Date ? v.toISOString().slice(0, 10) : str(v);

export function forkSource(
  id: string,
  data: Data,
  ctx: { title: string; url: string; symbol: boolean; ecip: EcipLookup },
): SourceFork {
  const ecips = strList(data.ecips);
  const spec =
    ecips.map((e) => ctx.ecip(e)).find((s): s is Spec => Boolean(s)) ??
    eipSpec(strList(data.sources));
  return {
    id,
    chain: data.chain === "eth" ? "eth" : "etc",
    title: ctx.title,
    url: ctx.url,
    date: day(data.date),
    planned: num(data.planned),
    target: str(data.target),
    block: num(data.block),
    caption: str(data.caption),
    spec,
    adopts: strList(data.adopts),
    symbol: ctx.symbol,
  };
}

export function eventSource(
  id: string,
  data: Data,
  ctx: { title: string; url: string; ecip: EcipLookup },
): SourceEvent {
  const chain = data.chain === "eth" || data.chain === "etc" ? data.chain : undefined;
  return {
    id,
    kind: str(data.kind) ?? "milestone",
    chain,
    title: ctx.title,
    url: ctx.url,
    date: day(data.date) ?? "",
    dateEnd: day(data.dateEnd),
    block: num(data.block),
    reorgDepth: num(data.reorgDepth),
    caption: str(data.caption),
    spec: strList(data.seeAlso)
      .map((e) => ctx.ecip(e))
      .find((s): s is Spec => Boolean(s)),
  };
}

export interface SpriteSymbol {
  id: string;
  viewBox: string;
  attrs: Record<string, string>;
  body: string;
}

export function spriteSymbol(id: string, svg: string): SpriteSymbol {
  const root = svg.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/);
  if (!root) throw new Error(`${id}: symbol.svg has no <svg> root`);
  const attrs: Record<string, string> = {};
  for (const [, name, value] of (root[1] ?? "").matchAll(/([\w:-]+)="([^"]*)"/g)) {
    if (name && value !== undefined) attrs[name] = value;
  }
  const viewBox = attrs.viewBox ?? `0 0 ${attrs.width ?? 48} ${attrs.height ?? 48}`;
  for (const name of ["xmlns", "width", "height", "viewBox", "color"]) delete attrs[name];
  const body = (root[2] ?? "")
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
  return { id: `cx-sym-${id}`, viewBox, attrs, body };
}

/** Astro-only modules load inside, so unit tests can import the pure parts of this file. */
export async function circuitData(
  locale: string,
  strings: CircuitStrings,
): Promise<{ data: CircuitData; symbols: SpriteSymbol[] }> {
  const { readFile } = await import("node:fs/promises");
  const { existsSync } = await import("node:fs");
  const { dirname, resolve } = await import("node:path");
  const { getCollection } = await import("astro:content");
  const { byType } = await import("../../../graph/query");
  const { buildSnapshot } = await import("../../../live/snapshot");
  const { ui } = await import("../../../i18n/ui");

  const ecips = await byType("ecip", { locale });
  const ecipById = new Map(ecips.map((item) => [item.node.id, item]));
  const ecip: EcipLookup = (id) => {
    const item = ecipById.get(id);
    if (!item) return undefined;
    const data = item.entry.data as { aliases?: string[]; number?: number };
    return { label: ecipLabel(data.aliases ?? [], data.number, "ECBP"), href: item.url };
  };

  const symbols: SpriteSymbol[] = [];
  const forks: SourceFork[] = [];
  for (const item of await byType("fork", { locale })) {
    const file = resolve(process.cwd(), dirname(item.node.file), "symbol.svg");
    const symbol = existsSync(file);
    if (symbol) symbols.push(spriteSymbol(item.node.id, await readFile(file, "utf8")));
    forks.push(
      forkSource(item.node.id, item.entry.data as Data, {
        title: item.title,
        url: item.url,
        symbol,
        ecip,
      }),
    );
  }
  const events = (await byType("event", { locale })).map((item) =>
    eventSource(item.node.id, item.entry.data as Data, { title: item.title, url: item.url, ecip }),
  );

  const months: SourceMonth[] = [];
  for (const entry of await getCollection("metrics")) {
    const file = entry.data as {
      month: string;
      summary?: { hashrate: number; endBlock: number; blockTime?: number };
      days?: { date: string; height?: number; hashrate?: number }[];
    };
    const hashrate = monthHashrate(file);
    if (hashrate === undefined) continue;
    months.push({
      month: file.month,
      hashrate,
      endBlock: file.summary?.endBlock,
      blockTime: monthBlockTime(file),
    });
  }

  const snapshot = await buildSnapshot();
  const height = snapshot.figures.height;
  const last = [...months].sort((a, b) => a.month.localeCompare(b.month)).at(-1);
  const head = height
    ? { block: Math.round(height.value), time: height.fetchedAt }
    : { block: last?.endBlock ?? 0, time: `${last?.month ?? "2026-01"}-28T00:00:00Z` };

  const eraSpec = ecip(defaultConfig.eras.spec);
  const data = buildCircuitData({
    forks,
    events,
    months,
    head,
    eraSpec,
    locale,
    strings,
    planned: ui(locale).timeline.planned,
    lenient: lenient(),
  });
  const used = new Set(data.items.map((i) => i.symbol).filter(Boolean));
  return { data, symbols: symbols.filter((s) => used.has(s.id)) };
}
