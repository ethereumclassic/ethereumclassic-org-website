import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { basename, join } from "node:path";
import type { AstroIntegration } from "astro";
import { LOOKBOOK_DIR, LOOKBOOK_FILES } from "../components/dev/lookbook";
import { movedLab } from "../components/dev/paths";

export default function devSection(): AstroIntegration {
  return {
    name: "neoclassic-dev-section",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const to = req.url ? movedLab(req.url) : undefined;
          if (!to) return next();
          res.statusCode = 302;
          res.setHeader("location", to);
          res.end();
        });
        server.middlewares.use(LOOKBOOK_FILES, async (req, res, next) => {
          const name = basename((req.url ?? "").split("?")[0] ?? "");
          const file = join(process.cwd(), LOOKBOOK_DIR, name);
          const found = name.endsWith(".webp") && (await stat(file).catch(() => undefined));
          if (!found) return next();
          res.setHeader("content-type", "image/webp");
          res.setHeader("content-length", String(found.size));
          // no-cache because a screenshot keeps its name from run to run.
          res.setHeader("cache-control", "no-cache");
          createReadStream(file).pipe(res);
        });
      },
    },
  };
}
