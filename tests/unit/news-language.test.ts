import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { beforeAll, describe, expect, test } from "vitest";
import { type ContentGraph, graphOf } from "../../src/graph/index";
import { type ContentIndex, getIndex } from "../../src/graph/index-scan";
import { aboutNodes, select } from "../../src/graph/select";
import { searchRecords } from "../../src/integrations/pagefind";
import { newsYearRoutes, shownTags } from "../../src/legacy/routes";
import { newsSchema } from "../../src/schemas/records";
import { copyFixture } from "./helpers";

const german = "news/2019-03-01-german";
const english = "news/2020-11-28-thanos-activates";

describe("news links in other languages", () => {
  let root: string;
  let index: ContentIndex;
  let graph: ContentGraph;

  beforeAll(async () => {
    root = await copyFixture();
    const record = (n: number, language: string) =>
      `title: Titel ${n}\nurl: https://example.net/${language}/${n}\ndate: 2019-03-01\nlanguage: ${language}\nabout: [thanos]\ntags: [mining]\n`;
    await writeFile(join(root, "news/2019-03-01-german.yaml"), record(1, "de"));
    await writeFile(join(root, "news/2019-03-01-german-2.yaml"), record(2, "de"));
    await writeFile(join(root, "news/2019-03-01-german-3.yaml"), record(3, "de"));
    await writeFile(join(root, "news/2019-03-01-turkish.yaml"), record(1, "tr"));
    index = await getIndex(root);
    graph = graphOf(index);
  });

  const news = (locale: string) =>
    select(graph, { type: "news" } as never, locale).map((n) => n.key);
  const about = (locale: string) => aboutNodes(graph, "thanos", locale).map((n) => n.key);

  test("lists show them in their own language, and the English ones everywhere", () => {
    for (const keys of [news, about]) {
      expect(keys("de")).toEqual(expect.arrayContaining([german, english]));
      for (const locale of ["en", "ja"]) {
        expect(keys(locale)).toContain(english);
        expect(keys(locale)).not.toContain(german);
      }
    }
  });

  test("search has them in their own index, and leaves out a locale that is off", async () => {
    const records = (await searchRecords(root)).filter((r) => r.filters.type?.[0] === "news");
    const languageOf = (url: string) => records.find((r) => r.url === url)?.language;
    expect(languageOf("https://example.net/de/1")).toBe("de");
    expect(languageOf("https://example.org/thanos")).toBe("en");
    expect(languageOf("https://example.net/tr/1")).toBeUndefined();
  });

  test("their year gets its pages, and their tags alone make no tag page", () => {
    expect(newsYearRoutes(index)).toContain("/news/links/2019");
    expect(shownTags(index, "links")).not.toContain("mining");
  });

  test("the language is a locale code other than English", () => {
    const base = { title: "T", url: "https://example.net/", date: "2019-03-01" };
    expect(newsSchema.safeParse({ ...base, language: "de" }).success).toBe(true);
    expect(newsSchema.safeParse({ ...base, language: "en" }).success).toBe(false);
    expect(newsSchema.safeParse({ ...base, language: "german" }).success).toBe(false);
  });
});
