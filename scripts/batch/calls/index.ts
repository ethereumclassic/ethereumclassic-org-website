import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import { markdownFile } from "../../lib/yaml-out";
import { type BatchContext, removePath, repoPath, today, writeIfChanged } from "../context";
import { LinkMap, type Speaker, SpeakerMap } from "./map";
import { type Call, parseCall } from "./parse";

export const callsRepo = "ethereumclassic/community-calls";
export const callsSite = "https://cc.ethereumclassic.org";
export const managedKey = "cc";

export const callId = (number: number) => `community-call-${number}`;

interface ContentsItem {
  name: string;
  path: string;
  sha: string;
  type: string;
  download_url: string | null;
}

export interface CallFile {
  path: string;
  text: string;
}

export interface CallSource {
  calls: CallFile[];
  speakers: Record<string, Speaker>;
  unchanged: boolean;
}

async function fromGitHub(ctx: BatchContext): Promise<CallSource> {
  const api = `https://api.github.com/repos/${callsRepo}/contents`;
  const list = await ctx.http.get(`${api}/calls`, {
    conditional: true,
    headers: { accept: "application/vnd.github+json" },
  });
  const speakersGot = await ctx.http.get(`${api}/speakers/speakers.yaml`, {
    conditional: true,
    headers: { accept: "application/vnd.github.raw" },
  });
  const items = (JSON.parse(list.body) as ContentsItem[]).filter(
    (item) => item.type === "file" && item.name.endsWith(".md"),
  );
  const blobDir = join(ctx.cacheDir, "cc-blobs");
  const calls: CallFile[] = [];
  for (const item of items) {
    const cached = join(blobDir, `${item.sha}.md`);
    let text = await readFile(cached, "utf8").catch(() => undefined);
    if (text === undefined) {
      if (!item.download_url) throw new Error(`${item.path} has no download address`);
      text = (await ctx.http.get(item.download_url)).body;
      await writeIfChanged(cached, text);
    }
    calls.push({ path: item.path, text });
  }
  return {
    calls,
    speakers: (parse(speakersGot.body) ?? {}) as Record<string, Speaker>,
    unchanged: list.cached && speakersGot.cached,
  };
}

export async function fromClone(dir: string): Promise<CallSource> {
  const names = (await readdir(join(dir, "calls"))).filter((n) => n.endsWith(".md")).sort();
  const calls = await Promise.all(
    names.map(async (name) => ({
      path: `calls/${name}`,
      text: await readFile(join(dir, "calls", name), "utf8"),
    })),
  );
  const speakers = parse(await readFile(join(dir, "speakers/speakers.yaml"), "utf8")) ?? {};
  return { calls, speakers: speakers as Record<string, Speaker>, unchanged: false };
}

export function callMarkdown(
  call: Call,
  speakers: string[],
  links: { entities: string[]; posts: { slug: string; title: string }[] },
  file: string,
  day: string,
): string {
  const canonical = `${callsSite}/calls/${call.number}`;
  const data: Record<string, unknown> = {
    title: `Community Call ${call.number}: ${call.description}`,
    summary: call.summary ?? call.description,
    aliases: [`Call ${call.number}`],
    status: call.summary ? "stable" : "draft",
    kind: "call",
    date: call.date,
    time: call.time,
    series: "community-calls",
    video: call.youtube
      ? { provider: "youtube", id: call.youtube, offset: call.youtubeOffset }
      : undefined,
    join: !call.youtube && call.date >= day ? call.joinLink : undefined,
    location: call.location,
    speakers,
    managed: managedKey,
    canonical,
  };
  const body = [
    `The key points, agenda and full transcript of this call are on [cc.ethereumclassic.org](${canonical}).`,
  ];
  if (call.agendaSummary) body.push("", `Topics: ${call.agendaSummary}.`.replace(/\.\.$/, "."));
  if (links.entities.length || links.posts.length) {
    body.push("", "## Linked From the Call", "");
    for (const id of links.entities) body.push(`- [[${id}]]`);
    for (const post of links.posts) body.push(`- [${post.title}](/blog/${post.slug}/)`);
  }
  return markdownFile("event", data, body.join("\n"), file);
}

export interface CallsOptions {
  clone?: string;
}

export async function runCalls(ctx: BatchContext, options: CallsOptions = {}): Promise<string> {
  const source = options.clone ? await fromClone(options.clone) : await fromGitHub(ctx);
  const scan = await ctx.scan();
  const speakerMap = new SpeakerMap(scan, source.speakers);
  const linkMap = new LinkMap(scan);
  const postTitles = new Map(
    scan.records.filter((r) => r.entry.kind === "post").map((r) => [r.entry.id, r.entry.titles.en]),
  );
  const eventsDir = join(ctx.content, "wiki", "events");
  const unmanaged = new Set(
    scan.entities.filter(({ entry }) => entry.managed !== managedKey).map(({ entry }) => entry.id),
  );
  const written = new Set<string>();
  const day = today(ctx.now);
  let changed = 0;
  const held = new Map<string, number[]>();
  const calls: Call[] = [];
  for (const file of source.calls) {
    const call = parseCall(file.text, file.path);
    if (call) calls.push(call);
  }
  const all = new Set(calls.map((c) => c.number));
  const numbers = new Map<number, string>();
  for (const call of calls.sort((a, b) => a.number - b.number)) {
    const twin = numbers.get(call.number);
    if (twin) throw new Error(`${call.file} and ${twin} both claim call ${call.number}`);
    numbers.set(call.number, call.file);
    const id = callId(call.number);
    if (unmanaged.has(id)) {
      ctx.report.held.push(
        `call ${call.number}: ${id} exists without managed: ${managedKey}, left as it is`,
      );
      continue;
    }
    const match = speakerMap.match(call.speakers);
    for (const name of match.unmatched) held.set(name, [...(held.get(name) ?? []), call.number]);
    const mapped = linkMap.map(call.links);
    for (const link of call.links) {
      const n = Number(
        link.url.match(/^https:\/\/cc\.ethereumclassic\.org\/calls\/(\d+)\/?$/)?.[1],
      );
      const other = callId(n);
      if (all.has(n) && n !== call.number && !mapped.entities.includes(other)) {
        mapped.entities.push(other);
      }
    }
    const path = join(eventsDir, id, "index.md");
    const text = callMarkdown(
      call,
      match.ids,
      {
        entities: mapped.entities.filter((e) => e !== id),
        posts: mapped.posts.map((slug) => ({ slug, title: postTitles.get(slug) ?? slug })),
      },
      repoPath(ctx, path),
      day,
    );
    if (await writeIfChanged(path, text)) changed++;
    written.add(id);
  }
  let removed = 0;
  for (const { entry } of scan.entities) {
    if (entry.type !== "event" || entry.managed !== managedKey || written.has(entry.id)) continue;
    await removePath(join(eventsDir, entry.id));
    removed++;
  }
  for (const [name, numbers] of [...held].sort(([a], [b]) => a.localeCompare(b))) {
    ctx.report.held.push(
      `speaker "${name}" (calls ${numbers.join(", ")}) matches no single person page, left off the calls`,
    );
  }
  const upcoming = calls.filter((c) => c.date >= day && !c.youtube).length;
  return `calls: ${calls.length} calls${source.unchanged ? " (upstream unchanged)" : ""}, ${changed} written, ${removed} removed, ${upcoming} upcoming without a recording, ${held.size} speakers held back`;
}
