// The property table follows each schema.org page's domainIncludes. Google's required fields come
// from developers.google.com/search/docs/appearance/structured-data.

type Node = Record<string, unknown>;

const parents: Record<string, string> = {
  CreativeWork: "Thing",
  Intangible: "Thing",
  Organization: "Thing",
  Person: "Thing",
  Event: "Thing",
  Place: "Thing",
  WebSite: "CreativeWork",
  WebPage: "CreativeWork",
  ProfilePage: "WebPage",
  FAQPage: "WebPage",
  CollectionPage: "WebPage",
  Article: "CreativeWork",
  SocialMediaPosting: "Article",
  BlogPosting: "SocialMediaPosting",
  NewsArticle: "Article",
  TechArticle: "Article",
  HowTo: "CreativeWork",
  Dataset: "CreativeWork",
  CreativeWorkSeries: "CreativeWork",
  SoftwareApplication: "CreativeWork",
  SoftwareSourceCode: "CreativeWork",
  MediaObject: "CreativeWork",
  VideoObject: "MediaObject",
  ImageObject: "MediaObject",
  Comment: "CreativeWork",
  Question: "Comment",
  Answer: "Comment",
  DefinedTerm: "Intangible",
  ItemList: "Intangible",
  BreadcrumbList: "ItemList",
  ListItem: "Intangible",
  VirtualLocation: "Intangible",
};

const properties: Record<string, readonly string[]> = {
  Thing: [
    "name",
    "alternateName",
    "description",
    "url",
    "sameAs",
    "image",
    "mainEntityOfPage",
    "subjectOf",
    "identifier",
  ],
  CreativeWork: [
    "about",
    "author",
    "dateCreated",
    "dateModified",
    "datePublished",
    "hasPart",
    "headline",
    "inLanguage",
    "isBasedOn",
    "isPartOf",
    "license",
    "mainEntity",
    "maintainer",
    "mentions",
    "position",
    "publisher",
    "thumbnailUrl",
    "version",
  ],
  Article: ["articleSection"],
  WebPage: ["breadcrumb"],
  MediaObject: ["embedUrl", "contentUrl", "duration", "uploadDate", "width", "height"],
  SoftwareApplication: ["applicationCategory", "operatingSystem", "softwareVersion", "offers"],
  SoftwareSourceCode: ["codeRepository", "programmingLanguage", "runtimePlatform"],
  Organization: ["logo", "member", "parentOrganization", "subOrganization", "founder"],
  Person: ["affiliation", "memberOf", "worksFor", "jobTitle", "performerIn"],
  Event: ["startDate", "endDate", "location", "performer", "eventAttendanceMode", "organizer"],
  Question: ["acceptedAnswer"],
  Comment: ["text"],
  ItemList: ["itemListElement"],
  ListItem: ["position", "item"],
  DefinedTerm: ["termCode", "inDefinedTermSet"],
};

const keywords = new Set(["@id", "@type", "@context"]);

export function lineage(type: string): string[] {
  const out = [type];
  let at = parents[type];
  while (at) {
    out.push(at);
    at = parents[at];
  }
  return out;
}

const typesOf = (node: Node): string[] => {
  const t = node["@type"];
  return Array.isArray(t) ? t.map(String) : typeof t === "string" ? [t] : [];
};

export function allows(types: readonly string[], property: string): boolean {
  return types.some((t) => lineage(t).some((l) => properties[l]?.includes(property)));
}

export interface Findings {
  errors: string[];
  notes: string[];
}

const present = (v: unknown) => v !== undefined && v !== null && v !== "";
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : present(v) ? [v] : []);
const isUrl = (v: unknown) => typeof v === "string" && /^https:\/\/[^\s]+$/.test(v);

