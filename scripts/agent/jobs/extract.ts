import { readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parse, stringify } from "yaml";
import type { ContentIndex } from "../../../src/graph/index-scan";
import { splitFrontmatter } from "../../../src/loaders/frontmatter";
import { findWikilinks, mapWikilinks } from "../../../src/loaders/wikilink-syntax";
import { postSchema } from "../../../src/schemas/blog";
import { isEntityType } from "../../../src/schemas/entity-types";
import { plainImage } from "../../../src/schemas/fields";
import { parseJsonReply } from "../../lib/llm";
import { markdownFile } from "../../lib/yaml-out";
import {
  englishLineIssues,
  type Issue,
  type Job,
  limitOption,
  listOption,
  option,
  sameJson,
} from "../job";
import { buildMatcher, catalogue, isTaggable, type NameMatch } from "../names";
import { outDir, projectPath, readText, writeReport } from "../work";

export interface PostItem {
  id: string;
  file: string;
  title: string;
  date: string;
  matches: NameMatch[];
}

export interface Candidate {
  name: string;
  type: string;
  reason: string;
  posts?: string[];
}

const writable = ["about", "mentions"];
export const candidatesFile = "extract-candidates.yaml";

export function unwrapLinks(body: string, index: ContentIndex): string {
  return mapWikilinks(
    body,
    (link) => link.text ?? index.entries.get(link.id)?.titles.en ?? link.id,
  );
}

export function candidateIssues(candidates: unknown, index: ContentIndex): string[] {
  const out: string[] = [];
  if (candidates === null || candidates === undefined) return out;
  if (!Array.isArray(candidates)) return ["must be a YAML list"];
  candidates.forEach((raw, i) => {
    const c = raw as Partial<Candidate>;
    const at = `candidate ${i + 1}${c?.name ? ` "${c.name}"` : ""}`;
    if (typeof c?.name !== "string" || !c.name.trim()) {
      out.push(`${at}: needs a name`);
      return;
    }
    const owners = index.names.get(c.name.trim().toLowerCase());
    if (owners?.length) out.push(`${at}: already an entity (${owners.join(", ")}), use that id`);
    const id = c.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (index.entries.has(id)) out.push(`${at}: the id "${id}" exists, use it`);
    if (typeof c.type !== "string" || !isEntityType(c.type))
      out.push(`${at}: type must be an entity type`);
    for (const problem of englishLineIssues(typeof c.reason === "string" ? c.reason : "")) {
      out.push(`${at}: reason ${problem}`);
    }
  });
  return out;
}

