// Keep these free of anything a content edit may change: no headings, labels, counts, prose or
// hand-named pages.

import { existsSync } from "node:fs";
import { type APIRequestContext, expect, type Page, test } from "@playwright/test";
import { locales } from "../src/i18n/locales";

interface Node {
  kind: string;
  title: string;
  url: string;
}

const withoutPage = new Set(["news", "resource"]);

async function onePerKind(request: APIRequestContext): Promise<Map<string, Node>> {
  const { site, nodes } = (await (await request.get("/graph.json")).json()) as {
    site: string;
    nodes: Node[];
  };
  const first = new Map<string, Node>();
  for (const node of nodes) {
    if (withoutPage.has(node.kind) || first.has(node.kind) || !node.url.startsWith(site)) continue;
    first.set(node.kind, { ...node, url: new URL(node.url).pathname });
  }
  return first;
}

const fromFunctions = /^\/live(-history)?\.json$/;

async function open(page: Page, path: string): Promise<string[]> {
  const broken: string[] = [];
  const onError = (error: Error) => broken.push(`${path} script error, ${error.message}`);
  const onResponse = (response: { status(): number; url(): string }) => {
    if (response.status() >= 400 && !fromFunctions.test(new URL(response.url()).pathname))
      broken.push(`${path} got ${response.status()}, ${response.url()}`);
  };
  page.on("pageerror", onError);
  page.on("response", onResponse);
  await page.goto(path);
  await expect(page.locator("h1"), path).toHaveCount(1);
  await expect(page.locator("h1"), path).not.toBeEmpty();
  await expect(page.locator("main"), path).toBeVisible();
  await expect(page.locator("[data-site-header]"), path).toBeVisible();
  await expect(page.getByRole("contentinfo"), path).toBeAttached();
  await expect(page, path).toHaveTitle(/\S/);
  const { width, height } = page.viewportSize() ?? { width: 1280, height: 720 };
  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .waitForFunction(() => document.documentElement.scrollWidth <= innerWidth + 1, null, {
      timeout: 3000,
    })
    .catch(() => broken.push(`${path} is wider than a phone`));
  await page.setViewportSize({ width, height });
  page.off("pageerror", onError);
  page.off("response", onResponse);
  return broken;
}

test.beforeEach(async ({ context, baseURL }) => {
  const own = new URL(baseURL ?? "http://localhost").host;
  await context.route(
    (url) => url.protocol.startsWith("http") && url.host !== own,
    (route) => route.abort(),
  );
});

async function linkOn(request: APIRequestContext, path: string, pattern: RegExp): Promise<string> {
  const html = await (await request.get(path)).text();
  const found = [...html.matchAll(/href="(\/[^"#?]*)"/g)].find(([, to]) => pattern.test(to ?? ""));
  if (!found?.[1]) throw new Error(`${path} links to nothing like ${pattern}`);
  return found[1];
}

type Paths = string[] | ((request: APIRequestContext) => Promise<string[]>);

const ofKind =
  (...kinds: string[]): Paths =>
  async (request) => {
    const first = await onePerKind(request);
    return kinds.map((kind) => first.get(kind)?.url ?? `/no-${kind}-in-the-graph/`);
  };

const routes: Record<string, Paths> = {
  "the home page": ["/"],
  "the explore page": ["/explore/"],
  "the news page": ["/news/"],
  "a news view, a year and a tag": async (request) => [
    "/news/blog/",
    await linkOn(request, "/news/", /^\/news\/\d{4}\/$/),
    await linkOn(request, "/news/blog/", /^\/news\/blog\/tag\/[^/]+\/$/),
  ],
  "a blog post": ofKind("post"),
  "the videos page and a video": async (request) => [
    "/videos/",
    (await onePerKind(request)).get("video")?.url ?? "/no-video/",
  ],
  "a wiki page of every kind": async (request) =>
    [...(await onePerKind(request))]
      .filter(([kind]) => kind !== "post" && kind !== "video")
      .map(([, { url }]) => url),
  "the clients hub and its commands": ["/clients/", "/pqai/"],
  "the people pages": ["/people/", "/people/roles/"],
  "the stats pages": ["/stats/", "/stats/network/", "/stats/website/"],
  "the charts page": ["/stats/charts/"],
  "the search page": ["/search/"],
  "the about, brand and legal pages": ["/about/", "/brand/", "/legal/"],
  "the sitemap, feeds and atlas pages": ["/sitemap/", "/sitemap/a-z/", "/feeds/", "/atlas/"],
};

for (const [name, paths] of Object.entries(routes)) {
  test(`opens ${name}`, async ({ page, request }) => {
    const broken: string[] = [];
    for (const path of typeof paths === "function" ? await paths(request) : paths)
      broken.push(...(await open(page, path)));
    expect(broken).toEqual([]);
  });
}

test("every language opens, in its own reading direction", async ({ page }) => {
  await page.goto("/");
  const languages = await page
    .locator('link[rel="alternate"][hreflang]:not([hreflang="x-default"])')
    .evaluateAll((links) =>
      links.map((link) => ({
        lang: link.getAttribute("hreflang") ?? "",
        path: new URL((link as HTMLLinkElement).href).pathname,
      })),
    );
  for (const { lang, path } of languages) {
    expect(await open(page, path)).toEqual([]);
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", lang);
    await expect(html).toHaveAttribute("dir", /^(ar|he)/.test(lang) ? "rtl" : "ltr");
  }
});

test("search finds a page by its title and opens it", async ({ page, request }) => {
  const target = (await onePerKind(request)).get("fork");
  if (!target) throw new Error("the graph lists no fork");
  await page.goto("/explore/");
  await expect(page.locator("[data-site-header] astro-island[ssr]")).toHaveCount(0);
  await page.locator("[data-search-open]").click();
  const dialog = page.locator("[data-search-dialog]");
  await dialog.getByRole("searchbox").fill(target.title);
  const hit = dialog.locator(`[data-search-hit] > a[href="${target.url}"]`).first();
  await expect(hit).toBeVisible();
  // A tap on a hit in Safari on iOS focuses the dialog and not the link. The hits must stay up for
  // the click.
  await dialog.evaluate((el) => el.dispatchEvent(new FocusEvent("focusin", { bubbles: true })));
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done))));
  await expect(hit).toBeVisible();
  await hit.click();
  await expect(page).toHaveURL(new RegExp(`${target.url}$`));
});

