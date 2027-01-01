import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { pruneAssets } from "../legacy/dist-check";
import { checkLinksInParallel } from "../legacy/link-check-parallel";
import { setIndexedPages } from "./indexed-pages";
import { writeContentSecurityPolicy } from "./netlify-headers";

export class LinkCheckError extends Error {
  override name = "LinkCheckError";
}

export default function linkCheck(): AstroIntegration {
  return {
    name: "neoclassic-link-check",
    hooks: {
      "astro:build:done": async ({ dir, logger, pages: built }) => {
        const dist = fileURLToPath(dir);
        const { pages, links, anchors, errors, assets, indexed, scripts } =
          await checkLinksInParallel(dist, built.length, {
            fragmentTargets: !process.env.NEOCLASSIC_CONTENT,
            assets: true,
            indexed: true,
            scripts: true,
          });
        // Pagefind must run after this, as it reads only the pages listed here.
        setIndexedPages(indexed ?? []);
        const policy = await writeContentSecurityPolicy(dist, scripts ?? []);
        logger.info(
          `Content-Security-Policy names ${scripts?.length ?? 0} inline scripts, ${policy.length} bytes`,
        );
        const pruned = await pruneAssets(dist, assets);
        const mb = (bytes: number) => `${(bytes / 1_048_576).toFixed(1)} MB`;
        if (pruned.removed.length > 0) {
          const freed = pruned.removed.reduce((n, r) => n + r.bytes, 0);
          logger.info(
            `removed ${pruned.removed.length} files no page names from dist/_astro (${mb(freed)}), largest ${pruned.removed[0]?.file}`,
          );
        }
        logger.info(`dist/_astro holds ${pruned.files} files, ${mb(pruned.bytes)}`);
        if (errors.length) {
          const shown = errors.slice(0, 100);
          const more =
            errors.length > shown.length ? `\nand ${errors.length - shown.length} more` : "";
          throw new LinkCheckError(
            `${errors.length} broken internal links on ${pages} pages\n${shown.join("\n")}${more}`,
          );
        }
        logger.info(`${links} internal links on ${pages} pages resolve, ${anchors} with anchors`);
      },
    },
  };
}
