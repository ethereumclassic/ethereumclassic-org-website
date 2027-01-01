import { appendFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { contentSecurityPolicy, disabledFeatures, securityHeaders } from "../security/headers";

export { disabledFeatures };

// Netlify sends noindex on deploy previews but not on the latest branch deploy, so every
// non-production build adds it. Edge Function responses skip _headers and set it themselves.

const immutable = "Cache-Control: public, max-age=31536000, immutable";

export const immutablePaths = [
  "/_astro/*",
  "/pagefind/fragment/*",
  "/pagefind/index/*",
  "/pagefind/filter/*",
  "/pagefind/*.pf_meta",
] as const;

export const CACHE_RULES = `${immutablePaths.map((path) => `${path}\n  ${immutable}\n`).join("")}/entities.jsonl\n  Content-Type: application/x-ndjson; charset=utf-8\n`;

export const NOINDEX_RULE = "/*\n  X-Robots-Tag: noindex\n";

export const SECURITY_RULE = `/*\n${Object.entries(securityHeaders)
  .map(([name, value]) => `  ${name}: ${value}\n`)
  .join("")}`;

/** The search function reads the policy from this file (netlify/functions/search.mts). */
export const CSP_FILE = "_csp.txt";

export function cspRule(policy: string): string {
  return `/*\n  Content-Security-Policy: ${policy}\n`;
}

export async function writeContentSecurityPolicy(
  dist: string,
  scriptHashes: readonly string[],
): Promise<string> {
  const policy = contentSecurityPolicy(scriptHashes);
  await appendFile(join(dist, "_headers"), `\n${cspRule(policy)}`);
  await writeFile(join(dist, CSP_FILE), policy);
  return policy;
}

export function headerRules(context: string | undefined): string {
  const always = `${CACHE_RULES}\n${SECURITY_RULE}`;
  return context && context !== "production" ? `${always}\n${NOINDEX_RULE}` : always;
}

export default function netlifyHeaders(): AstroIntegration {
  return {
    name: "netlify-headers",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const context = process.env.CONTEXT;
        await appendFile(fileURLToPath(new URL("_headers", dir)), `\n${headerRules(context)}`);
        if (context && context !== "production") {
          logger.info(`CONTEXT=${context}, added X-Robots-Tag: noindex to _headers`);
        }
      },
    },
  };
}
