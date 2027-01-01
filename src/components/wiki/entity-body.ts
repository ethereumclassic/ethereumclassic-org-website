import { escapeText } from "../../html";

const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&nbsp;": " ",
};

const decode = (html: string): string => html.replace(/&[#\w]+;/g, (e) => entities[e] ?? e);
const fold = (text: string): string => text.toLocaleLowerCase().replace(/\s+/g, " ").trim();

export function dropSummary(html: string, summary: string | undefined): string {
  if (!summary) return html;
  const match = html.match(/^(\s*)<p>([^<]*)(<|<\/p>)/);
  if (!match) return html;
  const [, lead = "", text = ""] = match;
  const plain = decode(text);
  const want = fold(summary);
  const end = html.indexOf("</p>");
  if (fold(plain) === want && end === lead.length + 3 + text.length) {
    return lead + html.slice(end + 4).replace(/^\s+/, "");
  }
  if (!fold(plain).startsWith(want)) return html;
  let used = 0;
  let i = 0;
  const target = summary.replace(/\s+/g, " ").trim();
  while (i < plain.length && used < target.length) {
    if (/\s/.test(plain[i] ?? "")) {
      while (/\s/.test(plain[i] ?? "")) i++;
      used++;
      continue;
    }
    i++;
    used++;
  }
  const rest = plain.slice(i).replace(/^\s+/, "");
  if (!rest || !/^[\p{Lu}\p{N}"'(]/u.test(rest)) return html;
  return `${lead}<p>${escapeText(rest)}${html.slice(lead.length + 3 + text.length)}`;
}

export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/(\*\*|__|\*|_|`)(.+?)\1/g, "$2")
    .replace(/\s+/g, " ")
    .trim();
}
