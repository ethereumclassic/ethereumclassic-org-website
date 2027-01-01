import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, test, vi } from "vitest";
import { pullRequestBody, runWeekly } from "../../../scripts/batch/weekly";
import { copyFixture } from "../helpers";

const exec = promisify(execFile);

test("text from other sites can't mention anyone or close an issue", () => {
  const body = pullRequestBody({
    news: [{ file: "a", title: "Fixes #12 `@someone`\n## Hi", url: "https://example.com/a" }],
    tagged: 0,
    hidden: [{ item: "x", reason: "closes #3" }],
    links: "- https://a.example/ is rotted. ````\n@someone",
    failed: ["reddit: answered 403"],
  });
  expect(body).toContain("- `Fixes #12 '@someone' ## Hi` <https://example.com/a>");
  expect(body).toContain("`closes #3`");
  const outside = body.replace(/````text\n[\s\S]*?\n````/g, "").replace(/`[^`\n]*`/g, "");
  expect(outside).not.toMatch(/@|#\d/);
});

test("a run without a model still collects news, and says what it left out", async () => {
  const content = await copyFixture();
  const repo = join(content, "..");
  await writeFile(
    join(content, "feeds/sources/reddit.yaml"),
    "title: r/EthereumClassic\nkind: rss\nurl: https://feed.test/rss\n",
  );
  const git = (...args: string[]) => exec("git", ["-C", repo, ...args]);
  await git("init", "-q", "-b", "main");
  await git("config", "user.name", "Batch Test");
  await git("config", "user.email", "batch@example.org");
  await git("add", "content");
  await git("commit", "-q", "-m", "fixture");
  vi.stubGlobal(
    "fetch",
    async () =>
      new Response(
        `<rss><channel><title>A Blog</title><item><title>ETC news</title><link>https://example.com/etc</link><pubDate>Sun, 25 Oct 2026 01:00:00 GMT</pubDate></item></channel></rss>`,
      ),
  );
  const out = join(repo, "out");
  try {
    const report = await runWeekly({
      repo,
      out,
      limit: 5,
      env: {},
      now: new Date("2026-10-26T12:00:00Z"),
      log: () => {},
    });
    expect(report.news).toMatchObject([{ title: "ETC news", url: "https://example.com/etc" }]);
    expect(report.failed).toEqual([expect.stringContaining("no model")]);
  } finally {
    vi.unstubAllGlobals();
  }
  expect(await readFile(join(out, "changes.patch"), "utf8")).toContain("+status: published");
  expect(await readFile(join(out, "message.txt"), "utf8")).toBe("Weekly updates, 2026-10-26\n");
}, 60_000);
