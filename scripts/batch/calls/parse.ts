import { splitFrontmatter } from "../../../src/loaders/frontmatter";

export interface CallLink {
  text: string;
  url: string;
}

export interface Call {
  file: string;
  number: number;
  description: string;
  date: string;
  time?: string;
  youtube?: string;
  youtubeOffset?: number;
  location?: string;
  joinLink?: string;
  summary?: string;
  agendaSummary?: string;
  speakers: string[];
  links: CallLink[];
}

const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : typeof v === "number" ? String(v) : undefined;

const httpUrl = (v: unknown): string | undefined => {
  const text = str(v);
  return text && URL.canParse(text) && /^https?:$/.test(new URL(text).protocol) ? text : undefined;
};

export function callTime(value: unknown): string | undefined {
  const text = str(value);
  const m = text?.match(/^(\d{1,2}):?(\d{2})(?:\s*UTC)?$/i);
  if (!m) return undefined;
  const hours = Number(m[1]);
  const minutes = Number(m[2]);
  if (hours > 23 || minutes > 59) return undefined;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function keyPoints(body: string): string {
  const lines = body.split("\n");
  const start = lines.findIndex((line) => /^##\s+key points/i.test(line.trim()));
  if (start < 0) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => /^#{1,2}\s/.test(line));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

export function markdownLinks(text: string): CallLink[] {
  const out: CallLink[] = [];
  const seen = new Set<string>();
  for (const m of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
    const url = m[2] as string;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({ text: (m[1] as string).replace(/\*\*/g, "").trim(), url });
  }
  return out;
}

const names = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(str).filter((n): n is string => Boolean(n)) : [];

export function parseCall(text: string, file: string): Call | undefined {
  const { data, body } = splitFrontmatter(text, file);
  const number = Number(data.number);
  if (!Number.isInteger(number) || number < 1) return undefined;
  const date = str(data.date);
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${file}: no date`);
  const offset = Number(data.youtubeOffset);
  return {
    file,
    number,
    description: str(data.description) ?? `Call ${number}`,
    date,
    time: callTime(data.time),
    youtube: str(data.youtube),
    youtubeOffset: Number.isInteger(offset) && offset > 0 ? offset : undefined,
    location: str(data.location),
    joinLink: httpUrl(data.joinLink),
    summary: str(data.summary)?.replace(/\s+/g, " "),
    agendaSummary: str(data.agendaSummary),
    speakers: [...new Set([...names(data.hosts), ...names(data.roster)])],
    links: markdownLinks(keyPoints(body)),
  };
}
