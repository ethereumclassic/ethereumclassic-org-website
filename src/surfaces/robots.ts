// Every crawler, AI crawlers included, may read the whole site by intent. Non-production deploys
// disallow everything so a preview never competes with the real site.

export const contentSignal = "search=yes, ai-input=yes, ai-train=yes";

export function robotsTxt(site: string, context: string | undefined): string {
  const base = site.replace(/\/+$/, "");
  const preview = context !== undefined && context !== "production";
  return [
    "# Content Signals, https://contentsignals.org",
    "User-agent: *",
    `Content-Signal: ${contentSignal}`,
    preview ? "Disallow: /" : "Allow: /",
    "",
    `Sitemap: ${base}/sitemap-index.xml`,
    "",
  ].join("\n");
}
