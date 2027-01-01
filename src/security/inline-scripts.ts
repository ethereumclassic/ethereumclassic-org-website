import { createHash } from "node:crypto";

const scriptPattern = /<script(\s[^>]*)?>([\s\S]*?)<\/script\s*>/gi;
const typePattern = /\stype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;

function runs(type: string | undefined): boolean {
  if (!type) return true;
  const value = type.trim().toLowerCase();
  return (
    value === "" || value === "module" || /^(text|application)\/(java|ecma)script$/.test(value)
  );
}

export function inlineScriptHashes(html: string): string[] {
  const hashes = new Set<string>();
  for (const match of html.matchAll(scriptPattern)) {
    const attrs = match[1] ?? "";
    if (/\ssrc\s*=/i.test(attrs)) continue;
    const type = typePattern.exec(attrs);
    if (!runs(type ? (type[1] ?? type[2] ?? type[3]) : undefined)) continue;
    const body = match[2] ?? "";
    if (body === "") continue;
    hashes.add(`sha256-${createHash("sha256").update(body, "utf8").digest("base64")}`);
  }
  return [...hashes];
}
