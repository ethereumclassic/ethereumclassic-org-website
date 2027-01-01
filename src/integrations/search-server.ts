import { existsSync } from "node:fs";
import type { ServerResponse } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { localizePath } from "../i18n/paths";
import { pagefindIn } from "../search/pagefind-node";
import { searchRoute } from "../search/request";
import { serveSearch } from "../search/serve";
import { indexFiles } from "./index-files";

export async function sendResponse(found: Response, response: ServerResponse, method: string) {
  const body = Buffer.from(await found.arrayBuffer());
  const headers: Record<string, string> = {};
  found.headers.forEach((value, name) => {
    headers[name] = value;
  });
  headers["content-length"] = String(body.length);
  response.writeHead(found.status, headers);
  response.end(method === "HEAD" ? undefined : body);
}

export default function searchServer(): AstroIntegration {
  let outDir = "dist";
  return {
    name: "neoclassic-search-server",
    hooks: {
      "astro:config:done": ({ config }) => {
        outDir = fileURLToPath(config.outDir);
      },
      "astro:server:setup": ({ server, logger }) => {
        let told = false;
        const report = (error: unknown) => {
          if (existsSync(join(outDir, "pagefind", "pagefind.js"))) {
            logger.warn(String(error));
          } else if (!told) {
            told = true;
            logger.warn("no search index yet, so searches find nothing until you run pnpm build");
          }
        };
        server.middlewares.use(indexFiles(() => outDir));
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? "/", "http://localhost");
          const route = searchRoute(url);
          const host = request.headers.host;
          if (route.kind !== "search" || !host) return next();
          serveSearch(route, {
            template: async (locale) => {
              const page = await fetch(new URL(localizePath("/search/", locale), `http://${host}`));
              if (!page.ok)
                throw new Error(`the dev server answered ${page.status} for the search page`);
              return page.text();
            },
            pagefind: (hreflang) => pagefindIn(join(outDir, "pagefind"), hreflang),
            onError: report,
          })
            .then((found) =>
              found ? sendResponse(found, response, request.method ?? "GET") : next(),
            )
            .catch((error) => next(error));
        });
      },
    },
  };
}
