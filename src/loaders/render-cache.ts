// Outlives Astro's content store, which config changes and `astro build --force` empty. The key
// must hash everything a render reads, or a stale render is served.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { deserialize, serialize } from "node:v8";
import type { LoaderContext } from "astro/loaders";
import { cacheMode } from "../build-cache";

export type Rendered = Awaited<ReturnType<LoaderContext["renderMarkdown"]>>;

export interface RenderCache {
  key(inputs: unknown): string;
  get(key: string): Rendered | undefined;
  keep(key: string, rendered: Rendered): void;
  save(): void;
}

let lockfileHash: string | undefined;

function lockfile(root: string): string {
  if (lockfileHash === undefined) {
    try {
      lockfileHash = createHash("sha256")
        .update(readFileSync(join(root, "pnpm-lock.yaml")))
        .digest("hex");
    } catch {
      lockfileHash = "none";
    }
  }
  return lockfileHash;
}

export function renderSalt(config: LoaderContext["config"], mode: string): string {
  const {
    vite: _vite,
    integrations: _integrations,
    adapter: _adapter,
    server: _server,
    ...rest
  } = config;
  return createHash("sha256")
    .update(JSON.stringify(rest))
    .update(`\0${lockfile(fileURLToPath(config.root))}\0${process.version}\0${mode}`)
    .digest("hex");
}

const keepsNothing: RenderCache = { key: () => "", get: () => undefined, keep() {}, save() {} };

export function renderCache(
  ctx: Partial<Pick<LoaderContext, "config">>,
  name: string,
): RenderCache {
  if (!ctx.config || cacheMode() === "off") return keepsNothing;
  const mode = String(import.meta.env?.MODE ?? process.env.NODE_ENV ?? "production");
  const salt = renderSalt(ctx.config, mode);
  const key = (inputs: unknown) =>
    createHash("sha256").update(salt).update(JSON.stringify(inputs)).digest("base64url");
  const dir = join(fileURLToPath(ctx.config.cacheDir), "renders");
  // The mode is part of every key, so a dev server and a check sharing a file would each throw the
  // other's renders away.
  const file = join(dir, `${name}.${mode}.v8`);
  const keysFile = join(dir, `${name}.${mode}.keys.json`);
  let earlier: Map<string, Rendered> | undefined;
  let earlierKeys: Set<string> | undefined;
  let kept = new Map<string, Rendered>();
  let changed = false;
  const renders = () => {
    if (!earlier) {
      try {
        earlier = deserialize(readFileSync(file)) as Map<string, Rendered>;
        if (!(earlier instanceof Map)) earlier = new Map();
      } catch {
        earlier = new Map();
      }
    }
    return earlier;
  };
  const keys = () => {
    if (!earlierKeys) {
      try {
        earlierKeys = new Set(JSON.parse(readFileSync(keysFile, "utf8")) as string[]);
      } catch {
        earlierKeys = new Set();
      }
    }
    return earlierKeys;
  };
  const write = (path: string, data: string | Buffer) => {
    const temp = `${path}.${process.pid}`;
    try {
      writeFileSync(temp, data);
      renameSync(temp, path);
    } catch {
      rmSync(temp, { force: true });
    }
  };
  return {
    key,
    get(k) {
      return renders().get(k);
    },
    keep(k, rendered) {
      if (!keys().has(k)) changed = true;
      kept.set(k, rendered);
    },
    save() {
      if (changed || keys().size !== kept.size) {
        mkdirSync(dir, { recursive: true });
        write(file, serialize(kept));
        write(keysFile, JSON.stringify([...kept.keys()]));
      }
      // Do not keep the renders here too. A build holding a second copy ran 1.7 GB higher.
      earlierKeys = new Set(kept.keys());
      earlier = undefined;
      kept = new Map();
      changed = false;
    },
  };
}
