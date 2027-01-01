// The markdown Edge Function bundles this for Deno, so its one import must have no imports of its
// own and name its .ts extension.

import { isEntitySegment, localeCodes } from "../schemas/reserved-ids.ts";

export const markdownType = "text/markdown; charset=utf-8";

const sectionPage = /^(?:\/([a-z]{2}(?:-[a-z]+)?))?\/(blog|videos)\/([^/.]+)\/?$/;
const rootPage = /^(?:\/([a-z]{2}(?:-[a-z]+)?))?\/([^/.]+)\/?$/;

const isLocale = (code: string | undefined) => code === undefined || localeCodes.includes(code);

export function twinFor(pathname: string): string | undefined {
  const section = pathname.match(sectionPage);
  if (section) {
    const [, locale, kind, id] = section;
    return `${locale ? `/${locale}` : ""}/${kind}/${id}.md`;
  }
  const root = pathname.match(rootPage);
  if (root && isLocale(root[1]) && root[2] && isEntitySegment(root[2])) {
    const [, locale, id] = root;
    return `${locale ? `/${locale}` : ""}/${id}.md`;
  }
  return undefined;
}

interface Preference {
  type: string;
  q: number;
}

function parseAccept(accept: string): Preference[] {
  return accept
    .split(",")
    .map((part) => {
      const [type = "", ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const value = q ? Number(q.slice(2)) : 1;
      return { type: type.trim(), q: Number.isFinite(value) ? value : 0 };
    })
    .filter((p) => p.type);
}

const qualityOf = (prefs: Preference[], type: string): number => {
  const exact = prefs.find((p) => p.type === type);
  if (exact) return exact.q;
  const group = prefs.find((p) => p.type === `${type.split("/")[0]}/*`);
  if (group) return group.q;
  return prefs.find((p) => p.type === "*/*")?.q ?? 0;
};

export function wantsMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false;
  const prefs = parseAccept(accept);
  const markdown = prefs.find((p) => p.type === "text/markdown" || p.type === "text/x-markdown");
  if (!markdown || markdown.q <= 0) return false;
  return markdown.q >= qualityOf(prefs, "text/html");
}

export interface NegotiationRequest {
  method: string;
  pathname: string;
  accept: string | null | undefined;
}

export type Negotiation =
  | { kind: "file" }
  | { kind: "twin"; twin: string }
  | { kind: "page"; vary: boolean };

export function negotiate({ method, pathname, accept }: NegotiationRequest): Negotiation {
  if (pathname.endsWith(".md")) return { kind: "file" };
  const twin = twinFor(pathname);
  if (!twin) return { kind: "page", vary: false };
  const readable = method.toUpperCase() === "GET" || method.toUpperCase() === "HEAD";
  if (readable && wantsMarkdown(accept)) return { kind: "twin", twin };
  return { kind: "page", vary: true };
}

/**
 * Netlify does not apply _headers to Edge Function responses, so noindex is set here outside
 * production.
 */
export function robotsHeaders(deployContext: string | undefined): Record<string, string> {
  return deployContext && deployContext !== "production" ? { "X-Robots-Tag": "noindex" } : {};
}

export function headersFor(
  negotiation: Negotiation,
  deployContext: string | undefined,
): Record<string, string> {
  switch (negotiation.kind) {
    case "file":
      return { "Content-Type": markdownType, ...robotsHeaders(deployContext) };
    case "twin":
      return {
        "Content-Type": markdownType,
        Vary: "Accept",
        "Content-Location": negotiation.twin,
        ...robotsHeaders(deployContext),
      };
    case "page":
      return negotiation.vary ? { Vary: "Accept" } : {};
  }
}

export function withHeaders(response: Response, headers: Record<string, string>): Response {
  const out = new Response(response.body, response);
  for (const [name, value] of Object.entries(headers)) {
    if (name.toLowerCase() === "vary") out.headers.append(name, value);
    else out.headers.set(name, value);
  }
  return out;
}
