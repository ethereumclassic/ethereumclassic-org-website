import { escapeHtmlQuotes } from "../../html";

export const searchGroups = ["wiki", "guides", "posts", "videos", "news", "resources"] as const;
export type SearchGroup = (typeof searchGroups)[number];

export function groupOf(type: string | undefined): SearchGroup {
  switch (type) {
    case "guide":
      return "guides";
    case "post":
      return "posts";
    case "video":
      return "videos";
    case "news":
      return "news";
    case "resource":
      return "resources";
    default:
      return "wiki";
  }
}

export interface SearchHit {
  url: string;
  title: string;
  excerpt: string;
  type: string;
  kind?: string;
  source?: string;
  date?: string;
  external: boolean;
  aliases?: string[];
  keywords?: string[];
  score?: number;
  card?: HitCard;
}

export const metaListSeparator = " / ";

export interface HitCard {
  icon?: { src: string; width: number; height: number };
  iconBackground?: "light" | "dark";
  monogram?: string;
  categories: string[];
  platforms: string[];
  lifecycle?: string;
  popular?: string;
  summary?: string;
}

export function cardOf(
  type: string,
  meta: Record<string, string | undefined>,
): HitCard | undefined {
  if (type !== "project" || (!meta.icon && !meta.monogram)) return undefined;
  const list = (value?: string) => (value ? value.split(metaListSeparator).filter(Boolean) : []);
  const [width, height] = (meta.icon_size ?? "").split("x").map(Number);
  return {
    ...(meta.icon
      ? {
          icon: { src: meta.icon, width: width || 32, height: height || 32 },
          ...(meta.icon_plate === "light" || meta.icon_plate === "dark"
            ? { iconBackground: meta.icon_plate }
            : {}),
        }
      : { monogram: meta.monogram }),
    categories: list(meta.categories),
    platforms: list(meta.platforms),
    ...(meta.lifecycle ? { lifecycle: meta.lifecycle } : {}),
    ...(meta.popular ? { popular: meta.popular } : {}),
    ...(meta.summary ? { summary: meta.summary } : {}),
  };
}

export interface PagefindData {
  url: string;
  excerpt?: string;
  meta?: Record<string, string | undefined>;
  filters?: Record<string, string[] | undefined>;
  locations?: number[];
  sub_results?: PagefindSubResult[];
}

export interface PagefindSubResult {
  title: string;
  url: string;
  excerpt?: string;
  anchor?: { element: string; id: string };
  locations?: number[];
}

/**
 * Pagefind 1.5.2 returns pages for nonsense queries with no word locations. Alias matches have
 * none either, so a hit stays if a query word is in its title, aliases, summary or source.
 */
export function hasMatch(data: PagefindData, query: string): boolean {
  if ((data.locations?.length ?? 1) > 0) return true;
  const meta = data.meta ?? {};
  const fields = nameKey(
    [meta.title, meta.aliases, meta.keywords, meta.summary, meta.source].filter(Boolean).join(" "),
  );
  const words = queryWords(query);
  return words.length > 0 && words.some((word) => fields.includes(word));
}

function repeatsTitle(excerpt: string, title: string): boolean {
  return nameKey(title).includes(nameKey(decodeEntities(excerpt.replace(/<\/?mark>/g, ""))));
}

export function toHit(data: PagefindData): SearchHit {
  const meta = data.meta ?? {};
  const filters = data.filters ?? {};
  const type = filters.type?.[0] ?? meta.type ?? "page";
  const kind = filters.kind?.[0];
  const keywords = filters.keyword ?? [];
  const card = cardOf(type, meta);
  const excerpt = data.excerpt ?? "";
  return {
    url: data.url,
    title: meta.title ?? data.url,
    excerpt: repeatsTitle(excerpt, meta.title ?? "") ? "" : excerpt,
    type,
    ...(kind ? { kind } : {}),
    ...(meta.source ? { source: meta.source } : {}),
    ...(meta.date ? { date: meta.date } : {}),
    external: /^https?:\/\//.test(data.url),
    ...(meta.aliases ? { aliases: meta.aliases.split(metaListSeparator).filter(Boolean) } : {}),
    ...(keywords.length ? { keywords } : {}),
    ...(card ? { card } : {}),
  };
}

