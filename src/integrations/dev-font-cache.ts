// Astro dev serves fonts with no-store, so every navigation flashed the fallback font. Files are
// named by content, so they are safe to cache.

import type { IncomingMessage, ServerResponse } from "node:http";

interface DevPlugin {
  name: string;
  enforce: "pre";
  apply: "serve";
  configureServer(server: {
    middlewares: {
      use(fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void): void;
    };
  }): void;
}

const immutable = "public, max-age=31536000, immutable";

export function devFontCache(): DevPlugin {
  return {
    name: "neoclassic-dev-font-cache",
    // Must run before Astro's own font route, which ends the response.
    enforce: "pre",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url?.startsWith("/_astro/fonts/")) {
          // Astro sets no-store, Pragma and Expires after this runs, so setHeader is wrapped to
          // replace Cache-Control and drop the other two.
          const set = res.setHeader.bind(res);
          res.setHeader = (name: string, value: number | string | readonly string[]) => {
            const key = name.toLowerCase();
            if (key === "pragma" || key === "expires") return res;
            return set(name, key === "cache-control" ? immutable : value);
          };
          set("Cache-Control", immutable);
        }
        next();
      });
    },
  };
}
