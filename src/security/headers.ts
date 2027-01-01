// Netlify applies dist/_headers only to files it serves itself, so function responses take the
// same values from here. No imports, so an Edge Function can load it.

export const disabledFeatures = [
  "camera",
  "microphone",
  "geolocation",
  "payment",
  "usb",
  "browsing-topics",
] as const;

/**
 * No referrer leaves the site, but the video frame asks for its own since the YouTube player will
 * not play without one. HSTS omits subdomains, which are not this site's to promise.
 */
export const securityHeaders: Readonly<Record<string, string>> = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Permissions-Policy": disabledFeatures.map((f) => `${f}=()`).join(", "),
};

export const frameSources = ["https://www.youtube-nocookie.com", "https://odysee.com"] as const;

/**
 * 'wasm-unsafe-eval' is for Pagefind, inline styles for custom properties in style attributes, and
 * data and blob images for the charts and the statue's textures.
 */
export function contentSecurityPolicy(scriptHashes: readonly string[] = []): string {
  const hashes = [...scriptHashes].sort().map((hash) => `'${hash}'`);
  return [
    "default-src 'self'",
    ["script-src 'self' 'wasm-unsafe-eval'", ...hashes].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "worker-src 'self' blob:",
    `frame-src ${frameSources.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}
