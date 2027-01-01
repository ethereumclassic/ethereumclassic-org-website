import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parse } from "yaml";
import { recordKeys } from "../../../src/links/archive";
import { archiveSchema } from "../../../src/schemas/records";
import { parseJsonReply } from "../../lib/llm";
import { toYaml } from "../../lib/yaml-out";
import {
  type Context,
  englishLineIssues,
  type Issue,
  type Job,
  limitOption,
  option,
  sameJson,
} from "../job";
import { projectPath, readText, today, type WorkManifest, writeReport } from "../work";

export interface Citation {
  file: string;
  line: number;
  text: string;
}

export interface LinkItem {
  id: string;
  file: string;
  url: string;
  status: string;
  snapshot?: string;
  snapshotAt?: string;
  citedAt?: string;
  citing: Citation[];
  proposal?: string;
}

const writable = ["status", "since", "snapshot", "snapshotAt"];
const workable = ["dead", "rotted"];

async function weeklyCandidates(cwd: string): Promise<Map<string, string>> {
  const dir = join(resolve(cwd, process.env.NEOCLASSIC_LINKS_STATE ?? ".cache/links"), "weekly");
  const out = new Map<string, string>();
  let days: string[];
  try {
    days = (await readdir(dir)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  } catch {
    return out;
  }
  const newest = days.at(-1);
  if (!newest) return out;
  const text = await readText(join(dir, newest, "proposals.json"));
  if (!text) return out;
  const p = JSON.parse(text) as {
    moved?: { url: string; to: string }[];
    rotted?: { url: string; signal: string }[];
  };
  for (const m of p.moved ?? []) out.set(m.url, `weekly pass: moved to ${m.to}`);
  for (const r of p.rotted ?? []) out.set(r.url, `weekly pass: ${r.signal}`);
  return out;
}

async function listFiles(dir: string, out: string[] = []): Promise<string[]> {
  let entries: import("node:fs").Dirent[];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await listFiles(path, out);
    else if (/\.(md|ya?ml)$/.test(entry.name)) out.push(path);
  }
  return out;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const urlStart = "(?<![A-Za-z0-9/._~%:?#@!$&+=-])";
const urlEnd = "(?=[\\s)\\]}>\"'<|]|[.,;:!?](?:\\s|$)|$)";
const urlChars = "([^\\s)\\]}>\"'<]+)";

function urlPattern(urls: string[], flags: string): RegExp {
  const sorted = [...urls].sort((a, b) => b.length - a.length);
  return new RegExp(`${urlStart}(${sorted.map(escapeRe).join("|")})${urlEnd}`, flags);
}

export function citesUrl(text: string, url: string): boolean {
  return urlPattern([url], "").test(text);
}

export function swapUrl(text: string, from: string, to: string): string {
  return text.replace(urlPattern([from], "g"), () => to);
}

export function replacedUrls(
  before: string,
  now: string,
  from: string | string[],
): { from: string; to: string }[] | undefined {
  const froms = (Array.isArray(from) ? from : [from]).filter(Boolean);
  if (!froms.length) return undefined;
  const parts: string[] = [];
  const hits: string[] = [];
  let last = 0;
  for (const m of before.matchAll(urlPattern(froms, "g"))) {
    parts.push(before.slice(last, m.index));
    hits.push(m[1] ?? "");
    last = (m.index ?? 0) + m[0].length;
  }
  if (!hits.length) return undefined;
  parts.push(before.slice(last));
  const match = now.match(new RegExp(`^${parts.map(escapeRe).join(urlChars)}$`, "s"));
  if (!match) return undefined;
  return hits.map((f, i) => ({ from: f, to: match[i + 1] ?? "" }));
}

async function writeRecord(ctx: Context, item: LinkItem, update: Record<string, unknown>) {
  const path = resolve(ctx.cwd, item.file);
  const data = { ...(parse(await readFile(path, "utf8")) as Record<string, unknown>), ...update };
  const parsed = archiveSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "invalid record");
  const ordered: Record<string, unknown> = {};
  for (const key of recordKeys) if (data[key] !== undefined) ordered[key] = data[key];
  await writeFile(path, toYaml(ordered));
}

async function fetchPage(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
      headers: { "user-agent": "ethereumclassic.org link check" },
    });
    const text = (await response.text()).slice(0, 200_000);
    const title =
      text
        .match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
        ?.trim()
        .slice(0, 300) ?? "";
    const plain = text
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1500);
    return `HTTP ${response.status}, final address ${response.url.slice(0, 500)}\ntitle: ${title}\ntext: ${plain}`;
  } catch (error) {
    return `fetch failed: ${(error as Error).message}`;
  }
}

async function answers(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(10_000) });
    return response.ok;
  } catch {
    return false;
  }
}

