import type { AstroIntegration } from "astro";
import {
  type HistoryStore,
  isSeries,
  type Range,
  ranges,
  readHistory,
  recordRun,
} from "../live/history";
import { buildSnapshot } from "../live/snapshot";

export default function devLive(): AstroIntegration {
  return {
    name: "neoclassic-dev-live",
    hooks: {
      "astro:server:start": () => {
        buildSnapshot().catch(() => {});
      },
      "astro:server:setup": ({ server }) => {
        const blobs = new Map<string, unknown>();
        const store: HistoryStore = {
          async get(key) {
            return blobs.get(key) ?? null;
          },
          async setJSON(key, value) {
            blobs.set(key, value);
          },
        };
        let lastSample = "";
        server.middlewares.use(async (req, res, next) => {
          const { pathname, searchParams } = new URL(req.url ?? "/", "http://localhost");
          if (pathname !== "/live.json" && pathname !== "/live-history.json") return next();
          res.setHeader("Cache-Control", "no-store");
          res.setHeader("Content-Type", "application/json");
          try {
            const doc = await buildSnapshot(true);
            if (doc.generatedAt !== lastSample) {
              lastSample = doc.generatedAt;
              await recordRun(store, doc, new Date());
            }
            if (pathname === "/live.json") return void res.end(JSON.stringify(doc));
            const series = searchParams.get("series") ?? "";
            const range = (searchParams.get("range") ?? "7d") as Range;
            if (!isSeries(series) || !ranges.includes(range)) {
              res.statusCode = 400;
              return void res.end(JSON.stringify({ error: "unknown series or range" }));
            }
            res.end(JSON.stringify(await readHistory(store, series, range, new Date())));
          } catch (error) {
            next(error);
          }
        });
      },
    },
  };
}