const questionsShown = 3;

export function toHits(data: PagefindData): SearchHit[] {
  const page = toHit(data);
  if (page.type !== "faq") return [page];
  const questions = (data.sub_results ?? [])
    .filter((sub) => sub.anchor?.element === "h2" && (sub.locations?.length ?? 0) > 0)
    .map((sub, i) => ({ sub, i }))
    .sort((a, b) => (b.sub.locations?.length ?? 0) - (a.sub.locations?.length ?? 0) || a.i - b.i)
    .slice(0, questionsShown)
    .map(({ sub }): SearchHit => {
      const { aliases: _aliases, keywords: _keywords, card: _card, ...rest } = page;
      return { ...rest, url: sub.url, title: sub.title, excerpt: sub.excerpt ?? "" };
    });
  return questions.length > 0 ? questions : [page];
}

export function nameKey(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

const leadingArticle = /^\s*(?:the|an?)\s+/i;

export function queryKey(value: string): string {
  return nameKey(value.replace(leadingArticle, ""));
}

function queryWords(value: string): string[] {
  return value.split(/\s+/).map(nameKey).filter(Boolean);
}

export function hubMatches(hit: SearchHit, query: string): boolean {
  if ((hit.type !== "hub" && hit.type !== "faq") || hit.external) return false;
  if (hit.url.includes("#")) return false;
  const asked = queryWords(query).filter((w) => w.length > 1);
  if (asked.length === 0) return false;
  const near = (a: string, b: string) =>
    a === b ||
    (a.startsWith(b) && a.length - b.length <= 2) ||
    (b.startsWith(a) && b.length - a.length <= 2);
  return [hit.title, ...(hit.aliases ?? [])].some((name) => {
    const own = queryWords(name);
    return asked.every((q) => own.some((o) => near(o, q)));
  });
}

export function keywordMatches(hit: SearchHit, query: string): boolean {
  return hit.keywords?.includes(queryKey(query)) ?? false;
}

const typeWeights: Record<string, number> = {
  hub: 1.6,
  essay: 1.6,
  concept: 1.4,
  guide: 1.4,
  faq: 1.2,
  fork: 1.2,
  network: 1.2,
  post: 0.9,
  ecip: 0.9,
  video: 0.7,
  resource: 0.7,
  news: 0.5,
};
const weightOf = (hit: SearchHit) => typeWeights[hit.type] ?? 1;

const titleBonus = 1.5;

/**
 * The score goes in by its square root, because a few pages score several times higher than every
 * other hit.
 */
export function rankHits(hits: readonly SearchHit[], query: string): SearchHit[] {
  const key = queryKey(query);
  const exact = (hit: SearchHit) =>
    key.length > 0 && [hit.title, ...(hit.aliases ?? [])].some((name) => queryKey(name) === key);
  const terms = queryWords(query.replace(leadingArticle, ""));
  const titled = (hit: SearchHit) => {
    const words = queryWords(hit.title);
    return terms.length > 0 && terms.every((term) => words.includes(term));
  };
  const ordered = hits
    .map((hit) => {
      const hub = hubMatches(hit, query);
      const same = exact(hit);
      const named = same || keywordMatches(hit, query);
      return {
        hit,
        same,
        tier: hub ? 3 : named ? (hit.external ? 1 : 2) : 0,
        spare: hub ? hit.title.split(/\s+/).length : 0,
        weight: weightOf(hit),
        value: Math.sqrt(hit.score ?? 0) * weightOf(hit) * (titled(hit) ? titleBonus : 1),
      };
    })
    .sort(
      (a, b) =>
        b.tier - a.tier ||
        (a.tier === 3 ? Number(b.same) - Number(a.same) || a.spare - b.spare : 0) ||
        (a.tier > 0 ? b.weight - a.weight || Number(b.same) - Number(a.same) : 0) ||
        b.value - a.value,
    )
    .map(({ hit }) => hit);
  const onSite = new Map<string, SearchHit>();
  for (const hit of ordered) {
    const title = nameKey(hit.title);
    if (!hit.external && !onSite.has(title)) onSite.set(title, hit);
  }
  const out: SearchHit[] = [];
  const placed = new Set<SearchHit>();
  for (const hit of ordered) {
    if (placed.has(hit)) continue;
    const twin = hit.external ? onSite.get(nameKey(hit.title)) : undefined;
    if (twin && !placed.has(twin)) {
      out.push(twin);
      placed.add(twin);
    }
    out.push(hit);
    placed.add(hit);
  }
  return out;
}

export interface HitGroup {
  group: SearchGroup;
  hits: SearchHit[];
}

export function groupHits(hits: readonly SearchHit[]): HitGroup[] {
  const by = new Map<SearchGroup, SearchHit[]>();
  for (const hit of hits) {
    const group = groupOf(hit.type);
    const list = by.get(group) ?? [];
    list.push(hit);
    by.set(group, list);
  }
  const lead = hits[0] && !hits[0].external ? groupOf(hits[0].type) : undefined;
  const order = lead ? [lead, ...searchGroups.filter((g) => g !== lead)] : [...searchGroups];
  return order.flatMap((group) => {
    const list = by.get(group);
    return list ? [{ group, hits: list }] : [];
  });
}

export interface MarkedPart {
  text: string;
  mark: boolean;
}

export function markWords(text: string, query: string): MarkedPart[] {
  const words = new Set<string>();
  for (const word of query.toLowerCase().split(/\s+/)) {
    if (word.length > 1) words.add(word);
    for (const part of word.split(/[^\p{L}\p{N}]+/u)) if (part.length > 1) words.add(part);
  }
  if (words.size === 0) return [{ text, mark: false }];
  const alternatives = [...words]
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${alternatives.join("|")})`, "iu"));
  return parts
    .map((part, i) => ({ text: part, mark: i % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}

export function isChainQuery(query: string): boolean {
  return /^0x[0-9a-f]*$/i.test(query.trim());
}

export function isExplorerQuery(term: string): boolean {
  return isChainQuery(term) && term.length > 2;
}

export function searchHref(action: string, q: string): string {
  return `${action}?q=${encodeURIComponent(q)}`;
}

export function explorerUrl(query: string): string {
  return `https://etc.blockscout.com/search-results?q=${encodeURIComponent(query.trim())}`;
}

