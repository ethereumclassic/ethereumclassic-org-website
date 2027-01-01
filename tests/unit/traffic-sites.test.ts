import { expect, test } from "vitest";
import {
  addSites,
  type DayAnalytics,
  newSiteId,
  oldSiteId,
  sitesOn,
} from "../../src/traffic/analytics";

const day = (pageViews: number | undefined, path: string, count: number): DayAnalytics => ({
  pageViews,
  visitors: 10,
  topPages: [
    { path: "/", count },
    { path, count: 1 },
  ],
  topReferrers: [],
  topMissing: [],
  topCountries: [],
  errors: pageViews === undefined ? ["pageviews: answered 404"] : [],
});

test("each day is read from the site that served the domain, and the day it moved from both", () => {
  expect(sitesOn("2027-01-09", "2027-01-10")).toEqual([oldSiteId]);
  expect(sitesOn("2027-01-10", "2027-01-10")).toEqual([oldSiteId, newSiteId]);
  expect(sitesOn("2027-01-11", "2027-01-10")).toEqual([newSiteId]);
});

test("two sites of one day add up, and half a count is no count", () => {
  expect(addSites([day(100, "/old/", 60), day(50, "/new/", 30)])).toMatchObject({
    pageViews: 150,
    visitors: 20,
    topPages: [
      { path: "/", count: 90 },
      { path: "/old/", count: 1 },
    ],
  });
  const half = addSites([day(100, "/a/", 60), day(undefined, "/b/", 30)]);
  expect(half.pageViews).toBeUndefined();
  expect(half.errors).toHaveLength(1);
});
