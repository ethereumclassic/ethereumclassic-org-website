import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { contentRoot } from "../content-root";
import { getIndex } from "../graph/index-scan";
import { checkRedirects, filterRedirectCheckInput, readRedirectCheckInput } from "../legacy/check";
import { checkDist } from "../legacy/dist-check";
import { joinRedirects, moveRules, redirectFromMap } from "../legacy/moves";
import {
  isNotFoundRule,
  parseRedirects,
  type RedirectRule,
  redirectMatcher,
  redirectsFile,
} from "../legacy/redirects";
import { contentRoutes, routeExists } from "../legacy/routes";

export class LegacyUrlError extends Error {
  override name = "LegacyUrlError";
}

function legacyRoot(): string | undefined {
  const configured = process.env.NEOCLASSIC_LEGACY_ROOT;
  if (configured) return resolve(configured);
  return process.env.NEOCLASSIC_CONTENT ? undefined : process.cwd();
}

async function allRedirects(): Promise<{ text: string; moves: number }> {
  const index = await getIndex(contentRoot());
  const publicRules = existsSync(redirectsFile) ? await readFile(redirectsFile, "utf8") : "";
  const moves = moveRules({
    index,
    redirectFrom: await redirectFromMap(process.cwd(), index.entries.values()),
    taken: new Set(parseRedirects(publicRules).keys()),
  });
  return { text: joinRedirects(publicRules, moves), moves: moves.length };
}

export default function legacyUrls(): AstroIntegration {
  return {
    name: "neoclassic-legacy-urls",
    hooks: {
      "astro:config:setup": async ({ command, logger }) => {
        if (command !== "build") return;
        const root = legacyRoot();
        if (!root) return;
        const input = await readRedirectCheckInput(root, await getIndex(contentRoot()));
        const filtered = filterRedirectCheckInput(input);
        const { checked, errors } = checkRedirects(filtered.input);
        logger.info(
          `${filtered.skippedRedirects} redirect rules and ${filtered.skippedFragments} fragment entries skipped for disabled locales`,
        );
        if (errors.length) {
          const shown = errors.slice(0, 50);
          const more =
            errors.length > shown.length ? `\nand ${errors.length - shown.length} more` : "";
          throw new LegacyUrlError(
            `${errors.length} problems in ${checked} redirects and fragment targets\n${shown.join("\n")}${more}`,
          );
        }
        logger.info(`${checked} redirects and fragment targets all reach a page`);
      },
      "astro:build:done": async ({ dir, logger }) => {
        // Write dist/_redirects before the checks and the link check, which read it.
        const { text, moves } = await allRedirects();
        await writeFile(join(fileURLToPath(dir), "_redirects"), text);
        logger.info(`${moves} redirects for the site's own moves`);
        // Prune unused files only after the link check, which reads the pages and hands over the
        // names they hold.
        const { errors, warnings, pages } = await checkDist(
          fileURLToPath(dir),
          await getIndex(contentRoot()),
        );
        for (const warning of warnings) logger.warn(warning);
        if (errors.length) {
          const shown = errors.slice(0, 50);
          const more =
            errors.length > shown.length ? `\nand ${errors.length - shown.length} more` : "";
          throw new LegacyUrlError(
            `${errors.length} routes out of step with the build\n${shown.join("\n")}${more}`,
          );
        }
        logger.info(`${pages} pages built, every listed route present`);
      },
      "astro:server:setup": ({ server }) => {
        let rules: Promise<(path: string) => RedirectRule | undefined> | undefined;
        let served: Promise<Set<string>> | undefined;
        const load = async () => redirectMatcher(parseRedirects((await allRedirects()).text));
        server.watcher.on("change", (file) => {
          if (resolve(file) === resolve(redirectsFile)) rules = undefined;
          served = undefined;
        });
        server.middlewares.use(async (request, response, next) => {
          if (request.method !== "GET" && request.method !== "HEAD") return next();
          const url = new URL(request.url ?? "/", "http://localhost");
          if (url.pathname.startsWith("/@") || url.pathname.startsWith("/node_modules/"))
            return next();
          rules ??= load();
          let rule: RedirectRule | undefined;
          try {
            rule = (await rules)(url.pathname);
          } catch {
            rules = undefined;
          }
          if (!rule) return next();
          if (isNotFoundRule(rule)) {
            served ??= getIndex(contentRoot()).then(contentRoutes);
            const asked = url.pathname.replace(/\.md$/, "");
            if (routeExists(asked, await served, new Set())) return next();
            request.url = rule.to.replace(/index\.html$/, "");
            const head = response.writeHead.bind(response) as (
              ...args: unknown[]
            ) => typeof response;
            (
              response as unknown as { writeHead: (...args: unknown[]) => typeof response }
            ).writeHead = (status: unknown, ...rest: unknown[]) =>
              head(status === 200 ? 404 : status, ...rest);
            return next();
          }
          const location =
            url.search && !rule.to.includes("?") ? `${rule.to}${url.search}` : rule.to;
          const writeHead = response.writeHead.bind(response) as (
            ...args: unknown[]
          ) => typeof response;
          // Node's implicit header goes through writeHead too, so a page that only sets statusCode
          // is caught as well.
          (
            response as unknown as { writeHead: (...args: unknown[]) => typeof response }
          ).writeHead = (status: unknown, ...rest: unknown[]) =>
            status === 404
              ? writeHead(rule.status, { location, "cache-control": "no-store" })
              : writeHead(status, ...rest);
          next();
        });
      },
    },
  };
}
