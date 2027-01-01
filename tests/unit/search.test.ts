import { expect, test } from "vitest";
import { collectFirst } from "../../src/components/search/collect";
import type { PagefindResult } from "../../src/components/search/pagefind";
import { queryKey, rankHits, type SearchHit } from "../../src/components/search/search-model";

const hit = (type: string, title: string, more: Partial<SearchHit> = {}): SearchHit => ({
  url: `/${title.toLowerCase().replaceAll(" ", "-")}/`,
  title,
  type,
  excerpt: "",
  external: false,
  score: 40,
  ...more,
});
const titles = (hits: readonly SearchHit[], query: string) =>
  rankHits(hits, query).map((h) => h.title);

const result = (id: string, title: string, keyword?: string): PagefindResult => ({
  id,
  score: 40,
  data: async () => ({
    url: `/${id}/`,
    excerpt: "text",
    meta: { title },
    filters: { type: ["essay"], ...(keyword ? { keyword: [keyword] } : {}) },
    locations: [1],
  }),
});

test("a query's key drops case, punctuation and a leading article", () => {
  expect(queryKey("The DAO")).toBe(queryKey("dao"));
  expect(queryKey("51% Attack")).toBe("51attack");
  expect(queryKey("Theory")).toBe("theory");
});

test("a page with the query as a keyword leads, the essay before the event", () => {
  const hits = [
    hit("org", "Olympia DAO", { score: 200 }),
    hit("event", "The DAO Is Drained", { keywords: ["dao"] }),
    hit("essay", "Genesis", { keywords: ["dao"], score: 0 }),
  ];
  expect(titles(hits, "The DAO")).toEqual(["Genesis", "The DAO Is Drained", "Olympia DAO"]);
});

test("a hub that names the query comes before a keyword page", () => {
  const hits = [hit("essay", "Genesis", { keywords: ["wallet"] }), hit("hub", "Wallets")];
  expect(titles(hits, "wallet")).toEqual(["Wallets", "Genesis"]);
});

test("a FAQ question that contains the query does not pass the essay about it", () => {
  const hits = [
    hit("faq", "What does Code is Law mean?", { url: "/researcher-faqs/#code", score: 90 }),
    hit("essay", "Code is Law"),
  ];
  expect(titles(hits, "code is law")[0]).toBe("Code is Law");
});

test("a short title does not outrank a much better match", () => {
  const hits = [
    hit("event", "Mist Fork", { score: 10 }),
    hit("event", "A Long Title About the Fork", { score: 60 }),
  ];
  expect(titles(hits, "fork")).toEqual(["A Long Title About the Fork", "Mist Fork"]);
});

test("a keyword page the text search missed joins the slice and the count", async () => {
  const found = {
    results: [result("a", "Other")],
    hubs: [],
    keyed: [result("b", "Genesis", "dao")],
  };
  const { hits, total } = await collectFirst(found, "the dao", { show: 8, load: 20 });
  expect(hits.map((h) => h.title)).toEqual(["Genesis", "Other"]);
  expect(total).toBe(2);
});

test("a keyword page the text search also found is drawn and counted once", async () => {
  const genesis = result("b", "Genesis", "dao");
  const found = { results: [result("a", "Other"), genesis], hubs: [], keyed: [genesis] };
  const { hits, total } = await collectFirst(found, "dao", { show: 8, load: 1 });
  expect(hits.map((h) => h.title)).toEqual(["Genesis", "Other"]);
  expect(total).toBe(2);
});
