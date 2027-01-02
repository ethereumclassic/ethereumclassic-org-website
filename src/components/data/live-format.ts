import { fill, formatDayTime } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { knownBreakdown } from "../../live/clients";
import type { FigureKey, LiveFigure } from "../../live/types";

export const figureLabels: Record<FigureKey, string> = {
  priceUsd: "Price (USD)",
  priceChange24h: "Price change (24h)",
  marketCapUsd: "Market cap (USD)",
  height: "Block height",
  difficulty: "Difficulty",
  totalDifficulty: "Cumulative work",
  blockTime: "Block time",
  blockTimeMax: "Longest block time (24h)",
  gasPrice: "Recommended gas price",
  blockFullness: "Block fullness (24h)",
  hashrate: "Hashrate",
  era: "Era",
  blocksToNextEra: "Blocks to next reduction",
  daysToNextEra: "Days to next reduction (est.)",
  blockReward: "Block reward",
  supply: "Supply",
  supplyCapShare: "Share of supply cap issued",
  workShareOfEthFreeze: "Work against Ethereum's 58.75 ZH freeze",
  transactions24h: "Transactions (24h)",
  transactionsTotal: "Total transactions",
  addresses: "Addresses",
  accounts: "Accounts that have sent a transaction",
  pendingTransactions: "Pending transactions (24h mean)",
  nodes: "Nodes",
  nodeCountries: "Countries with nodes",
  nodeVersions: "Client releases running",
  daysSinceGenesis: "Days since genesis",
};

export const clientLabels: Record<string, string> = {
  "core-geth": "Core-Geth",
  besu: "Besu",
  getc: "Getc",
  nethermind: "Nethermind",
  fukuii: "Fukuii",
  retc: "Retc",
};

const SI = ["", "K", "M", "G", "T", "P", "E", "Z", "Y"];

export function si(
  value: number,
  digits: number | { min: number; max: number } = 2,
  locale = "en",
  keepSpace = false,
): string {
  const { min, max } = typeof digits === "number" ? { min: digits, max: digits } : digits;
  let i = 0;
  let v = value;
  while (Math.abs(v) >= 1000 && i < SI.length - 1) {
    v /= 1000;
    i++;
  }
  const fixed = new Intl.NumberFormat(intlLocale(locale), {
    minimumFractionDigits: min,
    maximumFractionDigits: max,
    useGrouping: false,
  }).format(v);
  const text = `${fixed} ${SI[i]}`;
  return keepSpace ? text : text.trimEnd();
}

export function compactAmount(value: number, locale = "en"): string {
  const v = Math.round(value);
  if (locale.startsWith("ja")) {
    const oku = Math.floor(v / 1e8);
    const man = Math.round((v % 1e8) / 1e4);
    if (oku === 0) return `${man}万`;
    return man === 0 ? `${oku}億` : man === 10_000 ? `${oku + 1}億` : `${oku}億${man}万`;
  }
  const units: [number, string][] = [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];
  const [size, unit] = units.find(([s]) => Math.abs(v) >= s) ?? [1, ""];
  const fixed = new Intl.NumberFormat("en", {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(v / size);
  return `${fixed}${unit}`;
}

/**
 * Spelled out by hand, since Node and browsers disagree on compact notation, which breaks
 * hydration.
 */
const moneyUnits: Record<string, readonly (readonly [size: number, word: string])[]> = {
  en: [
    [1e9, " billion"],
    [1e6, " million"],
  ],
  ar: [
    [1e9, " مليار"],
    [1e6, " مليون"],
  ],
  de: [
    [1e9, " Mrd."],
    [1e6, " Mio."],
  ],
  el: [
    [1e9, " δισ."],
    [1e6, " εκ."],
  ],
  es: [[1e6, " M"]],
  fr: [
    [1e9, " Md"],
    [1e6, " M"],
  ],
  he: [
    [1e9, " מיליארד"],
    [1e6, " מיליון"],
  ],
  hi: [
    [1e9, " अरब"],
    [1e7, " करोड़"],
  ],
  hr: [
    [1e9, " mlrd."],
    [1e6, " mil."],
  ],
  it: [
    [1e9, " Mld"],
    [1e6, " Mln"],
  ],
  ko: [[1e8, "억"]],
  ms: [
    [1e9, " bilion"],
    [1e6, " juta"],
  ],
  nl: [
    [1e9, " mld."],
    [1e6, " mln."],
  ],
  pt: [
    [1e9, " bi"],
    [1e6, " mi"],
  ],
  ru: [
    [1e9, " млрд"],
    [1e6, " млн"],
  ],
  th: [
    [1e9, " พันล้าน"],
    [1e6, " ล้าน"],
  ],
  tr: [
    [1e9, " Mr"],
    [1e6, " Mn"],
  ],
  vi: [
    [1e9, " tỷ"],
    [1e6, " triệu"],
  ],
  zh: [[1e8, "亿"]],
  "zh-yue": [[1e8, "億"]],
};

function largeMoney(value: number, locale: string): string {
  if (locale.startsWith("ja")) return `$${compactAmount(value, locale)}`;
  const units = moneyUnits[locale] ?? moneyUnits.en ?? [];
  const [size, word] = units.find(([s]) => value >= s) ?? units.at(-1) ?? [1, ""];
  const parts = new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).formatToParts(value / size);
  const last = parts.findLastIndex((part) => part.type === "fraction");
  return parts.map((part, i) => (i === last ? `${part.value}${word}` : part.value)).join("");
}

const whole = (locale: string) =>
  new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 });

