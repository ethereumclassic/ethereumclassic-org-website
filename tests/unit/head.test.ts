import { expect, test, vi } from "vitest";
import { shareOrigin, shareTitle } from "../../src/layouts/head";

vi.mock("astro:assets", () => ({ getImage: vi.fn() }));
const { ogSizeOf } = await import("../../src/og/page-image");

test("a share card's title leaves out the site's name", () => {
  expect(shareTitle("Wallets · Ethereum Classic", "Ethereum Classic")).toBe("Wallets");
  expect(shareTitle("Ethereum Classic", "Ethereum Classic")).toBe("Ethereum Classic");
});

test("an OG picture keeps the card's shape and is never enlarged", () => {
  expect(ogSizeOf({ width: 2400, height: 1600 })).toEqual({ width: 1200, height: 630 });
  expect(ogSizeOf({ width: 600, height: 600 })).toEqual({ width: 600, height: 315 });
  expect(ogSizeOf({ width: 3000, height: 315 })).toEqual({ width: 600, height: 315 });
});

test("a share card names the site's own address only on netlify.app", () => {
  const site = "https://ethereumclassic.org/";
  const staging = "https://staging.netlify.app";
  expect(shareOrigin(site, { URL: staging })).toBe(staging);
  expect(shareOrigin(site, { URL: "https://ethereumclassic.org" })).toBe(site);
  expect(shareOrigin(site, { URL: "https://netlify.app.example.org" })).toBe(site);
  expect(shareOrigin(site, {})).toBe(site);
});
