import { readFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { extname, resolve, sep } from "node:path";

const base = "/pagefind/";
const icon = /^\/_astro\/icon\.[\w-]+\.(?:webp|png|jpe?g|svg|gif|avif)$/;

const types: Record<string, string> = {
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

export function indexFile(dir: string, pathname: string): string | undefined {
  if (icon.test(pathname)) return resolve(dir, pathname.slice(1));
  if (!pathname.startsWith(base)) return undefined;
  const root = resolve(dir, "pagefind") + sep;
  const file = resolve(root, pathname.slice(base.length));
  return file.startsWith(root) ? file : undefined;
}

export function indexFiles(dir: () => string) {
  return (request: IncomingMessage, response: ServerResponse, next: () => void) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    if (!pathname.startsWith(base) && !icon.test(pathname)) return next();
    const file = indexFile(dir(), pathname);
    (file ? readFile(file) : Promise.reject(new Error("outside the index"))).then(
      (body) => {
        response.writeHead(200, {
          "content-type": types[extname(pathname)] ?? "application/octet-stream",
          "content-length": String(body.length),
          "cache-control": "no-cache",
        });
        response.end(request.method === "HEAD" ? undefined : body);
      },
      () => {
        response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        response.end("not in the last build, pnpm build writes the search index\n");
      },
    );
  };
}