export const extract: Job<PostItem> = {
  name: "extract",
  description: "propose about, mentions, [[links]] and new entities for blog posts",
  workName: () => "extract",

  async prepare(ctx) {
    const ids = listOption(ctx.options, "ids");
    const since = option(ctx.options, "since");
    const limit = limitOption(ctx.options, 10);
    const match = buildMatcher(ctx.index);
    const items: PostItem[] = [];
    for (const record of ctx.index.records.values()) {
      if (record.collection !== "blog") continue;
      if (ids.length && !ids.includes(record.id)) continue;
      if (since && (record.date ?? "") < since) continue;
      const text = await readFile(resolve(ctx.cwd, record.file), "utf8");
      const { data, body } = splitFrontmatter(text, record.file);
      const done = Array.isArray(data.about) && data.about.length > 0;
      if (!ids.length && done) continue;
      const title = record.titles.en ?? record.id;
      items.push({
        id: record.id,
        file: record.file,
        title,
        date: record.date ?? "",
        matches: match(`${title}\n${unwrapLinks(body, ctx.index)}`),
      });
    }
    const missing = ids.filter((id) => !items.some((i) => i.id === id));
    if (missing.length) throw new Error(`no post ${missing.join(", ")}`);
    items.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    const picked = items.slice(0, limit);
    const lines = [
      "# extract work list",
      "",
      `Follow agents/extract.md. Entity ids are in entities.tsv beside this file. Candidates go in ${projectPath(join(outDir(ctx.cwd), candidatesFile), ctx.cwd)}. ${picked.length} posts.`,
      "",
    ];
    for (const item of picked) {
      lines.push(
        `## ${item.id}`,
        "",
        `- file: ${item.file}`,
        `- title: ${item.title}`,
        `- date: ${item.date}`,
        `- names found: ${item.matches.length ? item.matches.map((m) => `${m.id} (${m.name})`).join(", ") : "none"}`,
        "",
      );
    }
    // A candidates file left from an earlier run is cleared and listed as allowed, so the check
    // judges only this run's file and --drop-failed can remove it.
    const candidates = join(outDir(ctx.cwd), candidatesFile);
    await rm(candidates, { force: true });
    return {
      items: picked,
      allowed: [...picked.map((i) => i.file), projectPath(candidates, ctx.cwd)],
      readable: `${lines.join("\n")}\n`,
      extras: { "entities.tsv": catalogue(ctx.index) },
    };
  },

  async check(ctx, manifest, changed) {
    const issues: Issue[] = [];
    for (const item of manifest.items) {
      if (!changed.includes(item.file)) continue;
      const add = (message: string) => issues.push({ file: item.file, message });
      const text = await readText(resolve(ctx.cwd, item.file));
      if (text === null) {
        add("was deleted");
        continue;
      }
      const before = splitFrontmatter(manifest.allowed[item.file] ?? "", item.file);
      let now: ReturnType<typeof splitFrontmatter>;
      try {
        now = splitFrontmatter(text, item.file);
      } catch (error) {
        add((error as Error).message);
        continue;
      }
      for (const key of new Set([...Object.keys(before.data), ...Object.keys(now.data)])) {
        if (!writable.includes(key) && !sameJson(before.data[key], now.data[key])) {
          add(`changed "${key}", the job may only set ${writable.join(" and ")} and add [[links]]`);
        }
      }
      const parsed = postSchema(plainImage).safeParse(now.data);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) add(`${issue.path.join(".")}: ${issue.message}`);
        continue;
      }
      const { about, mentions } = parsed.data;
      for (const [field, ids] of [
        ["about", about],
        ["mentions", mentions],
      ] as const) {
        if (new Set(ids).size !== ids.length) add(`${field} repeats an id`);
        for (const id of ids) {
          if (!ctx.index.entries.has(id)) add(`${field}: "${id}" is not an entity id`);
          else if (!isTaggable(ctx.index, id))
            add(
              `${field}: "${id}" is a ${ctx.index.entries.get(id)?.type}, pick what the post is about`,
            );
        }
      }
      for (const id of about)
        if (mentions.includes(id)) add(`"${id}" is in both about and mentions, keep it in about`);
      if (unwrapLinks(before.body, ctx.index) !== unwrapLinks(now.body, ctx.index)) {
        add("changes the body text, the job may only wrap existing words in [[id|words]]");
      }
      const count = (body: string) => {
        const out = new Map<string, number>();
        for (const link of findWikilinks(body)) out.set(link.id, (out.get(link.id) ?? 0) + 1);
        return out;
      };
      const was = count(before.body);
      for (const [id, n] of count(now.body)) {
        if (!ctx.index.entries.has(id)) add(`links to [[${id}]], which is not an entity`);
        if (n - (was.get(id) ?? 0) > 1)
          add(`adds ${n - (was.get(id) ?? 0)} links to ${id}, link the first mention only`);
      }
    }
    const candidatesPath = join(outDir(ctx.cwd), candidatesFile);
    const candidatesText = await readText(candidatesPath);
    if (candidatesText !== null) {
      const file = projectPath(candidatesPath, ctx.cwd);
      try {
        for (const message of candidateIssues(parse(candidatesText), ctx.index))
          issues.push({ file, message });
      } catch (error) {
        issues.push({ file, message: `is not valid YAML, ${(error as Error).message}` });
      }
    }
    return issues;
  },

  group: (_manifest, file) => [file],

  async api(ctx, manifest, llm) {
    const brief = (await readText(resolve(ctx.cwd, "agents/extract.md"))) ?? "";
    const system = [
      "You run the extract job for ethereumclassic.org. The brief follows, then the entity catalogue.",
      "Answer with JSON only.",
      "",
      brief,
      "",
      "## Entity Catalogue (id, type, title, aliases)",
      "",
      catalogue(ctx.index),
    ].join("\n");
    const candidates: Candidate[] = [];
    let written = 0;
    for (const item of manifest.items) {
      const path = resolve(ctx.cwd, item.file);
      const { data, body } = splitFrontmatter(await readFile(path, "utf8"), item.file);
      const prompt = [
        "Reply with",
        '{"about": [ids], "mentions": [ids], "links": [{"id": "<id>", "text": "<exact words in the body>"}], "candidates": [{"name": "...", "type": "...", "reason": "<one line>"}]}',
        "",
        `Title: ${item.title}`,
        `Names found by matching: ${item.matches.map((m) => m.id).join(", ") || "none"}`,
        "",
        body,
      ].join("\n");
      try {
        const reply = parseJsonReply(await llm.complete({ system, prompt })) as {
          about?: string[];
          mentions?: string[];
          links?: { id?: string; text?: string }[];
          candidates?: Candidate[];
        };
        let next = body;
        for (const link of reply.links ?? []) {
          if (!link.id || !link.text || !ctx.index.entries.has(link.id)) continue;
          next = linkFirst(next, link.text, link.id);
        }
        const update = {
          ...data,
          about: reply.about ?? data.about ?? [],
          mentions: reply.mentions ?? data.mentions ?? [],
        };
        await writeFile(path, markdownFile("post", update, next, item.file));
        for (const c of reply.candidates ?? []) candidates.push({ ...c, posts: [item.id] });
        written++;
      } catch (error) {
        ctx.log(`extract: ${item.id} failed, ${(error as Error).message}`);
      }
    }
    const fresh = candidates.filter((c) => !candidateIssues([c], ctx.index).length);
    await writeReport(ctx.cwd, candidatesFile, fresh.length ? stringify(fresh) : "[]\n");
    return `extract: ${written} posts proposed, ${fresh.length} new entity candidates, ${llm.calls()} model calls`;
  },

  async offline(ctx, manifest) {
    const lines = [
      "# Names Found in Posts",
      "",
      "No model is configured, so no post was changed. These are the entities whose names appear in each post, for a person to pick about and mentions from.",
      "",
    ];
    for (const item of manifest.items) {
      lines.push(
        `- ${item.file}: ${item.matches.length ? item.matches.map((m) => m.id).join(", ") : "no names found"}`,
      );
    }
    const file = await writeReport(ctx.cwd, "extract.md", `${lines.join("\n")}\n`);
    return `extract: no model, names for ${manifest.items.length} posts listed in ${file}`;
  },
};

export function linkFirst(body: string, text: string, id: string): string {
  let done = false;
  let fence: string | undefined;
  return body
    .split("\n")
    .map((line) => {
      const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
      if (marker) {
        if (!fence) fence = marker;
        else if (marker.startsWith(fence)) fence = undefined;
        return line;
      }
      if (done || fence || /^\s*(#|::)/.test(line)) return line;
      const guarded = /(`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|<[^>]+>)/g;
      const parts = line.split(guarded);
      for (let i = 0; i < parts.length; i += 2) {
        const part = parts[i] ?? "";
        const at = part.search(
          new RegExp(
            `(?<![\\p{L}\\p{N}])${text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`,
            "u",
          ),
        );
        if (at === -1) continue;
        parts[i] = `${part.slice(0, at)}[[${id}|${text}]]${part.slice(at + text.length)}`;
        done = true;
        break;
      }
      return parts.join("");
    })
    .join("\n");
}