export function formatFigure(key: FigureKey, value: number, locale = "en"): string {
  const n = (opts: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(intlLocale(locale), opts).format(value);
  switch (key) {
    case "priceUsd":
      return n({ style: "currency", currency: "USD", minimumFractionDigits: 2 });
    case "marketCapUsd":
      return largeMoney(value, locale);
    case "priceChange24h":
      return `${n({ signDisplay: "exceptZero", maximumFractionDigits: 2, minimumFractionDigits: 2 })}%`;
    case "supplyCapShare":
    case "workShareOfEthFreeze":
    case "blockFullness":
      return `${n({ maximumFractionDigits: 2, minimumFractionDigits: 2 })}%`;
    case "hashrate":
      return `${si(value, 2, locale)}H/s`;
    case "difficulty":
    case "totalDifficulty":
      return `${si(value, 2, locale)}H`;
    case "gasPrice":
      return `${n({ maximumFractionDigits: 2 })} gwei`;
    case "blockTime":
    case "blockTimeMax":
      return `${n({ maximumFractionDigits: 2 })} s`;
    case "blockReward":
      return `${n({ maximumFractionDigits: 4 })} ETC`;
    case "supply":
      return `${whole(locale).format(value)} ETC`;
    default:
      return whole(locale).format(value);
  }
}

export const formatCell = (key: FigureKey, value: number, locale = "en"): string =>
  key === "supply" ? whole(locale).format(value) : formatFigure(key, value, locale);

export const formatTime = (iso: string, locale = "en") => formatDayTime(iso, locale);

export interface FigureTitleWords {
  fetched: string;
  stale: string;
}

const englishTitle: FigureTitleWords = {
  fetched: "{source}, fetched {time}",
  stale: ", last good value, the source has not answered since",
};

export function figureTitle(
  figure: LiveFigure,
  words: FigureTitleWords = englishTitle,
  locale = "en",
): string {
  const text = fill(words.fetched, {
    source: figure.source.name,
    time: formatTime(figure.fetchedAt, locale),
  });
  return figure.stale ? `${text}${words.stale}` : text;
}

export const BREAKDOWN_SEPARATOR = " · ";

/** The total is the figure itself, since a breakdown leaves out the nodes of unknown software. */
export function breakdownEntries(breakdown: Record<string, number>, total: number, locale = "en") {
  const percent = (digits: number) =>
    new Intl.NumberFormat(intlLocale(locale), { style: "percent", maximumFractionDigits: digits });
  return Object.entries(knownBreakdown(breakdown))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([client, count]) => ({
      client,
      name: clientLabels[client] ?? client,
      count: whole(locale).format(count),
      share: total > 0 ? percent(count / total < 0.0095 ? 1 : 0).format(count / total) : "",
    }));
}

export function formatBreakdown(
  breakdown: Record<string, number>,
  total: number,
  locale = "en",
  separator = BREAKDOWN_SEPARATOR,
): string {
  return breakdownEntries(breakdown, total, locale)
    .map(({ name, share }) => `${name} ${share}`)
    .join(separator);
}
