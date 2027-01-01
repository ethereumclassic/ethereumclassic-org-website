import { createReadStream } from "node:fs";
import { copyFile, mkdir, readdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { remoteBase, remoteCacheDir } from "../images/remote";

export const keepDays = 30;

export async function prune(dir: string, now = Date.now()): Promise<string[]> {
  const names = await readdir(dir).catch(() => [] as string[]);
  const kept: string[] = [];
  for (const name of names) {
    const file = join(dir, name);
    const { mtimeMs } = await stat(file);
    if (now - mtimeMs > keepDays * 86_400_000) await rm(file, { force: true });
    else kept.push(name);
  }
  return kept;
}

export default function remoteImages(): AstroIntegration {
  const out = () => join(remoteCacheDir(), "out");
  return {
    name: "remote-images",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(remoteBase, (req, res, next) => {
          const name = (req.url ?? "").split("?")[0]?.replace(/^\/+/, "") ?? "";
          if (!/^[\w-]+\.webp$/.test(name)) return next();
          const stream = createReadStream(join(out(), name));
          stream.on("error", () => next());
          stream.on("open", () => res.setHeader("content-type", "image/webp"));
          stream.pipe(res);
        });
      },
      "astro:build:done": async ({ dir, logger }) => {
        const names = await prune(out());
        const target = fileURLToPath(new URL(`.${remoteBase}`, dir));
        await mkdir(target, { recursive: true });
        for (const name of names) await copyFile(join(out(), name), join(target, name));
        logger.info(`copied ${names.length} downloaded pictures to ${remoteBase}`);
      },
    },
  };
}
