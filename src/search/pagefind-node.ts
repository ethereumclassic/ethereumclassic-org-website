// Node's fetch has no file: URLs, so a wrapper answers Pagefind's index reads from disk for the
// folders loaded here and passes everything else to the real fetch.

import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { metaWeights, type PagefindResult } from "../components/search/pagefind";

export interface ServerPagefind {
  search: (
    term: string | null,
    options?: Record<string, unknown>,
  ) => Promise<{ results: PagefindResult[] } | null>;
}

interface PagefindModule {
  createInstance: (options: Record<string, unknown>) => ServerPagefind & {
    options: (options: Record<string, unknown>) => Promise<void>;
  };
}

const roots = new Set<string>();
let wrapped = false;

function wrapFetch() {
  if (wrapped) return;
  wrapped = true;
  const original = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const href = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (href.startsWith("file:")) {
      const path = fileURLToPath(href.replace(/[?#].*$/, ""));
      if ([...roots].some((root) => path.startsWith(root))) {
        try {
          return new Response(await readFile(path));
        } catch {
          return new Response(null, { status: 404 });
        }
      }
    }
    return original(input, init);
  };
}

/**
 * Node's own import(). Astro closes the Vite module runner that loads the config, so a plain
 * import() here fails in astro dev.
 */
const nativeImport = new Function("url", "return import(url)") as (url: string) => Promise<unknown>;

const instances = new Map<string, Promise<ServerPagefind>>();

/**
 * pagefind.js picks its index from the document's lang, so a stand-in document names it while the
 * instance is made.
 */
export function pagefindIn(dir: string, hreflang: string): Promise<ServerPagefind> {
  const root = resolve(dir) + sep;
  const key = `${root}\0${hreflang}`;
  let instance = instances.get(key);
  if (!instance) {
    instance = (async () => {
      wrapFetch();
      roots.add(root);
      // Pagefind shares its WASM backend across instances of the same module. Loading Japanese
      // first can otherwise apply its tokenizer to English.
      const url = pathToFileURL(`${root}pagefind.js`);
      url.searchParams.set("lang", hreflang);
      const { createInstance } = (await nativeImport(url.href)) as PagefindModule;
      const scope = globalThis as { document?: unknown };
      const previous = scope.document;
      scope.document = { querySelector: () => ({ getAttribute: () => hreflang }) };
      let pagefind: ReturnType<PagefindModule["createInstance"]>;
      try {
        pagefind = createInstance({});
      } finally {
        if (previous === undefined) delete scope.document;
        else scope.document = previous;
      }
      // baseUrl keeps result URLs site-relative, pagefind.js would base them on its file: folder.
      await pagefind.options({ baseUrl: "/", ranking: { metaWeights }, excerptLength: 24 });
      return pagefind;
    })();
    instances.set(key, instance);
    instance.catch(() => instances.delete(key));
  }
  return instance;
}
