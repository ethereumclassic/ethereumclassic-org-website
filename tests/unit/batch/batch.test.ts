import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { beforeAll, describe, expect, test } from "vitest";
import { parse } from "yaml";
import { lastBatchCommit } from "../../../scripts/batch/credits";
import { runMetrics } from "../../../scripts/batch/metrics";
import { runBatch } from "../../../scripts/batch/run";
import type { LiveDoc } from "../../../src/live/types";
import { copyFixture, workDir } from "../helpers";

const exec = promisify(execFile);
const git = async (cwd: string, ...args: string[]) =>
  (await exec("git", ["-C", cwd, ...args])).stdout.trim();

const now = new Date("2026-10-27T12:00:00Z");

const atom = (entries: string) =>
  `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015"><title>Feed</title>${entries}</feed>`;

const release = (tag: string, published: string, extra: Record<string, boolean> = {}) => ({
  tag_name: tag,
  html_url: `https://github.com/etclabscore/core-geth/releases/tag/${tag}`,
  draft: false,
  prerelease: false,
  published_at: published,
  ...extra,
});

const feeds: Record<string, string> = {
  "https://api.github.com/repos/etclabscore/core-geth/releases?per_page=100": JSON.stringify([
    release("v1.12.26", "2026-10-22T10:00:00Z", { draft: true }),
    release("v1.12.25", "2026-10-21T10:00:00Z", { prerelease: true }),
    release("v1.12.25-rc1", "2026-10-21T09:00:00Z"),
    release("v1.12.24", "2026-10-20T10:00:00Z"),
    release("v1.12.19", "2024-05-01T10:00:00Z"),
  ]),
  "https://www.reddit.com/r/EthereumClassic/.rss": atom(`
    <entry><title>An ETC article</title><published>2026-10-25T01:00:00+00:00</published><content type="html">&lt;a href=&quot;https://example.com/etc-news?utm_source=reddit&quot;&gt;[link]&lt;/a&gt;</content></entry>
    <entry><title>Spam</title><published>2026-10-25T02:00:00+00:00</published><content type="html">&lt;a href=&quot;https://example.org/spam&quot;&gt;[link]&lt;/a&gt;</content></entry>
    <entry><title>We've talked about it on the call, they've used ETC</title><published>2026-10-25T04:00:00+00:00</published><content type="html">&lt;a href=&quot;https://youtu.be/callvideo01?t=5&quot;&gt;[link]&lt;/a&gt;</content></entry>
    <entry><title>A question</title><published>2026-10-25T03:00:00+00:00</published><content type="html">&lt;a href=&quot;https://www.reddit.com/r/EthereumClassic/comments/x/&quot;&gt;[link]&lt;/a&gt;</content></entry>`),
  "https://www.youtube.com/feeds/videos.xml?channel_id=UCtest": atom(`
    <entry><yt:videoId>newvideo001</yt:videoId><title>A New Explainer</title><published>2026-10-26T09:00:00+00:00</published><author><name>ETC Channel</name></author></entry>
    <entry><yt:videoId>callvideo01</yt:videoId><title>Community Call 1</title><published>2026-10-02T09:00:00+00:00</published><author><name>ETC Channel</name></author></entry>
    <entry><yt:videoId>dQw4w9WgXcQ</yt:videoId><title>What is Ethereum Classic?</title><published>2026-10-01T09:00:00+00:00</published><author><name>ETC Channel</name></author></entry>`),
  "https://export.test/export?date=2026-10-26": JSON.stringify({
    date: "2026-10-26",
    pageViews: 1234,
    topPages: [{ path: "/", count: 600 }],
    topReferrers: [],
    topMissing: [{ path: "/old", count: 3 }],
    analytics: "ok",
    errors: [],
  }),
};

const requests: string[] = [];
const fakeFetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input);
  requests.push(url);
  const body = feeds[url];
  if (body === undefined) return new Response("not here", { status: 404 });
  if (url.startsWith("https://export.test/")) {
    const auth = new Headers(init?.headers).get("authorization");
    if (auth !== "Bearer s3cret") return new Response("{}", { status: 401 });
  }
  return new Response(body, { status: 200, headers: { etag: `"${body.length}"` } });
}) as typeof fetch;

