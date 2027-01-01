import { defineConfig, devices } from "@playwright/test";

// Browsers from nixpkgs (playwright-driver.browsers) must match the @playwright/test version in
// package.json.
const port = Number(process.env.PLAYWRIGHT_PORT ?? 4322);
const serveOnly = process.env.PLAYWRIGHT_SERVE_ONLY === "1";
const serve = `pnpm serve:dist --port ${port}`;

export default defineConfig({
  testDir: "tests",
  testMatch: "smoke.spec.ts",
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  timeout: 60_000,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // serve-dist applies _redirects like Netlify, which astro preview does not. Never reuse a
  // running server: it would serve a stale dist/ and skip the build checks.
  webServer: {
    command: serveOnly ? serve : `NEOCLASSIC_LIVE_OFFLINE=1 pnpm build && ${serve}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 600_000,
  },
});
