import type { PagefindApi, PagefindResult } from "./pagefind";
import type { PagefindData } from "./search-model";

const excerpt =
  "Sample result, the same for every query. Run pnpm build once to search the real pages. <mark>Matched words</mark> look like this.";

const samples: PagefindData[] = [
  {
    url: "/core-geth/",
    meta: {
      title: "Sample Project",
      summary: "Go client for Ethereum Classic and the Mordor testnet.",
      monogram: "S",
      categories: "client",
      platforms: "linux / macos / windows",
    },
    filters: { type: ["project"] },
  },
  { url: "/mordor/", meta: { title: "Sample Network" }, filters: { type: ["network"] } },
  { url: "/ecip-1100/", meta: { title: "Sample ECIP" }, filters: { type: ["ecip"] } },
  { url: "/guides/run-a-node/", meta: { title: "Sample Guide" }, filters: { type: ["guide"] } },
  {
    url: "/blog/2026-10-15-run-your-own-etc-node-part-1-build-core-geth-from-source/",
    meta: { title: "Sample Post", date: "2026-10-15" },
    filters: { type: ["post"] },
  },
  {
    url: "/blog/2025-12-16-the-etc-fee-market-debate/",
    meta: { title: "Sample Opinion Post", date: "2025-12-16" },
    filters: { type: ["post"], kind: ["opinion"] },
  },
  {
    url: "/videos/community-call-59/",
    meta: { title: "Sample Video", date: "2026-09-25" },
    filters: { type: ["video"] },
  },
  {
    url: "https://example.com/etc-news",
    meta: { title: "Sample News Link", source: "Example News", date: "2026-10-01" },
    filters: { type: ["news"] },
  },
  {
    url: "https://example.com/etc-resource",
    meta: { title: "Sample Resource", source: "example.com" },
    filters: { type: ["resource"] },
  },
].map((sample) => ({ ...sample, excerpt }));

export const devPagefind: PagefindApi = {
  options: async () => {},
  init: async () => {},
  preload: async () => {},
  search: async (term, options) => {
    if (options?.filters) return { results: [] };
    const q = (term ?? "").trim();
    if (q.startsWith("zz")) return { results: [] };
    if (q.startsWith("slow ")) await new Promise((done) => setTimeout(done, 10_000));
    const results: PagefindResult[] = samples.map((data, i) => ({
      id: String(i),
      score: 1 - i / 100,
      data: async () => data,
    }));
    return { results };
  },
};
