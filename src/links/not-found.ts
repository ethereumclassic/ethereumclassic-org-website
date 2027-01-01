// Plain code with no Node or Deno imports, so the Edge Function and the unit tests can share it.

const assetPrefixes = ["/_astro/", "/pagefind/", "/.netlify/", "/.well-known/"];
const assetExtensions =
  /\.(?:css|js|mjs|map|json|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|txt|xml|webmanifest)$/i;
const probes = /\.(?:php|aspx?|cgi|env|ini|sql|bak)$|\/wp-|\/\.git|\/cgi-bin\//i;

export function recordsPath(path: string): boolean {
  if (path.length > 200) return false;
  if (assetPrefixes.some((p) => path.startsWith(p))) return false;
  if (assetExtensions.test(path) || probes.test(path)) return false;
  return true;
}
