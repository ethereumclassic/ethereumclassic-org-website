import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { parse } from "yaml";
import { citesUrl, replacedUrls, swapUrl } from "../../scripts/agent/jobs/links";
import { applyTransitions, foldResults } from "../../scripts/links/check";
import { Polite } from "../../scripts/links/lib/http";
import type { Records } from "../../scripts/links/lib/records";
import { emptyState } from "../../scripts/links/lib/state";
import { scanSite, syncRecords } from "../../scripts/links/scan";
import { answered, weeklyPass } from "../../scripts/links/weekly";
import { ui } from "../../src/i18n/ui";
import {
  type ArchiveRecord,
  archiveFile,
  archiveId,
  type LoadedRecord,
  readArchive,
} from "../../src/links/archive";
import { editUrl } from "../../src/links/repo";
import { rewriteHtml, undoRewrite } from "../../src/links/rewrite";
import { workDir } from "./helpers";

const slock = "https://blog.slock.it/hard-fork-specification-24b889e70703";

function recordsOf(...list: Partial<ArchiveRecord>[]): Records {
  const map: Records = new Map();
  for (const r of list) {
    const record = { status: "unknown", origin: "auto", ...r } as LoadedRecord;
    record.file = `data/archive/${archiveId(record.url).slice(0, 2)}/${archiveId(record.url)}.yaml`;
    map.set(record.url, record);
  }
  return map;
}

describe("scan", () => {
  test("creates records, moves citedAt earlier and leaves manual records alone", async () => {
    const root = await workDir("links-scan-");
    const manual = "https://manual.example.net/";
    await mkdir(join(root, "data/archive"), { recursive: true });
    await writeFile(
      join(root, "data/archive/abcdef01.yaml"),
      `url: ${manual}\ncitedAt: 2020-01-01\nstatus: dead\norigin: manual\n`,
    );
    await writeFile(
      join(root, "data/archive/abcdef02.yaml"),
      `url: ${slock}\ncitedAt: 2018-01-01\nstatus: alive\norigin: auto\n`,
    );
    const records = await readArchive(root);
    const found = new Map([
      ["https://new.example.net/", { date: "2021-05-05", pages: new Set(["/a/"]) }],
      [slock, { date: "2016-07-15", pages: new Set(["/b/"]) }],
      [manual, { date: "2010-01-01", pages: new Set(["/c/"]) }],
    ]);
    const result = await syncRecords(
      root,
      records,
      found,
      new Map([["https://new.example.net/", "2020-02-02"]]),
    );
    expect(result).toEqual({ found: 3, created: 1, redated: 1 });
    const fresh = parse(await readFile(archiveFile(root, "https://new.example.net/"), "utf8"));
    expect(fresh).toEqual({
      url: "https://new.example.net/",
      citedAt: "2020-02-02",
      status: "unknown",
      origin: "auto",
    });
    expect(await readFile(join(root, "data/archive/abcdef02.yaml"), "utf8")).toContain(
      "citedAt: 2016-07-15",
    );
    expect(await readFile(join(root, "data/archive/abcdef01.yaml"), "utf8")).toContain(
      "citedAt: 2020-01-01",
    );
  });
});

describe("daily check", () => {
  test("three failing days make a link dead, a wall makes it blocked, a success clears the count", async () => {
    const root = await workDir("links-check-");
    const records = recordsOf(
      { url: "https://dies.example.net/", status: "alive" },
      { url: "https://wall.example.net/", status: "unknown" },
      { url: "https://back.example.net/", status: "dead", since: "2026-01-01" },
      { url: "https://parked.example.net/", status: "dead", pinned: "2026-11-20" },
      { url: "https://rot.example.net/", status: "rotted" },
      { url: "https://pin.example.net/", status: "alive", origin: "manual" },
    );
    const state = emptyState();
    const day = (
      d: string,
      results: [
        string,
        Parameters<typeof foldResults>[2] extends Map<string, infer R> ? R : never,
      ][],
    ) => foldResults(records, state, new Map(results), d);
    const fail = { kind: "dead" as const, code: 404 };
    const wall = { kind: "blocked" as const, code: 403 };
    expect(
      day("2026-10-25", [
        ["https://dies.example.net/", fail],
        ["https://wall.example.net/", wall],
        ["https://back.example.net/", { kind: "ok" }],
        ["https://rot.example.net/", { kind: "ok" }],
        ["https://parked.example.net/", { kind: "ok" }],
        ["https://pin.example.net/", fail],
      ]),
    ).toEqual([{ url: "https://back.example.net/", from: "dead", to: "alive" }]);
    expect(day("2026-10-25", [["https://dies.example.net/", fail]])).toEqual([]);
    expect(
      day("2026-10-26", [
        ["https://dies.example.net/", fail],
        ["https://wall.example.net/", wall],
      ]),
    ).toEqual([]);
    const third = day("2026-10-27", [
      ["https://dies.example.net/", fail],
      ["https://wall.example.net/", wall],
      ["https://pin.example.net/", fail],
    ]);
    expect(third).toEqual([
      { url: "https://dies.example.net/", from: "alive", to: "dead" },
      { url: "https://wall.example.net/", from: "unknown", to: "blocked" },
    ]);
    expect(await applyTransitions(root, records, third, "2026-10-27")).toBe(2);
    expect(
      parse(await readFile(archiveFile(root, "https://dies.example.net/"), "utf8")),
    ).toMatchObject({ status: "dead", since: "2026-10-27" });
    day("2026-10-28", [["https://wall.example.net/", { kind: "ok" }]]);
    expect(state.checks["https://wall.example.net/"]).toEqual({
      failDays: [],
      lastOk: "2026-10-28",
    });
  });
});

