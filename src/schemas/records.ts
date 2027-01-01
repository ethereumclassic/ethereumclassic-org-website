import { z } from "astro/zod";
import { defaultLocale, locales } from "../i18n/locales";
import { idList, isoDate, peertubeNeedsInstance, tagList, url, videoRefShape } from "./fields";

export const videoGoneReasons = [
  "removed",
  "private",
  "embedding-disabled",
  "account-closed",
] as const;
export type VideoGoneReason = (typeof videoGoneReasons)[number];

export const videoLifecycle = z
  .object({
    status: z.literal("retired"),
    since: isoDate,
    reason: z.enum(videoGoneReasons),
  })
  .strict();

export const videoObject = z
  .object({
    ...videoRefShape,
    title: z.string().min(1),
    date: isoDate,
    summary: z.string().optional(),
    url: url.optional(),
    duration: z.number().int().positive().optional(),
    channel: z.string().optional(),
    channelUrl: url.optional(),
    about: idList(),
    mentions: idList(),
    tags: tagList(),
    status: z.enum(["published", "pending"]).default("published"),
    source: z.string().optional(),
    legacySlug: z.string().min(1).optional(),
    lifecycle: videoLifecycle.optional(),
  })
  .strict();

export const videoSchema = videoObject.superRefine(peertubeNeedsInstance);

const otherLanguages = locales.map((l) => l.code).filter((code) => code !== defaultLocale);

export const newsObject = z
  .object({
    title: z.string().min(1),
    url,
    date: isoDate,
    summary: z.string().optional(),
    status: z.enum(["published", "pending"]).default("published"),
    source: z.string().optional(),
    publisher: z.string().optional(),
    language: z.enum(otherLanguages).optional(),
    about: idList(),
    tags: tagList(),
    legacySlug: z.string().min(1).optional(),
  })
  .strict();

export const newsSchema = newsObject;

export const resourceKinds = [
  "article",
  "video",
  "tool",
  "book",
  "paper",
  "course",
  "podcast",
  "other",
] as const;

export const resourceObject = z
  .object({
    title: z.string().min(1),
    url: z.union([url, z.string().regex(/^\/media\/[^\s?#]+$/, "a site file is /media/<name>")]),
    kind: z.enum(resourceKinds),
    date: isoDate.optional(),
    creators: z.array(z.string().min(1)).default([]),
    summary: z.string().optional(),
    language: z.string().optional(),
    about: idList(),
    tags: tagList(),
    legacySlug: z.string().min(1).optional(),
  })
  .strict();

export const resourceSchema = resourceObject;

export const feedKinds = [
  "github-releases",
  "atom",
  "rss",
  "youtube",
  "reddit",
  "google-news",
  "x",
] as const;

export const feedSourceObject = z
  .object({
    title: z.string().min(1),
    kind: z.enum(feedKinds),
    repo: z
      .string()
      .regex(/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/, "repo is owner/name")
      .optional(),
    url: url.optional(),
    trusted: z.boolean().default(false),
    target: z.enum(["news", "videos"]).default("news"),
    about: idList(),
    since: isoDate.optional(),
    enabled: z.boolean().default(true),
  })
  .strict();

export const feedSourceSchema = feedSourceObject.superRefine((value, ctx) => {
  if (Boolean(value.repo) === Boolean(value.url)) {
    ctx.addIssue({ code: "custom", message: "a feed source pins exactly one of repo or url" });
  }
});

export const hiddenObject = z
  .object({
    url: url.optional(),
    item: z.string().min(1).optional(),
    reason: z.string().min(1),
    date: isoDate,
    by: z.string().optional(),
  })
  .strict();

export const hiddenSchema = hiddenObject.superRefine((value, ctx) => {
  if (Boolean(value.url) === Boolean(value.item)) {
    ctx.addIssue({ code: "custom", message: "a hidden entry names exactly one of url or item" });
  }
});

export const factObject = z
  .object({
    value: z.union([z.number(), z.string().min(1)]),
    unit: z.string().optional(),
    label: z.string().optional(),
    date: isoDate,
    source: url,
    note: z.string().optional(),
  })
  .strict();

export const factSchema = factObject;

const metricDay = z
  .object({
    date: isoDate,
    height: z.number().int().nonnegative().optional(),
    hashrate: z.number().nonnegative().optional(),
    difficulty: z.number().nonnegative().optional(),
    supply: z.number().nonnegative().optional(),
    transactions: z.number().int().nonnegative().optional(),
  })
  .strict();

const metricSummary = z
  .object({
    hashrate: z.number().nonnegative(),
    difficulty: z.number().nonnegative().optional(),
    blockTime: z.number().positive().optional(),
    endBlock: z.number().int().nonnegative(),
    supply: z.number().nonnegative().optional(),
    transactionsPerDay: z.number().nonnegative().optional(),
    source: z.string().min(1),
  })
  .strict();

export const metricsObject = z
  .object({
    month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
    updated: z.iso.datetime().optional(),
    summary: metricSummary.optional(),
    days: z.array(metricDay).default([]),
  })
  .strict();

export const metricsSchema = metricsObject;

const countRow = (key: string) =>
  z.object({ [key]: z.string(), count: z.number().int().nonnegative() }).strict();

export const trafficObject = z
  .object({
    date: isoDate,
    pageViews: z.number().int().nonnegative().optional(),
    visitors: z.number().int().nonnegative().optional(),
    topPages: z.array(countRow("path")).default([]),
    topReferrers: z.array(countRow("referrer")).default([]),
    topMissing: z.array(countRow("path")).default([]),
    topCountries: z
      .array(
        z
          .object({
            country: z.string().regex(/^[A-Z]{2}$/),
            count: z.number().int().nonnegative(),
          })
          .strict(),
      )
      .optional(),
    bandwidth: z.number().int().nonnegative().optional(),
  })
  .strict();

export const trafficSchema = trafficObject;

export const archiveStatuses = ["alive", "dead", "rotted", "blocked", "unknown"] as const;

export const archiveObject = z
  .object({
    url,
    citedAt: isoDate.optional(),
    status: z.enum(archiveStatuses).default("unknown"),
    since: isoDate.optional(),
    snapshot: url.optional(),
    snapshotAt: isoDate.optional(),
    /**
     * The day a review chose this capture by reading it. The link jobs keep a pinned snapshot, and
     * pinned with no snapshot means none shows the real page, so they do not look again.
     */
    pinned: isoDate.optional(),
    origin: z.enum(["auto", "manual"]).default("auto"),
  })
  .strict();

export const archiveSchema = archiveObject;

export const seriesObject = z
  .object({
    title: z
      .record(z.string(), z.string().trim().min(1))
      .refine((t) => typeof t.en === "string", "the English title is required")
      .optional(),
    page: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    prefix: z.boolean().optional(),
  })
  .strict()
  .refine((s) => s.title !== undefined || s.page !== undefined, {
    message: "a series needs a title, or a page to take it from",
  });
