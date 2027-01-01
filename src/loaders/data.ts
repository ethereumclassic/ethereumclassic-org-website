import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Loader } from "astro/loaders";
import { contentRoot, projectPath } from "../content-root";
import { codeFingerprints } from "./code-fingerprint";
import { listDataFiles } from "./folder";
import { parseYaml } from "./frontmatter";
import { serialised } from "./serial";
import { reloadOnContentChange } from "./watch";

export interface DataLoaderOptions {
  name: string;
  dir: string;
  format: "yaml" | "json";
  idPattern: RegExp;
  idHint: string;
}

const extensions = { yaml: [".yaml", ".yml"], json: [".json"] } as const;

export function dataLoader(options: DataLoaderOptions): Loader {
  return {
    name: options.name,
    async load(ctx) {
      const root = contentRoot();
      const run = async () => {
        const code = codeFingerprints().entry;
        const dir = join(root, options.dir);
        const seen = new Map<string, string>();
        for (const { name, path } of await listDataFiles(dir, extensions[options.format])) {
          const file = projectPath(path);
          const id = name.replace(/\.(ya?ml|json)$/, "");
          if (!options.idPattern.test(id)) {
            throw new Error(`${file}: "${id}" is not a valid id, ${options.idHint}`);
          }
          const existing = seen.get(id);
          if (existing) throw new Error(`${file}: id "${id}" is already used by ${existing}`);
          seen.set(id, file);
          const raw = await readFile(path, "utf8");
          const digest = ctx.generateDigest({ raw, code });
          if (ctx.store.get(id)?.digest === digest) continue;
          let data: unknown;
          if (options.format === "json") {
            try {
              data = JSON.parse(raw);
            } catch (error) {
              throw new Error(`${file}: invalid JSON. ${(error as Error).message}`);
            }
          } else {
            data = parseYaml(raw, file);
          }
          if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new Error(`${file}: a record is one mapping`);
          }
          const parsed = await ctx.parseData({
            id,
            filePath: file,
            data: data as Record<string, unknown>,
          });
          ctx.store.set({ id, data: parsed, filePath: file, digest });
        }
        for (const key of ctx.store.keys()) {
          if (!seen.has(key)) ctx.store.delete(key);
        }
      };
      const queue = () => serialised(`${options.name}:${root}`, run);
      await queue();
      reloadOnContentChange(ctx.watcher, root, ctx.logger, queue);
    },
  };
}