test("a table wider than a phone fades at the edge it runs past", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/clients/");
  const table = page.locator("[data-table-wrap].scroll-shade").first();
  await expect(table).toHaveCSS("animation-name", "scroll-shade");
  await expect(table).toHaveCSS("--shade-end", "32px");
});

test("Back returns to the place left on a long page when the browser does not", async ({
  page,
}) => {
  await page.addInitScript(() => {
    history.scrollRestoration = "manual";
  });
  await page.goto("/sitemap/a-z/");
  await page.locator('a[href="#person"]').click();
  const place = () => page.evaluate(() => Math.round(scrollY));
  await expect.poll(place).toBeGreaterThan(1000);
  await page.evaluate(() => scrollBy({ top: 400, behavior: "instant" }));
  const left = await place();
  await page.evaluate(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-az-columns] a[href]")];
    links.find((a) => a.getBoundingClientRect().top > innerHeight / 2)?.click();
  });
  await expect(page).not.toHaveURL(/sitemap/);
  await page.goBack();
  await expect(page).toHaveURL(/sitemap/);
  await expect.poll(place).toBe(left);
});

test("the theme button changes the theme and the next page keeps it", async ({ page }) => {
  await page.goto("/");
  const scheme = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
  const before = await scheme();
  await page.locator("[data-header-tools] [data-theme-toggle][data-ready]").click();
  await expect.poll(scheme).not.toBe(before);
  const after = await scheme();
  await page.goto("/news/");
  expect(await scheme()).toBe(after);
});

test("a video loads its player on a click and not before", async ({ page, request }) => {
  const video = (await onePerKind(request)).get("video");
  if (!video) throw new Error("the graph lists no video");
  await page.goto(video.url);
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.locator("a[data-video-link]").first().click();
  await expect(page.locator("iframe")).toHaveCount(1);
});

test("the links page keeps loading years as it is scrolled", async ({ page }) => {
  await page.goto("/news/links/");
  const end = page.locator("[data-news-infinite]");
  const first = Number((await end.getAttribute("data-next"))?.match(/\d{4}/)?.[0]);
  for (let year = first; year > first - 4; year--) {
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await expect
      .poll(async () => Number((await end.getAttribute("data-next"))?.match(/\d{4}/)?.[0]))
      .toBeLessThan(year);
  }
});