export function otherExplorers(query: string): { name: string; href: string }[] {
  const q = query.trim().toLowerCase();
  const kind = /^0x[0-9a-f]{40}$/.test(q) ? "address" : /^0x[0-9a-f]{64}$/.test(q) ? "tx" : "";
  if (!kind) return [];
  return [
    {
      name: "ETCerscan",
      href: `https://etcerscan.com/${kind === "address" ? "address?a=" : "tx?hash="}${q}`,
    },
    { name: "OKLink", href: `https://www.oklink.com/etc/${kind}/${q}` },
    { name: "Tokenview", href: `https://etc.tokenview.io/en/${kind}/${q}` },
  ];
}

const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
};

const decodeEntities = (html: string) =>
  html.replace(/&(?:amp|lt|gt|quot|#39|#x27);/g, (e) => entities[e] ?? e);

/**
 * An excerpt can never carry markup of its own: text between marks is decoded once and escaped
 * again, and any other tag comes out as text.
 */
export function cleanExcerpt(excerpt: string): string {
  let open = false;
  let out = "";
  for (const part of excerpt.split(/(<mark>|<\/mark>)/)) {
    if (part === "<mark>" || part === "</mark>") {
      if ((part === "<mark>") !== open) {
        out += part;
        open = !open;
      }
      continue;
    }
    out += escapeHtmlQuotes(decodeEntities(part));
  }
  if (open) out += "</mark>";
  return out
    .replace(/<mark>(\s+)/g, "$1<mark>")
    .replace(/(\s+)<\/mark>/g, "</mark>$1")
    .replace(/<mark><\/mark>/g, "");
}

export function duckDuckGoUrl(query: string): string {
  const q = `${query} site:ethereumclassic.org`.trim();
  return `https://duckduckgo.com/?q=${encodeURIComponent(q)}`;
}