function google(node: Node, types: string[], where: string, out: Findings): void {
  const need = (property: string, ok = present(node[property])) => {
    if (!ok) out.errors.push(`${where}: ${types.join("/")} needs ${property}`);
  };
  const is = (t: string) => types.some((x) => lineage(x).includes(t));
  if (types.includes("WebSite")) {
    need("name");
    need("url", isUrl(node.url));
  }
  if (types.includes("Organization") && node["@id"]?.toString().endsWith("/#organization")) {
    need("name");
    need("url", isUrl(node.url));
    need("logo");
  }
  if (types.includes("BreadcrumbList")) {
    const items = list(node.itemListElement) as Node[];
    need("itemListElement", items.length >= 2);
    items.forEach((item, i) => {
      if (item.position !== i + 1)
        out.errors.push(`${where}: crumb ${i + 1} has position ${item.position}`);
      if (!present(item.name)) out.errors.push(`${where}: crumb ${i + 1} has no name`);
      if (i < items.length - 1 && !isUrl(item.item))
        out.errors.push(`${where}: crumb ${i + 1} has no item address`);
    });
  }
  if (types.includes("BlogPosting") || types.includes("NewsArticle")) {
    need("headline");
    need("datePublished");
    need("dateModified");
    need("image", isUrl(node.image));
    for (const author of list(node.author) as Node[]) {
      if (!present(author.name)) out.errors.push(`${where}: an author has no name`);
      if (!["Person", "Organization"].includes(String(author["@type"])))
        out.errors.push(`${where}: an author is not a Person or Organization`);
    }
    if (!present(node.author)) out.notes.push(`${where}: article has no author`);
  }
  if (types.includes("VideoObject")) {
    need("name");
    need("thumbnailUrl");
    need("uploadDate");
    if (typeof node.embedUrl === "string" && /[?&]autoplay=/.test(node.embedUrl))
      out.errors.push(`${where}: embedUrl carries autoplay`);
  }
  if (types.includes("ProfilePage")) need("mainEntity");
  if (types.includes("FAQPage")) {
    const questions = [node.mainEntity].flat().filter(Boolean) as Node[];
    need(
      "mainEntity",
      questions.length > 0 &&
        questions.every(
          (q) => present(q.name) && present((q.acceptedAnswer as Node | undefined)?.text),
        ),
    );
  }
  if (types.includes("SoftwareApplication")) {
    // Google wants offers.price and a rating or review. No listing carries either, and inventing
    // them is worse than no rich result.
    if (!present(node.offers) || !(present(node.aggregateRating) || present(node.review)))
      out.notes.push(`${where}: SoftwareApplication has no offers and rating, no rich result`);
  }
  if (is("Event") && !present(node.location)) {
    out.notes.push(`${where}: Event has no location, no rich result`);
  }
}

export function checkJsonLd(doc: unknown, where = "page"): Findings {
  const out: Findings = { errors: [], notes: [] };
  const d = doc as { "@context"?: unknown; "@graph"?: unknown };
  if (d?.["@context"] !== "https://schema.org")
    out.errors.push(`${where}: @context is not schema.org`);
  const nodes = Array.isArray(d?.["@graph"]) ? (d["@graph"] as Node[]) : [];
  if (nodes.length === 0) out.errors.push(`${where}: empty @graph`);
  const ids = new Set<string>();
  const walk = (node: Node, path: string) => {
    const types = typesOf(node);
    for (const type of types) {
      if (!(type in parents) && type !== "Thing") out.errors.push(`${path}: unknown type ${type}`);
    }
    for (const [key, value] of Object.entries(node)) {
      if (keywords.has(key)) continue;
      if (types.length > 0 && !allows(types, key))
        out.errors.push(`${path}: ${types.join("/")} has no property ${key}`);
      for (const child of list(value)) {
        if (child && typeof child === "object" && "@type" in (child as Node))
          walk(child as Node, `${path}.${key}`);
      }
    }
    if (types.length > 0) google(node, types, path, out);
  };
  for (const node of nodes) {
    const id = node["@id"];
    const path = `${where} ${typeof id === "string" ? id : typesOf(node).join("/")}`;
    if (typeof id === "string") {
      if (ids.has(id)) out.errors.push(`${where}: @id ${id} twice`);
      ids.add(id);
    }
    walk(node, path);
  }
  return out;
}
