import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { expect, test } from "vitest";
import { tagNews } from "../../scripts/agent/jobs/tag-news";
import { scanIndex } from "../../src/graph/index-scan";
import { copyFixture } from "./helpers";

test("the model never sees news from a trusted source, unless it is named", async () => {
  const root = await copyFixture();
  const news = (id: string, source: string) =>
    writeFile(
      join(root, `news/${id}.yaml`),
      `title: ${id}\nurl: https://example.com/${id}\ndate: 2026-10-20\nstatus: published\nsource: ${source}\n`,
    );
  for (const [id, trusted] of [
    ["official", true],
    ["forum", false],
  ] as const) {
    await writeFile(
      join(root, `feeds/sources/${id}.yaml`),
      `title: ${id}\nkind: rss\nurl: https://${id}.test/rss\ntrusted: ${trusted}\n`,
    );
  }
  await news("2026-10-20-from-official", "official");
  await news("2026-10-20-from-forum", "forum");
  const prepared = async (options: Record<string, string>) => {
    const index = await scanIndex(root);
    const ctx = { cwd: process.cwd(), root, index, options, log: () => {} };
    return (await tagNews.prepare(ctx)).items.map((item) => item.id);
  };
  const picked = await prepared({});
  expect(picked).toContain("2026-10-20-from-forum");
  expect(picked).not.toContain("2026-10-20-from-official");
  expect(await prepared({ ids: "2026-10-20-from-official" })).toEqual(["2026-10-20-from-official"]);
});