const liveDoc: LiveDoc = {
  version: 1,
  generatedAt: now.toISOString(),
  failed: [],
  figures: {
    height: {
      value: 25_600_000,
      source: { id: "rpc:x", name: "x", url: "https://x" },
      fetchedAt: now.toISOString(),
    },
    hashrate: {
      value: 1.5e14,
      source: { id: "rpc:x", name: "x", url: "https://x" },
      fetchedAt: now.toISOString(),
    },
    supply: {
      value: 158_000_000,
      source: { id: "b", name: "b", url: "https://b" },
      fetchedAt: now.toISOString(),
      stale: true,
    },
  },
};

const call1 = `---
number: 1
description: First Call
date: 2026-10-01
time: "1400 UTC"
youtube: callvideo01
youtubeOffset: 12
location: Zoom
joinLink: https://zoom.example/j/1
summary: >-
  The first call, about
  Core-Geth.
hosts:
  - Jane
roster:
  - Jane
  - Bob
---

## Key Points Discussed

- A [Core-Geth release](https://github.com/etclabscore/core-geth/releases/tag/v1.12.24) shipped.
- The [launch post](https://ethereumclassic.org/blog/2026-10-27-hello-neoclassic) is up.
- See [Call 2](https://cc.ethereumclassic.org/calls/2) next.
- A [rogue fork](https://github.com/someone/core-geth/pull/1) was discussed.

## Agenda

- [Not a key point](https://github.com/etclabscore/core-geth)
`;

const call2 = `---
number: 2
description: Next Call
date: 2026-11-05
time: "1500 UTC"
location: Zoom
joinLink: https://zoom.example/j/2
hosts: [J. Doe]
---
`;

const special = `---
description: An Unnumbered Special
date: 2026-10-10
---
`;

async function setup() {
  const content = await copyFixture();
  const repo = join(content, "..");
  await writeFile(
    join(content, "feeds/sources/core-geth-releases.yaml"),
    "title: Core-Geth releases\nkind: github-releases\nrepo: etclabscore/core-geth\ntrusted: true\nabout: [core-geth]\nsince: 2026-01-01\n",
  );
  await writeFile(
    join(content, "feeds/sources/reddit.yaml"),
    "title: r/EthereumClassic\nkind: reddit\nurl: https://www.reddit.com/r/EthereumClassic/.rss\n",
  );
  await writeFile(
    join(content, "feeds/sources/youtube-test.yaml"),
    "title: A channel\nkind: youtube\nurl: https://www.youtube.com/feeds/videos.xml?channel_id=UCtest\ntrusted: true\ntarget: videos\n",
  );
  await writeFile(
    join(content, "news/2026-10-22-core-geth-main-rel-v1-released.yaml"),
    "title: Core-Geth main-rel-v1 released\nurl: https://github.com/etclabscore/core-geth/releases/tag/main-rel-v1\ndate: 2026-10-22\nstatus: published\nsource: core-geth-releases\npublisher: GitHub\nabout: [core-geth]\n",
  );
  await git(repo, "init", "-q", "-b", "main");
  await git(repo, "config", "user.name", "Batch Test");
  await git(repo, "config", "user.email", "batch@example.org");
  await git(repo, "add", "content");
  await git(repo, "commit", "-q", "-m", "fixture");
  const clone = await workDir("neoclassic-calls-");
  await mkdir(join(clone, "calls"), { recursive: true });
  await mkdir(join(clone, "speakers"), { recursive: true });
  await writeFile(join(clone, "calls/20261001_001.md"), call1);
  await writeFile(join(clone, "calls/20261105_002.md"), call2);
  await writeFile(join(clone, "calls/20261010_special.md"), special);
  await writeFile(
    join(clone, "speakers/speakers.yaml"),
    "jane:\n  displayName: Jane\n  aliases: [J. Doe]\nbob:\n  displayName: Bob\n",
  );
  return { repo, content, clone };
}

function options(repo: string, clone: string) {
  return {
    repo,
    now,
    commit: true,
    callsClone: clone,
    env: {
      NEOCLASSIC_EXPORT_SECRET: "s3cret",
      NEOCLASSIC_EXPORT_URL: "https://export.test/export",
    },
    http: { fetch: fakeFetch, retries: 0 },
    log: () => {},
    overrides: {
      metrics: (ctx: Parameters<typeof runMetrics>[0]) =>
        runMetrics(ctx, { collect: async () => liveDoc }),
    },
  };
}

