import type { Context } from "@netlify/types";
import { headersFor, negotiate, withHeaders } from "../../src/surfaces/negotiate.ts";

export default async (request: Request, context: Context): Promise<Response> => {
  const url = new URL(request.url);
  const deploy = context.deploy.context;
  const negotiation = negotiate({
    method: request.method,
    pathname: url.pathname,
    accept: request.headers.get("accept"),
  });
  if (negotiation.kind === "twin") {
    // A fetch, not a rewrite (returning a URL): Netlify serves a rewrite as it is, so the twin
    // would lose Vary: Accept, Content-Location, the Markdown type and the preview noindex.
    const response = await fetch(new URL(negotiation.twin, url), {
      headers: { "user-agent": request.headers.get("user-agent") ?? "" },
    });
    if (response.ok) return withHeaders(response, headersFor(negotiation, deploy));
    return withHeaders(await context.next(), headersFor({ kind: "page", vary: true }, deploy));
  }
  const response = await context.next();
  if (negotiation.kind === "file" && !response.ok) return response;
  return withHeaders(response, headersFor(negotiation, deploy));
};

export const config = {
  pattern: ["^/[^/]+/?$", "^/[^/]+/[^/]+/?$", "^/[^/]+/(blog|videos)/[^/]+/?$"],
  excludedPattern: [
    "^/(_astro|pagefind|media|og|brand|schemas)/",
    "\\.(png|jpe?g|gif|webp|avif|svg|ico|xml|txt|json|jsonl|webmanifest|pdf|js|css)$",
  ],
};
