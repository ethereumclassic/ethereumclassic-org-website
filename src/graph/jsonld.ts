// Every node's @id is on the English address whatever the page's locale, so other pages and sites
// can point at it.

import { type EntityType, registryEntry } from "../schemas/index";
import type { ProjectCategory } from "../schemas/project-categories";
import { plainText } from "../surfaces/twin";
import type { ContentGraph, GraphNode } from "./index";
import { allows } from "./jsonld-rules";
import { relations } from "./relations";

type Node = Record<string, unknown>;

export interface JsonLd {
  "@context": "https://schema.org";
  "@graph": Node[];
}

const pageTypes = new Set(["FAQPage", "CollectionPage", "WebPage"]);
const articleTypes = new Set(["Article", "TechArticle", "BlogPosting", "NewsArticle"]);

const strip = (site: string) => site.replace(/\/+$/, "");

export const websiteId = (site: string) => `${strip(site)}/#website`;
export const organizationId = (site: string) => `${strip(site)}/#organization`;
export const entityId = (site: string, id: string) => `${strip(site)}/${id}#entity`;
export const postId = (site: string, slug: string) => `${strip(site)}/blog/${slug}#post`;
export const videoId = (site: string, id: string) => `${strip(site)}/videos/${id}#video`;

export function nodeId(site: string, node: Pick<GraphNode, "kind" | "id">): string | undefined {
  if (node.kind === "post") return postId(site, node.id);
  if (node.kind === "video") return videoId(site, node.id);
  if (node.kind === "news" || node.kind === "resource") return undefined;
  return entityId(site, node.id);
}

const refs = (ids: readonly (string | undefined)[]) =>
  ids.filter((id): id is string => id !== undefined).map((id) => ({ "@id": id }));

function compact(node: Node): Node {
  return Object.fromEntries(
    Object.entries(node).filter(
      ([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0),
    ),
  );
}

const one = <T>(list: T[]): T | T[] | undefined =>
  list.length === 0 ? undefined : list.length === 1 ? list[0] : list;

export const siteAlternateNames = ["ETC", "ethereumclassic.org"];

export function website(site: string, name: string): Node {
  return {
    "@id": websiteId(site),
    "@type": "WebSite",
    name,
    alternateName: siteAlternateNames,
    url: `${strip(site)}/`,
    publisher: { "@id": organizationId(site) },
  };
}

export interface OrganizationInput {
  site: string;
  name: string;
  logo: string;
  sameAs: readonly string[];
}

export function organization(input: OrganizationInput): Node {
  return compact({
    "@id": organizationId(input.site),
    "@type": "Organization",
    name: input.name,
    alternateName: siteAlternateNames[0],
    url: `${strip(input.site)}/`,
    logo: { "@type": "ImageObject", url: input.logo, width: 512, height: 512 },
    sameAs: [...input.sameAs],
  });
}

export function homeJsonLd(input: OrganizationInput & { url: string; locale: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": `${input.url}#webpage`,
        "@type": "WebPage",
        url: input.url,
        name: input.name,
        inLanguage: input.locale,
        isPartOf: { "@id": websiteId(input.site) },
        about: { "@id": organizationId(input.site) },
      },
      website(input.site, input.name),
      organization(input),
    ],
  };
}

export interface Crumb {
  name: string;
  url: string;
}