test("a cited address is found and swapped in prose and in inline YAML", () => {
  const text =
    "- {url: https://a.example/, title: A}\n- { title: B, url: https://a.example/}\nSee [a](https://a.example/).\n";
  const now = swapUrl(text, "https://a.example/", "https://b.example/");
  expect(now).toBe(text.replaceAll("a.example", "b.example"));
  expect(replacedUrls(text, now, "https://a.example/")).toHaveLength(3);
  expect(citesUrl("https://a.example/more", "https://a.example/")).toBe(false);
});

describe("reading the live site", () => {
  const page = (link: string) => `<p><a href="${link}">x</a></p>`;
  const site: Record<string, string> = {
    "/sitemap-index.xml":
      "<sitemapindex><sitemap><loc>https://ethereumclassic.org/sitemap-0.xml</loc></sitemap></sitemapindex>",
    "/sitemap-0.xml": [
      "<url><loc>https://ethereumclassic.org/old/</loc><lastmod>2026-01-01T00:00:00.000Z</lastmod></url>",
      "<url><loc>https://ethereumclassic.org/new/</loc><lastmod>2026-10-26T00:00:00.000Z</lastmod></url>",
      "<url><loc>https://ethereumclassic.org/undated/</loc></url>",
      "<url><loc>https://ethereumclassic.org/ja/new/</loc><lastmod>2026-10-26T00:00:00.000Z</lastmod></url>",
    ].join(""),
    "/old/": page("https://old.example.net/"),
    "/new/": page("https://new.example.net/") + page(editUrl("content/new.md")),
    "/undated/": page("https://undated.example.net/"),
    "/ja/new/": page("https://ja.example.net/"),
  };
  const http = () =>
    new Polite({
      gapMs: 0,
      retries: 0,
      fetch: (async (input: string) => {
        const url = new URL(input);
        const body = url.origin === "https://site.test" ? site[url.pathname] : undefined;
        return new Response(body ?? "", { status: body ? 200 : 404 });
      }) as typeof fetch,
    });

  test("scans English pages, all at first and then those that changed", async () => {
    const log = () => {};
    const all = await scanSite("https://site.test", [http(), http()], { log });
    expect([...all.keys()].sort()).toEqual([
      "https://new.example.net/",
      "https://old.example.net/",
      "https://undated.example.net/",
    ]);
    const recent = await scanSite("https://site.test", [http()], { since: "2026-10-20", log });
    expect([...recent.keys()].sort()).toEqual([
      "https://new.example.net/",
      "https://undated.example.net/",
    ]);
  });

  test("an address counts as answered when a page, a file or a redirect has it", () => {
    const now = { pages: new Set(["/new/"]), publicDir: "public", rules: ["/gone", "/all/*"] };
    for (const path of ["/new", "/new/", "/gone/", "/all/x", "/_redirects"])
      expect(answered(now, path)).toBe(true);
    expect(answered(now, "/nowhere/")).toBe(false);
  });
});

test("an archived link is marked after it, and a tile inside its border", () => {
  const snapshot = "https://web.archive.org/web/20220522153326/https://gone.example.net/";
  const records = recordsOf({ url: "https://gone.example.net/", status: "dead", snapshot });
  const rewrite = (html: string) => rewriteHtml(html, (url) => records.get(url), ui("en")).html;
  const inline = `<p>See <a href="https://gone.example.net/">this</a>.</p>`;
  const tile = `<li><a href="https://gone.example.net/"><span data-row-title="">Gone</span></a></li>`;
  expect(rewrite(inline)).toMatch(/<\/a> <small class="archive-mark[^>]*>\(archived 2022-05-22\)/);
  expect(rewrite(tile)).toMatch(/<small class="archive-mark[^>]*>[^<]*<\/small><\/a><\/li>$/);
  for (const html of [inline, tile]) {
    expect(undoRewrite(rewrite(html))).toBe(html);
    expect(rewrite(rewrite(html))).toBe(rewrite(html));
  }
});

test("the weekly pass stops asking a Wayback Machine that refuses, and still looks at every link", async () => {
  const root = await workDir("links-weekly-");
  const urls = Array.from({ length: 12 }, (_, i) => `https://site${i}.example.net/`);
  const records = recordsOf(
    ...urls.map((url) => ({
      url,
      status: "alive" as const,
      snapshot: `https://web.archive.org/web/20220522153326/${url}`,
    })),
  );
  const answering = (status: number) =>
    new Polite({
      gapMs: 0,
      retries: 0,
      fetch: (async () => new Response("<title>Mining</title>", { status })) as typeof fetch,
    });
  const wayback = answering(429);
  const proposals = await weeklyPass({
    contentRoot: root,
    pages: [],
    publicDir: root,
    records,
    today: "2027-01-02",
    web: [answering(200)],
    wayback,
    github: answering(404),
    slice: 150,
  });
  expect(proposals.looked).toBe(12);
  expect(wayback.sent).toBe(3);
});
