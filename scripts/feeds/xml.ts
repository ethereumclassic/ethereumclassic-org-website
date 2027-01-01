const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] === "#") {
      const code =
        name[1] === "x" || name[1] === "X"
          ? Number.parseInt(name.slice(2), 16)
          : Number.parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    return entities[name.toLowerCase()] ?? whole;
  });
}

function innerText(raw: string): string {
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return (cdata ? (cdata[1] as string) : decodeEntities(raw)).trim();
}

const escapeName = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function childText(xml: string, name: string): string | undefined {
  const m = xml.match(
    new RegExp(`<${escapeName(name)}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapeName(name)}>`),
  );
  return m ? innerText(m[1] as string) : undefined;
}

export function childAttr(xml: string, name: string, attr: string): string | undefined {
  for (const m of xml.matchAll(new RegExp(`<${escapeName(name)}\\s([^>]*?)/?>`, "g"))) {
    const value = (m[1] as string).match(new RegExp(`(?:^|\\s)${escapeName(attr)}="([^"]*)"`))?.[1];
    if (value !== undefined) return decodeEntities(value);
  }
  return undefined;
}

export function feedEntries(xml: string): string[] {
  const atom = [...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/g)].map((m) => m[0]);
  if (atom.length) return atom;
  return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/g)].map((m) => m[0]);
}

export function entryLink(entry: string): string | undefined {
  for (const m of entry.matchAll(/<link\s([^>]*?)\/?>/g)) {
    const attrs = m[1] as string;
    const href = attrs.match(/(?:^|\s)href="([^"]*)"/)?.[1];
    const rel = attrs.match(/(?:^|\s)rel="([^"]*)"/)?.[1];
    if (href && (!rel || rel === "alternate")) return decodeEntities(href);
  }
  const text = childText(entry, "link");
  return text || undefined;
}

export function feedHead(xml: string): string {
  const cut = xml.search(/<entry\b|<item\b/);
  return cut < 0 ? xml : xml.slice(0, cut);
}

export function isoDay(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const time = Date.parse(value);
  return Number.isNaN(time) ? undefined : new Date(time).toISOString().slice(0, 10);
}

export function plainText(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}
