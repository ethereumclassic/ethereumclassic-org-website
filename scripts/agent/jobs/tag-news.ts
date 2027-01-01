import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parse } from "yaml";
import { listDataFiles } from "../../../src/loaders/folder";
import { hiddenSchema, newsSchema } from "../../../src/schemas/records";
import { parseJsonReply } from "../../lib/llm";
import { yamlFile } from "../../lib/yaml-out";
import {
  type Context,
  englishLineIssues,
  type Issue,
  type Job,
  limitOption,
  listOption,
  option,
  sameJson,
} from "../job";
import { buildMatcher, catalogue, isTaggable, type NameMatch } from "../names";
import { projectPath, readText, today, type WorkManifest, writeReport } from "../work";

export interface NewsItem {
  id: string;
  file: string;
  hidden: string;
  title: string;
  url: string;
  date: string;
  publisher?: string;
  tags: string[];
  matches: NameMatch[];
}

const writable = ["about", "summary"];
const maxAbout = 3;

/** The feeds the daily batch publishes unread. Their items need no tags and are never hidden. */
async function trustedSources(root: string): Promise<Set<string>> {
  const files = await listDataFiles(join(root, "feeds/sources"), [".yaml", ".yml"]);
  const trusted = new Set<string>();
  for (const { name, path } of files) {
    if (readYaml(await readFile(path, "utf8")).trusted === true) {
      trusted.add(name.replace(/\.ya?ml$/, ""));
    }
  }
  return trusted;
}

const readYaml = (text: string) => (parse(text) ?? {}) as Record<string, unknown>;

async function writeItem(ctx: Context, item: NewsItem, update: Record<string, unknown>) {
  const path = resolve(ctx.cwd, item.file);
  const data = { ...readYaml(await readFile(path, "utf8")), ...update };
  await writeFile(path, yamlFile("news", data, item.file));
}

export const tagNews: Job<NewsItem> = {
  name: "tag-news",
  description: "tag news links with entity ids and a one-line summary",
  workName: () => "tag-news",

  async prepare(ctx) {
    const ids = listOption(ctx.options, "ids");
    const since = option(ctx.options, "since");
    const limit = limitOption(ctx.options, 20);
    const match = buildMatcher(ctx.index);
    const records = [...ctx.index.records.values()].filter((r) => r.collection === "news");
    const trusted = await trustedSources(ctx.root);
    const items: NewsItem[] = [];
    for (const record of records) {
      if (ids.length && !ids.includes(record.id)) continue;
      const data = readYaml(await readFile(resolve(ctx.cwd, record.file), "utf8"));
      const untagged = !(Array.isArray(data.about) && data.about.length) && !data.summary;
      if (!ids.length && (!untagged || record.status !== "published")) continue;
      if (!ids.length && trusted.has(String(data.source))) continue;
      if (since && (record.date ?? "") < since) continue;
      const title = record.titles.en ?? record.id;
      items.push({
        id: record.id,
        file: record.file,
        hidden: `${projectPath(ctx.root, ctx.cwd)}/feeds/hidden/${record.id}.yaml`,
        title,
        url: record.url ?? "",
        date: record.date ?? "",
        publisher: record.source,
        tags: record.tags,
        matches: match(title),
      });
    }
    const missing = ids.filter((id) => !items.some((item) => item.id === id));
    if (missing.length) throw new Error(`no news item ${missing.join(", ")}`);
    items.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    const picked = items.slice(0, limit);
    const lines = [
      "# tag-news work list",
      "",
      `Follow agents/tag-news.md. Entity ids are in entities.tsv beside this file (id, type, title, aliases). ${picked.length} items.`,
      "",
    ];
    for (const item of picked) {
      lines.push(
        `## ${item.id}`,
        "",
        `- file: ${item.file}`,
        `- title: ${item.title}`,
        `- url: ${item.url}`,
        `- date: ${item.date}`,
        ...(item.publisher ? [`- publisher: ${item.publisher}`] : []),
        ...(item.tags.length ? [`- tags: ${item.tags.join(", ")}`] : []),
        `- names in the title: ${item.matches.length ? item.matches.map((m) => `${m.id} (${m.name})`).join(", ") : "none"}`,
        `- to hide it instead: ${item.hidden}`,
        "",
      );
    }
    return {
      items: picked,
      allowed: picked.flatMap((item) => [item.file, item.hidden]),
      readable: `${lines.join("\n")}\n`,
      extras: { "entities.tsv": catalogue(ctx.index) },
    };
  },

  async check(ctx, manifest, changed) {
    const issues: Issue[] = [];
    for (const item of manifest.items) {
      if (changed.includes(item.file)) issues.push(...(await checkItem(ctx, manifest, item)));
      if (changed.includes(item.hidden)) issues.push(...(await checkHidden(ctx, item)));
    }
    return issues;
  },

  group(manifest, file) {
    const item = manifest.items.find((i) => i.file === file || i.hidden === file);
    return item ? [item.file, item.hidden] : [file];
  },

  async api(ctx, manifest, llm) {
    const brief = (await readText(resolve(ctx.cwd, "agents/tag-news.md"))) ?? "";
    const system = [
      "You run the tag-news job for ethereumclassic.org. The brief follows, then the entity catalogue.",
      "Answer with JSON only.",
      "",
      brief,
      "",
      "## Entity Catalogue (id, type, title, aliases)",
      "",
      catalogue(ctx.index),
    ].join("\n");
    let tagged = 0;
    let hidden = 0;
    let failed = 0;
    const batchSize = 10;
    for (let i = 0; i < manifest.items.length; i += batchSize) {
      const batch = manifest.items.slice(i, i + batchSize);
      const prompt = [
        "Tag these news items. Reply with a JSON array, one object per item:",
        '{"id": "<item id>", "about": ["<entity id>", ...], "summary": "<one line>"}',
        'or, for an item to hide, {"id": "<item id>", "hide": "<reason>"}.',
        "",
        JSON.stringify(
          batch.map(({ id, title, url, date, publisher, tags, matches }) => ({
            id,
            title,
            url,
            date,
            publisher,
            tags,
            namesInTitle: matches.map((m) => m.id),
          })),
          null,
          2,
        ),
      ].join("\n");
      let replies: unknown;
      try {
        replies = parseJsonReply(await llm.complete({ system, prompt }));
      } catch (error) {
        ctx.log(`tag-news: batch ${i / batchSize + 1} failed, ${(error as Error).message}`);
        failed += batch.length;
        continue;
      }
      for (const reply of Array.isArray(replies) ? replies : []) {
        const r = reply as { id?: string; about?: unknown; summary?: unknown; hide?: unknown };
        const item = batch.find((b) => b.id === r.id);
        if (!item) continue;
        try {
          if (typeof r.hide === "string" && r.hide.trim()) {
            const text = yamlHidden(item, r.hide.trim());
            await writeFile(resolve(ctx.cwd, item.hidden), text);
            hidden++;
          } else {
            const about = Array.isArray(r.about)
              ? r.about.filter((id): id is string => typeof id === "string")
              : [];
            const summary = typeof r.summary === "string" ? r.summary.trim() : undefined;
            await writeItem(ctx, item, { about, summary });
            tagged++;
          }
        } catch (error) {
          ctx.log(`tag-news: ${item.id} not written, ${(error as Error).message}`);
          failed++;
        }
      }
    }
    return `tag-news: ${tagged} tagged, ${hidden} proposed hidden, ${failed} failed, ${llm.calls()} model calls`;
  },

  async offline(ctx, manifest) {
    const lines = [
      "# Names Found in News Titles",
      "",
      "No model is configured, so no item was changed. These are the entities whose names appear in each title, for a person to tag from.",
      "",
    ];
    let named = 0;
    for (const item of manifest.items) {
      if (item.matches.length) named++;
      lines.push(
        `- ${item.file}: ${item.matches.length ? item.matches.map((m) => m.id).join(", ") : "no names found"}`,
      );
    }
    const file = await writeReport(ctx.cwd, "tag-news.md", `${lines.join("\n")}\n`);
    return `tag-news: no model, ${manifest.items.length} items stay untagged, names for ${named} listed in ${file}`;
  },
};

