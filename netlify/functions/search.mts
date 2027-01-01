import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { localizePath } from "../../src/i18n/paths";
import { pagefindIn } from "../../src/search/pagefind-node";
import { searchRoute } from "../../src/search/request";
import { serveSearch } from "../../src/search/serve";

// The folder name comes from a variable so Netlify's file tracer can't follow it and pack all
// of dist/ into the bundle, past the size limit. included_files is what ships.
const DIST = process.env.SEARCH_DIST_DIR ?? "dist";

function findDist(): string {
  const starts = [
    process.env.LAMBDA_TASK_ROOT,
    process.cwd(),
    dirname(fileURLToPath(import.meta.url)),
  ];
  for (const start of starts) {
    let dir = start;
    while (dir) {
      const dist = join(dir, DIST);
      if (existsSync(join(dist, "pagefind", "pagefind-entry.json"))) return dist;
      const up = dirname(dir);
      if (up === dir) break;
      dir = up;
    }
  }
  return join(process.cwd(), DIST);
}

const dist = findDist();
const policy = readFile(join(dist, "_csp.txt"), "utf8").catch(() => undefined);
const templates = new Map<string, Promise<string>>();

export default async (request: Request) => {
  const response = await serveSearch(searchRoute(new URL(request.url)), {
    template: (locale) => {
      let template = templates.get(locale);
      if (!template) {
        template = readFile(join(dist, localizePath("/search/", locale), "index.html"), "utf8");
        templates.set(locale, template);
        template.catch(() => templates.delete(locale));
      }
      return template;
    },
    pagefind: (hreflang) => pagefindIn(join(dist, "pagefind"), hreflang),
    onError: (error) => console.error("search:", error),
  });
  const csp = await policy;
  if (response && csp) response.headers.set("Content-Security-Policy", csp);
  return response ?? new Response("Not found", { status: 404 });
};

// Netlify reads this config without running it, so paths are spelled out. They must match
// searchPaths(), so add a new locale here. The rate limit protects the function quota.
export const config = {
  // biome-ignore format: one line for the list of paths
  path: ["/search","/search/","/zh/search","/zh/search/","/ar/search","/ar/search/","/de/search","/de/search/","/es/search","/es/search/","/el/search","/el/search/","/fr/search","/fr/search/","/he/search","/he/search/","/hi/search","/hi/search/","/hr/search","/hr/search/","/it/search","/it/search/","/ja/search","/ja/search/","/ko/search","/ko/search/","/ms/search","/ms/search/","/nl/search","/nl/search/","/ru/search","/ru/search/","/th/search","/th/search/"],
  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};