export const links: Job<LinkItem> = {
  name: "links",
  description: "work dead and rotted links, moved targets, rot confirmations and false alarms",
  workName: () => "links",

  async prepare(ctx) {
    const limit = limitOption(ctx.options, 30);
    const archiveDir = join(ctx.root, "data/archive");
    const records: LinkItem[] = [];
    const since = option(ctx.options, "since");
    const proposed = await weeklyCandidates(ctx.cwd);
    for (const file of (await listFiles(archiveDir)).sort()) {
      const data = parse(await readFile(file, "utf8")) as Record<string, unknown>;
      const parsed = archiveSchema.safeParse(data);
      if (!parsed.success || parsed.data.origin === "manual") continue;
      const proposal = proposed.get(parsed.data.url);
      const down =
        workable.includes(parsed.data.status) && (!since || (parsed.data.since ?? "") >= since);
      if (!down && !proposal) continue;
      const name =
        file
          .split("/")
          .pop()
          ?.replace(/\.ya?ml$/, "") ?? file;
      records.push({
        id: name,
        file: projectPath(file, ctx.cwd),
        url: parsed.data.url,
        status: parsed.data.status,
        snapshot: parsed.data.snapshot,
        snapshotAt: parsed.data.snapshotAt,
        citedAt: parsed.data.citedAt,
        citing: [],
        ...(proposal ? { proposal } : {}),
      });
    }
    records.sort((a, b) => Number(Boolean(b.proposal)) - Number(Boolean(a.proposal)));
    const picked = records.slice(0, limit);
    if (picked.length) {
      const contentFiles = (await listFiles(ctx.root)).filter((f) => !f.startsWith(archiveDir));
      for (const file of contentFiles) {
        const text = await readFile(file, "utf8");
        for (const item of picked) {
          if (!citesUrl(text, item.url)) continue;
          text.split("\n").forEach((line, i) => {
            if (citesUrl(line, item.url)) {
              item.citing.push({
                file: projectPath(file, ctx.cwd),
                line: i + 1,
                text: line.trim().slice(0, 400),
              });
            }
          });
        }
      }
    }
    const lines = [
      "# links work list",
      "",
      `Follow agents/links.md. ${picked.length} records.`,
      "",
    ];
    for (const item of picked) {
      lines.push(
        `## ${item.url}`,
        "",
        `- record: ${item.file}`,
        `- status: ${item.status}`,
        `- snapshot: ${item.snapshot ? `${item.snapshot} (${item.snapshotAt ?? "date unknown"})` : "none"}`,
        ...(item.citedAt ? [`- first cited: ${item.citedAt}`] : []),
        ...(item.proposal ? [`- proposed by the ${item.proposal}`] : []),
        "- cited in:",
        ...(item.citing.length
          ? item.citing.map((c) => `  - ${c.file}:${c.line}: ${c.text}`)
          : ["  - nowhere in content/ any more"]),
        "",
      );
    }
    const allowed = new Set<string>();
    for (const item of picked) {
      allowed.add(item.file);
      for (const c of item.citing) allowed.add(c.file);
    }
    return { items: picked, allowed: [...allowed], readable: `${lines.join("\n")}\n` };
  },

  async check(ctx, manifest, changed) {
    const issues: Issue[] = [];
    const created = manifest.created.slice(0, 10);
    for (const item of manifest.items) {
      if (!changed.includes(item.file)) continue;
      const add = (message: string) => issues.push({ file: item.file, message });
      const text = await readText(resolve(ctx.cwd, item.file));
      if (text === null) {
        add("was deleted, archive records stay");
        continue;
      }
      const before = parse(manifest.allowed[item.file] ?? "") as Record<string, unknown>;
      const now = parse(text) as Record<string, unknown>;
      const parsed = archiveSchema.safeParse(now);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) add(`${issue.path.join(".")}: ${issue.message}`);
        continue;
      }
      for (const key of new Set([...Object.keys(before), ...Object.keys(now)])) {
        if (!writable.includes(key) && !sameJson(before[key], now[key])) {
          add(`changed "${key}", the job may only change ${writable.join(", ")}`);
        }
      }
      if (before.status !== now.status && (typeof now.since !== "string" || now.since < created)) {
        add(`changed status, so set since to the day of the change (${created} or later)`);
      }
      if (now.status === "blocked" || now.status === "unknown") {
        add(`status ${now.status} belongs to the daily check, not this job`);
      }
      if (before.pinned && !sameJson(before.snapshot, now.snapshot)) {
        add("the record is pinned, a review chose its capture, so its snapshot stays");
      }
      if (typeof now.snapshot === "string" && !sameJson(before.snapshot, now.snapshot)) {
        const host = new URL(item.url).host;
        if (
          !now.snapshot.startsWith("https://web.archive.org/web/") ||
          !now.snapshot.includes(host)
        ) {
          add("snapshot must be a web.archive.org capture of the same address");
        }
      }
    }
    const citingFiles = new Set(manifest.items.flatMap((i) => i.citing.map((c) => c.file)));
    for (const file of citingFiles) {
      if (!changed.includes(file)) continue;
      const add = (message: string) => issues.push({ file, message });
      const before = manifest.allowed[file] ?? "";
      const now = await readText(resolve(ctx.cwd, file));
      if (now === null) {
        add("was deleted");
        continue;
      }
      const urls = manifest.items
        .filter((i) => i.citing.some((c) => c.file === file))
        .map((i) => i.url);
      const swaps = replacedUrls(before, now, urls);
      if (!swaps) {
        add("changed more than the address of a worked link");
        continue;
      }
      for (const url of urls) {
        const fresh = swaps.filter((s) => s.from === url && s.to !== url).map((s) => s.to);
        if (fresh.some((u) => !/^https?:\/\/[^/\s]+/.test(u))) {
          add(`replaces ${url} with something that is not an address`);
        } else if (new Set(fresh).size > 1) {
          add(`replaces ${url} with several different addresses, use one`);
        }
      }
    }
    return issues;
  },

  group(manifest, file) {
    const item = manifest.items.find(
      (i) => i.file === file || i.citing.some((c) => c.file === file),
    );
    return item ? [item.file, ...new Set(item.citing.map((c) => c.file))] : [file];
  },

  async api(ctx, manifest, llm) {
    const brief = (await readText(resolve(ctx.cwd, "agents/links.md"))) ?? "";
    const system = [
      "You run the weekly links job for ethereumclassic.org. The brief follows.",
      "Answer with JSON only.",
      "",
      brief,
    ].join("\n");
    const report: string[] = [];
    let changedCount = 0;
    for (const item of manifest.items) {
      const page = await fetchPage(item.url);
      const prompt = [
        "Decide what to do with this link. Reply with one of",
        '{"action": "moved", "url": "<new address>", "reason": "<one line>"}',
        '{"action": "rotted", "reason": "<one line>"}',
        '{"action": "alive", "reason": "<one line>"}',
        '{"action": "keep", "reason": "<one line>"}',
        "",
        JSON.stringify(
          {
            url: item.url,
            status: item.status,
            snapshot: item.snapshot,
            citedAt: item.citedAt,
            proposal: item.proposal?.slice(0, 1000),
            citing: item.citing.slice(0, 20),
          },
          null,
          2,
        ),
        "",
        "What the address returns now:",
        page,
      ].join("\n");
      try {
        const reply = parseJsonReply(await llm.complete({ system, prompt })) as {
          action?: string;
          url?: string;
          reason?: string;
        };
        const reason = (reply.reason ?? "").trim();
        if (englishLineIssues(reason).length) throw new Error(`unusable reason "${reason}"`);
        if (reply.action === "moved" && reply.url) {
          if (!(await answers(reply.url))) throw new Error(`${reply.url} does not answer`);
          for (const file of new Set(item.citing.map((c) => c.file))) {
            const path = resolve(ctx.cwd, file);
            const text = await readFile(path, "utf8");
            await writeFile(path, swapUrl(text, item.url, reply.url));
          }
          report.push(`- ${item.url} moved to ${reply.url}. ${reason}`);
          changedCount++;
        } else if (reply.action === "rotted" || reply.action === "alive") {
          if (reply.action !== item.status) {
            await writeRecord(ctx, item, { status: reply.action, since: today() });
            changedCount++;
          }
          report.push(`- ${item.url} is ${reply.action}. ${reason}`);
        } else {
          report.push(`- ${item.url} kept as ${item.status}. ${reason}`);
        }
      } catch (error) {
        ctx.log(`links: ${item.url} failed, ${(error as Error).message}`);
      }
    }
    const file = await writeReport(
      ctx.cwd,
      "links.md",
      `# Link Pass ${today()}\n\n${report.join("\n")}\n`,
    );
    return `links: ${changedCount} changes over ${manifest.items.length} records, reasons in ${file}, ${llm.calls()} model calls`;
  },

  async offline(ctx, manifest) {
    const file = await writeReport(ctx.cwd, "links.md", deadLinkIssue(manifest));
    return `links: no model, ${manifest.items.length} dead or rotted links listed for an issue in ${file}`;
  },
};

export function deadLinkIssue(manifest: WorkManifest<LinkItem>): string {
  const lines = [`# Dead Links, ${manifest.created.slice(0, 10)}`, ""];
  if (!manifest.items.length) lines.push("No dead or rotted links this week.");
  for (const item of manifest.items) {
    lines.push(
      `- ${item.url} (${item.status})`,
      `  - snapshot: ${item.snapshot ? `${item.snapshot}` : "none, the link needs a replacement source"}`,
      ...item.citing.map((c) => `  - cited in ${c.file}:${c.line}`),
    );
  }
  return `${lines.join("\n")}\n`;
}