function yamlHidden(item: NewsItem, reason: string): string {
  const data = { item: item.id, reason, date: today(), by: "agent:tag-news" };
  const parsed = hiddenSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "invalid hidden entry");
  return `item: ${item.id}\nreason: ${JSON.stringify(reason)}\ndate: ${data.date}\nby: ${data.by}\n`;
}

async function checkItem(ctx: Context, manifest: WorkManifest<NewsItem>, item: NewsItem) {
  const issues: Issue[] = [];
  const add = (message: string) => issues.push({ file: item.file, message });
  const text = await readText(resolve(ctx.cwd, item.file));
  if (text === null) {
    add("was deleted, hide an item with a file in feeds/hidden/ instead");
    return issues;
  }
  let data: Record<string, unknown>;
  try {
    data = readYaml(text);
  } catch (error) {
    add(`is not valid YAML, ${(error as Error).message}`);
    return issues;
  }
  const original = readYaml(manifest.allowed[item.file] ?? "");
  const keys = new Set([...Object.keys(original), ...Object.keys(data)]);
  for (const key of keys) {
    if (!writable.includes(key) && !sameJson(original[key], data[key])) {
      add(`changed "${key}", the job may only set ${writable.join(" and ")}`);
    }
  }
  const parsed = newsSchema.safeParse(data);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) add(`${issue.path.join(".")}: ${issue.message}`);
    return issues;
  }
  const about = parsed.data.about;
  if (about.length > maxAbout) add(`about lists ${about.length} ids, keep it to ${maxAbout}`);
  if (new Set(about).size !== about.length) add("about repeats an id");
  for (const id of about) {
    if (!ctx.index.entries.has(id)) add(`about: "${id}" is not an entity id`);
    else if (!isTaggable(ctx.index, id))
      add(
        `about: "${id}" is a ${ctx.index.entries.get(id)?.type}, not something a news item is about`,
      );
  }
  const summary = parsed.data.summary;
  if (summary !== undefined) {
    for (const problem of englishLineIssues(summary)) add(`summary ${problem}`);
    if (summary.trim().toLowerCase() === item.title.trim().toLowerCase()) {
      add("summary repeats the title, say what the item reports");
    }
  }
  return issues;
}

async function checkHidden(ctx: Context, item: NewsItem): Promise<Issue[]> {
  const issues: Issue[] = [];
  const add = (message: string) => issues.push({ file: item.hidden, message });
  const text = await readText(resolve(ctx.cwd, item.hidden));
  if (text === null) return issues;
  let data: unknown;
  try {
    data = parse(text);
  } catch (error) {
    add(`is not valid YAML, ${(error as Error).message}`);
    return issues;
  }
  const parsed = hiddenSchema.safeParse(data);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) add(`${issue.path.join(".")}: ${issue.message}`);
    return issues;
  }
  if (parsed.data.item !== item.id) add(`item must be "${item.id}"`);
  for (const problem of englishLineIssues(parsed.data.reason)) add(`reason ${problem}`);
  return issues;
}