export function breadcrumbList(id: string, crumbs: readonly Crumb[]): Node {
  return {
    "@id": id,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

export function relationProperties(graph: ContentGraph, key: string, site: string): Node {
  const out: Record<string, string[]> = {};
  const add = (property: string, node: GraphNode | undefined) => {
    const id = node ? nodeId(site, node) : undefined;
    if (!id) return;
    const list = out[property] ?? [];
    if (!list.includes(id)) list.push(id);
    out[property] = list;
  };
  for (const relation of relations) {
    const r = relation as { name: string; jsonld?: string; inverseJsonld?: string };
    if (r.jsonld) {
      for (const edge of graph.outgoing(key, r.name)) {
        if (!edge.inline) add(r.jsonld, graph.node(edge.to));
      }
    }
    if (r.inverseJsonld) {
      for (const edge of graph.incoming(key, r.name)) {
        if (!edge.inline) add(r.inverseJsonld, graph.node(edge.from));
      }
    }
  }
  return Object.fromEntries(Object.entries(out).map(([k, ids]) => [k, one(refs(ids))]));
}

export interface EntityJsonLdInput {
  site: string;
  siteName: string;
  graph: ContentGraph;
  id: string;
  type: EntityType;
  url: string;
  locale: string;
  title: string;
  summary?: string;
  data: Record<string, unknown>;
  modified?: string;
  questions?: readonly { id: string; title: string; answer: string }[];
}

export function entityTypesFor(type: EntityType, data: Record<string, unknown>): string[] {
  const mapping = registryEntry(type).schemaOrg;
  return typeof mapping === "function"
    ? mapping({ categories: (data.categories as ProjectCategory[] | undefined) ?? [] })
    : [...mapping];
}

const stringList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

const applicationCategories: Record<string, string> = {
  wallet: "FinanceApplication",
  bridge: "FinanceApplication",
  dapp: "FinanceApplication",
  explorer: "ReferenceApplication",
  tooling: "DeveloperApplication",
  "mining-software": "UtilitiesApplication",
  client: "DeveloperApplication",
};

const operatingSystems: Record<string, string> = {
  web: "Web",
  "browser-extension": "Web browser",
  ios: "iOS",
  android: "Android",
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
};

export function repositoryUrl(url: string): string {
  const match = url.match(/^(https:\/\/(?:github\.com|gitlab\.com)\/[^/]+\/[^/#?]+)/);
  return match?.[1] ?? url;
}

function repository(data: Record<string, unknown>): string | undefined {
  const open = record(record(data.trust).openSource).repo;
  if (typeof open === "string") return repositoryUrl(open);
  const links = Array.isArray(data.links) ? (data.links as { kind?: string; url?: string }[]) : [];
  const link = links.find((l) => l.kind === "repo") ?? links.find((l) => l.kind === "github");
  return link?.url ? repositoryUrl(link.url) : undefined;
}

/** A SoftwareApplication has no repository property, so its repository joins `sameAs`. */
export function softwareProperties(types: readonly string[], data: Record<string, unknown>): Node {
  const out: Node = {};
  const repo = repository(data);
  const release = record(data.latestRelease);
  const version = typeof release.tag === "string" ? release.tag : undefined;
  if (types.includes("SoftwareApplication")) {
    const categories = stringList(data.categories);
    const dapp = stringList(record(data.dapp).kinds);
    const category = categories.find((c) => c !== "client" && applicationCategories[c]);
    out.applicationCategory =
      category === "dapp" && dapp.includes("games")
        ? "GameApplication"
        : category
          ? applicationCategories[category]
          : undefined;
    const systems = stringList(data.platforms)
      .map((p) => operatingSystems[p])
      .filter((p): p is string => p !== undefined);
    out.operatingSystem = systems.length > 0 ? systems.join(", ") : undefined;
    out.softwareVersion = version;
  }
  if (types.includes("SoftwareSourceCode")) {
    const client = record(data.client);
    const license =
      typeof client.license === "string"
        ? client.license
        : record(record(data.trust).openSource).license;
    out.codeRepository = repo;
    out.programmingLanguage = typeof client.language === "string" ? client.language : undefined;
    out.license = typeof license === "string" ? `https://spdx.org/licenses/${license}` : undefined;
    out.version = version;
  }
  return out;
}

function answerText(markdown: string, options: { graph: ContentGraph; locale: string }): string {
  const prose = markdown
    .split("\n")
    .filter((line) => !/^\s*:{2,3}[a-z]/.test(line))
    .map((line) =>
      line
        .replace(/^\s{0,3}#{1,6}\s+/, "")
        .replace(/^\s{0,3}>\s?/, "")
        .replace(/^\s*(?:[-*+]|\d+[.)])\s+/, ""),
    )
    .join("\n");
  return plainText(prose, options);
}

export function entityJsonLd(input: EntityJsonLdInput): JsonLd {
  const { site, graph, id, type, url, locale, title, summary, data, modified } = input;
  const types = entityTypesFor(type, data);
  const atId = entityId(site, id);
  const date = typeof data.date === "string" ? data.date : undefined;
  const software = softwareProperties(types, data);
  const repo = types.includes("SoftwareApplication") ? repository(data) : undefined;
  const entity: Node = {
    "@id": atId,
    "@type": one(types),
    name: title,
    alternateName: one(stringList(data.aliases).filter((a) => a !== title)),
    description: summary,
    url,
    sameAs: one([...stringList(data.sameAs), ...(repo ? [repo] : [])]),
    ...software,
    // Properties schema.org does not define on the entity's types (isPartOf on a DefinedTerm) are
    // left out here and stay in graph.json.
    ...Object.fromEntries(
      Object.entries(relationProperties(graph, id, site)).filter(
        ([property]) => types.length === 0 || allows(types, property),
      ),
    ),
  };
  if (types.some((t) => articleTypes.has(t))) {
    entity.headline = title;
    entity.datePublished = typeof data.created === "string" ? data.created : date;
    entity.dateModified = modified;
    entity.inLanguage = locale;
    entity.publisher = { "@id": organizationId(site) };
  }
  const series = graph.seriesOf(id);
  if (series && allows(types, "position")) entity.position = series.part;
  if (types.includes("Event")) entity.startDate = date;
  if (types.includes("FAQPage")) {
    entity.mainEntity = (input.questions ?? []).flatMap((question) => {
      const text = answerText(question.answer, { graph, locale });
      if (!question.title || !text) return [];
      return [
        {
          "@type": "Question",
          name: question.title,
          url: `${url}#${question.id}`,
          acceptedAnswer: { "@type": "Answer", text },
        },
      ];
    });
  }
  if (types.includes("HowTo")) entity.inLanguage = locale;
  const page = types.length > 0 && types.every((t) => pageTypes.has(t));
  const nodes: Node[] = [];
  if (page) {
    Object.assign(entity, {
      isPartOf: { "@id": websiteId(site) },
      inLanguage: locale,
      dateModified: modified,
    });
    nodes.push(compact(entity));
  } else {
    const webpage: Node = {
      "@id": `${url}#webpage`,
      "@type": types.includes("Person") ? "ProfilePage" : "WebPage",
      url,
      name: title,
      description: summary,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(site) },
      dateModified: modified,
      ...(types.length > 0 ? { mainEntity: { "@id": atId } } : {}),
    };
    nodes.push(compact(webpage));
    if (types.length > 0) {
      entity.mainEntityOfPage = { "@id": `${url}#webpage` };
      nodes.push(compact(entity));
    }
  }
  nodes.push(website(site, input.siteName));
  return { "@context": "https://schema.org", "@graph": nodes };
}

export interface PersonRef {
  id?: string;
  kind?: string;
  name: string;
}

export function authorNode(site: string, author: PersonRef): Node {
  const type = author.kind === "org" ? "Organization" : "Person";
  if (!author.id) return { "@type": type, name: author.name };
  return {
    "@id": entityId(site, author.id),
    "@type": type,
    name: author.name,
    url: `${strip(site)}/${author.id}/`,
  };
}

export interface PostJsonLdInput {
  site: string;
  siteName: string;
  slug: string;
  url: string;
  locale: string;
  title: string;
  summary?: string;
  date: string;
  updated?: string;
  modified?: string;
  image?: string;
  authors: PersonRef[];
  byline?: string;
  section?: string;
  about: readonly string[];
  mentions: readonly string[];
  series?: { name: string; url: string; position: number };
}

export function postJsonLd(input: PostJsonLdInput): JsonLd {
  const { site, url } = input;
  const authors: Node[] = input.authors.map((a) => authorNode(site, a));
  if (authors.length === 0 && input.byline) authors.push({ "@type": "Person", name: input.byline });
  const post: Node = {
    "@id": postId(site, input.slug),
    "@type": "BlogPosting",
    headline: input.title,
    description: input.summary,
    url,
    inLanguage: input.locale,
    image: input.image,
    datePublished: input.date,
    dateModified: input.modified ?? input.updated ?? input.date,
    author: one(authors),
    articleSection: input.section,
    about: one(refs(input.about.map((id) => entityId(site, id)))),
    mentions: one(refs(input.mentions.map((id) => entityId(site, id)))),
    mainEntityOfPage: url,
    isPartOf: input.series
      ? [
          { "@id": websiteId(site) },
          { "@type": "CreativeWorkSeries", name: input.series.name, url: input.series.url },
        ]
      : { "@id": websiteId(site) },
    position: input.series?.position,
    publisher: { "@id": organizationId(site) },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [compact(post), website(site, input.siteName)],
  };
}

export interface VideoJsonLdInput {
  site: string;
  siteName: string;
  id: string;
  url: string;
  locale: string;
  title: string;
  summary?: string;
  date: string;
  /** Seconds. */
  duration?: number;
  thumbnail?: string;
  embed?: string;
  watch?: string;
  about: readonly string[];
  mentions: readonly string[];
}

export function isoDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s || (!h && !m) ? `${s}S` : ""}`;
}

/**
 * Drops the `autoplay` option the click-to-load player adds, so search engines see the plain
 * player.
 */
export function cleanEmbed(url: string): string {
  const out = new URL(url);
  out.searchParams.delete("autoplay");
  return out.href;
}

export function videoJsonLd(input: VideoJsonLdInput): JsonLd {
  const { site, url } = input;
  const video: Node = {
    "@id": videoId(site, input.id),
    "@type": "VideoObject",
    name: input.title,
    description: input.summary ?? input.title,
    url,
    inLanguage: input.locale,
    uploadDate: input.date,
    duration: input.duration ? isoDuration(input.duration) : undefined,
    thumbnailUrl: input.thumbnail,
    embedUrl: input.embed ? cleanEmbed(input.embed) : undefined,
    sameAs: input.watch,
    about: one(refs(input.about.map((id) => entityId(site, id)))),
    mentions: one(refs(input.mentions.map((id) => entityId(site, id)))),
    mainEntityOfPage: url,
    isPartOf: { "@id": websiteId(site) },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [compact(video), website(site, input.siteName)],
  };
}

export function jsonLdScript(doc: JsonLd): string {
  return JSON.stringify(doc).replace(/</g, "\\u003c");
}
