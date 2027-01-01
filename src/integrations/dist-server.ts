import { existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import { extname, join, resolve } from "node:path";
import { promisify } from "node:util";
import { brotliCompress, constants, gzip } from "node:zlib";
import { localizePath } from "../i18n/paths";
import {
  isNotFoundRule,
  parseRedirects,
  type RedirectRule,
  redirectMatcher,
} from "../legacy/redirects";
import { pagefindIn } from "../search/pagefind-node";
import { searchRoute } from "../search/request";
import { serveSearch } from "../search/serve";
import { headersFor, negotiate } from "../surfaces/negotiate";
import { sendResponse } from "./search-server";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".jsonl": "application/x-ndjson; charset=utf-8",
};

const compressible = /^(text\/|application\/(json|xml|x-ndjson)|image\/svg\+xml)/;
const brotli = promisify(brotliCompress);
const gzipped = promisify(gzip);

export function encodingFor(accept: string | undefined, type: string): "br" | "gzip" | undefined {
  if (!accept || !compressible.test(type)) return undefined;
  const offered = accept.split(",").map((part) => part.split(";")[0]?.trim().toLowerCase());
  return offered.includes("br") ? "br" : offered.includes("gzip") ? "gzip" : undefined;
}

const compressed = new Map<string, Promise<Buffer>>();

function compress(file: string, body: Buffer, encoding: "br" | "gzip"): Promise<Buffer> {
  const key = `${encoding} ${statSync(file).mtimeMs} ${file}`;
  let found = compressed.get(key);
  if (!found) {
    found =
      encoding === "br"
        ? brotli(body, {
            params: {
              [constants.BROTLI_PARAM_QUALITY]: 9,
              [constants.BROTLI_PARAM_SIZE_HINT]: body.length,
            },
          })
        : gzipped(body);
    compressed.set(key, found);
  }
  return found;
}

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

type Answer = { file: string; status: number } | { location: string; status: number };

export async function distServer(dirPath: string): Promise<Server> {
  const dir = resolve(dirPath);
  const redirectsFile = join(dir, "_redirects");
  const redirectFor = redirectMatcher(
    existsSync(redirectsFile)
      ? parseRedirects(await readFile(redirectsFile, "utf8"))
      : new Map<string, RedirectRule>(),
  );

  function answer(pathname: string, search: string): Answer {
    let path: string;
    try {
      path = decodeURIComponent(pathname);
    } catch {
      path = pathname;
    }
    const at = join(dir, path);
    if (at.startsWith(dir)) {
      if (path.endsWith("/")) {
        if (isFile(join(at, "index.html"))) return { file: join(at, "index.html"), status: 200 };
      } else {
        if (isFile(at)) return { file: at, status: 200 };
        if (isFile(join(at, "index.html")))
          return { location: `${pathname}/${search}`, status: 301 };
        if (isFile(`${at}.html`)) return { file: `${at}.html`, status: 200 };
      }
    }
    const rule = redirectFor(pathname);
    if (rule && isNotFoundRule(rule)) {
      const page = join(dir, rule.to);
      return { file: isFile(page) ? page : join(dir, "404.html"), status: 404 };
    }
    if (rule) {
      const location = search && !rule.to.includes("?") ? `${rule.to}${search}` : rule.to;
      return { location, status: rule.status };
    }
    return { file: join(dir, "404.html"), status: 404 };
  }

  return createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    const method = request.method ?? "GET";
    const route = searchRoute(url);
    if (route.kind === "search") {
      const found = await serveSearch(route, {
        template: (locale) =>
          readFile(join(dir, localizePath("/search/", locale), "index.html"), "utf8"),
        pagefind: (hreflang) => pagefindIn(join(dir, "pagefind"), hreflang),
      });
      if (found) return sendResponse(found, response, method);
    }
    const deploy = process.env.CONTEXT;
    let negotiation = negotiate({ method, pathname: url.pathname, accept: request.headers.accept });
    let result = answer(url.pathname, url.search);
    if (negotiation.kind === "twin") {
      const twin = join(dir, negotiation.twin);
      if (isFile(twin)) result = { file: twin, status: 200 };
      else negotiation = { kind: "page", vary: true };
    }
    // Lower case, so a Content-Type here replaces the one from the extension.
    const extra = Object.fromEntries(
      Object.entries(result.status < 400 ? headersFor(negotiation, deploy) : {}).map(
        ([name, value]) => [name.toLowerCase(), value],
      ),
    );
    if ("location" in result) {
      response.writeHead(result.status, { location: result.location, ...extra });
      response.end();
      return;
    }
    const found = isFile(result.file);
    const plain = found ? await readFile(result.file) : Buffer.from("Not found");
    const headers: Record<string, string> = {
      "content-type": types[extname(result.file).toLowerCase()] ?? "application/octet-stream",
      ...extra,
    };
    const accept = request.headers["accept-encoding"];
    const encoding = found
      ? encodingFor(
          Array.isArray(accept) ? accept.join(",") : accept,
          headers["content-type"] ?? "",
        )
      : undefined;
    const body = encoding ? await compress(result.file, plain, encoding) : plain;
    if (encoding) headers["content-encoding"] = encoding;
    response.writeHead(result.status, headers);
    response.end(method === "HEAD" ? undefined : body);
  });
}
