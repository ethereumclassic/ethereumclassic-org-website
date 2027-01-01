import { getStore } from "@netlify/blobs";
import { HISTORY_STORE, isSeries, type Range, ranges, readHistory } from "../../src/live/history";

const json = (body: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "cache-control": "public, max-age=60",
      "netlify-cdn-cache-control": cache,
    },
  });

export default async (request: Request) => {
  const query = new URL(request.url).searchParams;
  const series = query.get("series") ?? "";
  const range = (query.get("range") ?? "7d") as Range;
  if (!isSeries(series) || !ranges.includes(range))
    return json({ error: "unknown series or range" }, 400, "public, s-maxage=3600");
  try {
    const answer = await readHistory(getStore(HISTORY_STORE), series, range, new Date());
    const ttl = range === "all" ? 3600 : 600;
    return json(answer, 200, `public, durable, s-maxage=${ttl}, stale-while-revalidate=${ttl}`);
  } catch {
    return json({ error: "history unavailable" }, 503, "no-store");
  }
};

export const config = {
  path: "/live-history.json",
};