for (const [screen, viewport] of [
  ["a small phone", { width: 320, height: 640 }],
  ["a phone", { width: 390, height: 844 }],
  ["a desktop", { width: 1280, height: 800 }],
] as const) {
  test(`the news tabs stay under the header on ${screen}, clear of their menus`, async ({
    page,
  }, info) => {
    await page.setViewportSize(viewport);
    await page.goto("/news/blog/");
    const bar = page.locator("[data-page-bar]");
    const box = async (selector: string) => {
      const found = await page.locator(selector).boundingBox();
      if (!found) throw new Error(`${selector} is not drawn`);
      return { ...found, right: found.x + found.width, bottom: found.y + found.height };
    };
    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect
      .poll(async () =>
        Math.abs((await box("[data-page-bar]")).y - (await box("[data-site-header]")).bottom),
      )
      .toBeLessThan(1.5);
    for (const theme of ["dark", "light"]) {
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, theme);
      const shots: Buffer[] = [];
      for (const depth of [1000, 1130, 1290]) {
        await page.evaluate((y) => window.scrollTo(0, y), depth);
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(depth);
        const { x, y, width, height } = await box("[data-page-bar]");
        shots.push(
          await page.screenshot({ clip: { x, y, width, height }, animations: "disabled" }),
        );
      }
      expect(
        shots.every((shot) => shot.equals(shots[0] as Buffer)),
        `the bar in ${theme}`,
      ).toBe(true);
    }
    const tabs = await box("[data-page-bar] > div > ul");
    const end = await box("[data-filter-end]");
    expect(tabs.right).toBeLessThanOrEqual(end.x + 0.5);
    expect(end.right).toBeLessThanOrEqual(viewport.width);
    const tab = await box("[data-page-bar] > div > ul > li:first-child a");
    for (const menu of ["tags", "years"]) {
      const summary = `details[data-news-${menu}] > summary`;
      const button = await box(summary);
      expect(Math.abs(button.bottom - tab.bottom)).toBeLessThan(1);
      expect(Math.abs(button.y - tab.y)).toBeLessThan(1);
      await page.locator(summary).click();
      await expect(page.locator("[data-page-bar] details[open]")).toHaveCount(1);
      const panel = await box(`details[data-news-${menu}] > nav`);
      expect(panel.y).toBeGreaterThanOrEqual((await box("[data-page-bar]")).bottom - 1);
      expect(panel.x).toBeGreaterThanOrEqual(0);
      expect(panel.right).toBeLessThanOrEqual(viewport.width);
      expect(panel.bottom).toBeLessThanOrEqual(viewport.height);
      await page.locator(`details[data-news-${menu}] a`).first().click({ trial: true });
      await info.attach(`${screen}, ${menu}`, {
        body: await page.screenshot(),
        contentType: "image/png",
      });
    }
    await page.keyboard.press("Escape");
    await expect(bar.locator("details[open]")).toHaveCount(0);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("pages read and the search form answers", async ({ page, request }) => {
    const target = (await onePerKind(request)).get("fork");
    if (!target) throw new Error("the graph lists no fork");
    await page.goto(target.url);
    await expect(page.locator("main")).toBeVisible();
    await page.goto("/search/");
    const box = page.locator('[data-search="page"] input[name="q"]');
    await box.fill(target.title);
    await box.press("Enter");
    await expect(
      page.locator(`[data-search-server] [data-search-hit] > a[href="${target.url}"]`).first(),
    ).toBeVisible();
  });
});

test("the files for feeds, crawlers and agents are served", async ({ request }) => {
  for (const path of [
    "/rss.xml",
    "/sitemap-index.xml",
    "/robots.txt",
    "/llms.txt",
    "/llms-full.txt",
    "/entities.jsonl",
    "/graph.json",
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect((await response.body()).length, path).toBeGreaterThan(0);
  }
});

test("a page asked for as Markdown answers in Markdown", async ({ request }) => {
  const fork = (await onePerKind(request)).get("fork");
  const response = await request.get(fork?.url ?? "/", { headers: { accept: "text/markdown" } });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/markdown");
});

test("a missing page answers 404 with the site around it", async ({ page }) => {
  const response = await page.goto("/no-such-page-in-the-smoke-test/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("[data-site-header]")).toBeVisible();
});

test("old addresses still lead to a page", async ({ request }) => {
  const { readFile } = await import("node:fs/promises");
  const dist = process.env.PLAYWRIGHT_DIST ?? "dist";
  const leftOut = new Set(
    locales
      .map(({ code }) => code)
      .filter((code) => code !== "en" && !existsSync(`${dist}/${code}`)),
  );
  const rules = (await readFile(`${dist}/_redirects`, "utf8"))
    .split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(([from, to]) => from?.startsWith("/") && to?.startsWith("/") && !/[*:]/.test(from + to))
    .filter(([, to]) => !leftOut.has(to?.split("/")[1] ?? ""))
    .map(([from]) => from as string);
  expect(rules.length).toBeGreaterThan(0);
  const step = Math.max(1, Math.floor(rules.length / 50));
  const lost: string[] = [];
  for (const from of rules.filter((_, i) => i % step === 0)) {
    const { status } = await request.get(from).then((r) => ({ status: r.status() }));
    if (status !== 200) lost.push(`${from} ${status}`);
  }
  expect(lost).toEqual([]);
});

test("the ECIP table filters by status and type, and the address keeps the choice", async ({
  page,
}) => {
  await page.goto("/ecips/");
  const rows = page.locator("[data-table-filter] tbody tr:visible");
  const all = await rows.count();
  await page.locator('a[data-filter="status"][data-value="final"]').click();
  await expect(page).toHaveURL(/\?status=final$/);
  const final = await rows.count();
  expect(final).toBeGreaterThan(0);
  expect(final).toBeLessThan(all);
  await page.locator('a[data-filter="type"][data-value="meta"]').click();
  expect(await rows.count()).toBeLessThan(final);
  await page.reload();
  await expect(page).toHaveURL(/\?status=final&type=meta$/);
  await expect(
    page.locator('[data-table-filter] tbody tr:visible:not([data-type="meta"])'),
  ).toHaveCount(0);
  await page.locator('a[data-filter="type"][data-value=""]').click();
  await page.locator('a[data-filter="status"][data-value=""]').click();
  await expect(rows).toHaveCount(all);
});