describe("daily batch", () => {
  let repo: string;
  let content: string;
  let clone: string;
  let first: Awaited<ReturnType<typeof runBatch>>;

  beforeAll(async () => {
    ({ repo, content, clone } = await setup());
    first = await runBatch(options(repo, clone));
  }, 60_000);

  test("makes one commit with only bot paths in it", async () => {
    expect(first.report.failed).toEqual([]);
    expect(first.commit).toBeDefined();
    expect(await git(repo, "log", "-1", "--format=%s")).toMatch(
      /^Batch: \d+ files from the daily run$/,
    );
    expect(await git(repo, "log", "-1", "--format=%B")).toContain(
      `Batch-Base: ${await git(repo, "rev-parse", "HEAD~1")}`,
    );
    expect(await lastBatchCommit(repo)).toBe(await git(repo, "rev-parse", "HEAD~1"));
    const files = (await git(repo, "show", "--name-only", "--format=", "HEAD")).split("\n").sort();
    expect(files).toEqual([
      "content/data/metrics/2026-10.json",
      "content/data/traffic/2026-10-26.json",
      "content/news/2026-10-20-core-geth-v1-12-24-released.yaml",
      "content/news/2026-10-22-core-geth-main-rel-v1-released.yaml",
      "content/videos/2026-10-26-a-new-explainer.yaml",
      "content/wiki/events/community-call-1/index.md",
      "content/wiki/events/community-call-2/index.md",
    ]);
    expect(await git(repo, "status", "--porcelain", "content")).toBe("");
  });

  test("writes a call as a managed event with mapped speakers and links", async () => {
    const text = await readFile(join(content, "wiki/events/community-call-1/index.md"), "utf8");
    const fm = parse(text.split("---")[1] as string);
    expect(fm).toMatchObject({
      title: "Community Call 1: First Call",
      summary: "The first call, about Core-Geth.",
      kind: "call",
      date: "2026-10-01",
      time: "14:00",
      series: "community-calls",
      video: { provider: "youtube", id: "callvideo01", offset: 12 },
      speakers: ["jane-doe"],
      managed: "cc",
      canonical: "https://cc.ethereumclassic.org/calls/1",
    });
    expect(text).toContain("## Linked From the Call\n\n- [[core-geth]]\n- [[community-call-2]]\n");
    expect(text).toContain("- [Hello NeoClassic](/blog/2026-10-27-hello-neoclassic/)");
    expect(text).not.toContain("someone");
    expect(first.report.held).toEqual([
      'speaker "Bob" (calls 1) matches no single person page, left off the calls',
    ]);
    const next = await readFile(join(content, "wiki/events/community-call-2/index.md"), "utf8");
    expect(next).toContain("speakers: [jane-doe]");
    expect(next).not.toContain("video:");
    expect(next).toContain("join: https://zoom.example/j/2\n");
    expect(text).not.toContain("join:");
  });

  test("feeds publish what trusted sources list and skip what is known", async () => {
    const release = parse(
      await readFile(join(content, "news/2026-10-20-core-geth-v1-12-24-released.yaml"), "utf8"),
    );
    expect(release).toEqual({
      title: "Core-Geth v1.12.24 released",
      url: "https://github.com/etclabscore/core-geth/releases/tag/v1.12.24",
      date: "2026-10-20",
      status: "published",
      source: "core-geth-releases",
      publisher: "GitHub",
      about: ["core-geth"],
    });
    const video = parse(
      await readFile(join(content, "videos/2026-10-26-a-new-explainer.yaml"), "utf8"),
    );
    expect(video).toEqual({
      provider: "youtube",
      id: "newvideo001",
      title: "A New Explainer",
      date: "2026-10-26",
      channel: "ETC Channel",
      status: "published",
      source: "youtube-test",
    });
  });

  test("sources nobody vouches for wait for the weekly job", async () => {
    expect(requests.some((url) => url.includes("reddit.com"))).toBe(false);
    const run = await runBatch({
      ...options(repo, clone),
      commit: false,
      steps: ["news"],
      newsLimit: 0,
    });
    expect(run.changed).toEqual([]);
    expect(run.report.lines[0]).toContain("1 over the limit");
    const all = await runBatch({ ...options(repo, clone), commit: false, steps: ["news"] });
    expect(all.changed).toEqual(["content/news/2026-10-25-an-etc-article.yaml"]);
    for (const file of all.changed) await rm(join(repo, file));
  }, 60_000);

  test("a bare tag leaves, and only releases stay", async () => {
    const news = await readdir(join(content, "news"));
    expect(news).not.toContain("2026-10-22-core-geth-main-rel-v1-released.yaml");
    expect(news.filter((f) => f.includes("v1-12-2"))).toEqual([
      "2026-10-20-core-geth-v1-12-24-released.yaml",
    ]);
  });

  test("records the metrics day without stale figures, and the traffic day", async () => {
    const metrics = JSON.parse(await readFile(join(content, "data/metrics/2026-10.json"), "utf8"));
    expect(metrics.days.at(-1)).toEqual({
      date: "2026-10-27",
      height: 25_600_000,
      hashrate: 1.5e14,
    });
    const traffic = JSON.parse(
      await readFile(join(content, "data/traffic/2026-10-26.json"), "utf8"),
    );
    expect(traffic).toMatchObject({
      date: "2026-10-26",
      pageViews: 1234,
      topMissing: [{ path: "/old", count: 3 }],
    });
  });

  test("a second run changes nothing and commits nothing", async () => {
    const head = await git(repo, "rev-parse", "HEAD");
    const second = await runBatch(options(repo, clone));
    expect(second.changed).toEqual([]);
    expect(second.commit).toBeUndefined();
    expect(await git(repo, "rev-parse", "HEAD")).toBe(head);
  }, 60_000);

  test("a call removed upstream takes its managed folder with it", async () => {
    await rm(join(clone, "calls/20261105_002.md"));
    const run = await runBatch({ ...options(repo, clone), steps: ["calls"] });
    expect(run.changed).toEqual([
      "content/wiki/events/community-call-1/index.md",
      "content/wiki/events/community-call-2/index.md",
    ]);
  }, 60_000);

  test("a call folder a person wrote is left alone and held", async () => {
    const folder = join(content, "wiki/events/community-call-3");
    await mkdir(folder, { recursive: true });
    const own = (await readFile(join(content, "wiki/events/community-call-1/index.md"), "utf8"))
      .replace(/^managed: cc\n/m, "")
      .replace(/^canonical: .*\n/m, "")
      .replace(/^title: .*$/m, "title: Our Own Page About Call 3");
    await writeFile(join(folder, "index.md"), own);
    await git(repo, "add", "content");
    await git(repo, "commit", "-q", "-m", "a person writes call 3");
    await writeFile(join(clone, "calls/20261112_003.md"), call1.replace("number: 1", "number: 3"));
    const run = await runBatch({ ...options(repo, clone), steps: ["calls"] });
    expect(run.changed).toEqual([]);
    expect(run.report.held).toContain(
      "call 3: community-call-3 exists without managed: cc, left as it is",
    );
    expect(await readFile(join(folder, "index.md"), "utf8")).toBe(own);
    await rm(join(clone, "calls/20261112_003.md"));
  }, 60_000);

  test("refuses to commit over uncommitted content edits", async () => {
    await writeFile(join(content, "wiki/forks/thanos/index.md"), "edited\n");
    await expect(runBatch({ ...options(repo, clone), steps: ["metrics"] })).rejects.toThrow(
      /uncommitted changes/,
    );
    await git(repo, "checkout", "--", "content/wiki/forks/thanos/index.md");
  });

  test("never commits a path outside its own", async () => {
    const run = runBatch({
      ...options(repo, clone),
      steps: ["metrics"],
      overrides: {
        metrics: async () => {
          await writeFile(join(content, "wiki/forks/thanos/index.md"), "edited\n");
          return "metrics: wrote a page";
        },
      },
    });
    await expect(run).rejects.toThrow(
      /outside its own[\s\S]*content\/wiki\/forks\/thanos\/index.md/,
    );
    await git(repo, "checkout", "--", "content/wiki/forks/thanos/index.md");
  });
});
