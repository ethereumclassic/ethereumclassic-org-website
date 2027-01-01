// pnpm serve:dist [--port 4322] [--dir dist]
// Serves a finished build the way Netlify does, _redirects and the
// `markdown` Edge Function's negotiation included, for the Playwright tests.
// See src/integrations/dist-server.ts.

import { distServer } from "../src/integrations/dist-server";

function option(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  return at >= 0 ? (process.argv[at + 1] ?? fallback) : fallback;
}

const dir = option("dir", "dist");
const port = Number(option("port", "4322"));

(await distServer(dir)).listen(port, () => {
  console.log(`Serving ${dir} at http://localhost:${port}`);
});
