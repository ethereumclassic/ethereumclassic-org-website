import { z } from "astro/zod";
import { baseObject } from "./base";
import {
  address,
  botOwned,
  hexColor,
  type ImageFunction,
  iconFields,
  isoDate,
  lifecycleField,
  lifecycleStatuses,
  spdx,
  url,
} from "./fields";
import { type ProjectCategory, projectCategories } from "./project-categories";

export { type ProjectCategory, projectCategories };

export const linkKinds = [
  "homepage",
  "docs",
  "repo",
  "app",
  "blog",
  "x",
  "discord",
  "telegram",
  "github",
  "explorer",
] as const;

export const linkSchema = z
  .object({ kind: z.enum(linkKinds), url, label: z.string().min(1).optional() })
  .strict();

export const platforms = [
  "web",
  "ios",
  "android",
  "macos",
  "windows",
  "linux",
  "hardware",
  "browser-extension",
] as const;

export { lifecycleStatuses };

export const reportOutcomes = ["delisted", "cleared", "unresolved"] as const;

export const projectReport = z
  .object({
    by: z.string().min(1),
    url,
    date: isoDate,
    reason: z.string().min(1),
    outcome: z.enum(reportOutcomes).optional(),
  })
  .strict();

export const gpuVendors = ["amd", "nvidia"] as const;

export const syncModes = ["snap", "full", "archive", "light"] as const;

export const waspStates = ["release", "branch", "none"] as const;

export const exchangeKinds = [
  "trust-minimizing",
  "spot",
  "derivatives",
  "cross-chain-swap",
  "nft",
  "other",
] as const;

export const dappKinds = ["finance", "games", "identity", "nfts", "other"] as const;

export const walletKinds = ["web", "browser-extension", "hardware", "software", "other"] as const;

export const channelKinds = [
  "discord",
  "telegram",
  "x",
  "reddit",
  "chat",
  "development-chat",
  "regional-telegram",
  "forum",
  "video",
  "regional-x",
  "regional-website",
] as const;

const networkEndpoint = z
  .object({
    url,
    network: z.string().optional(),
    label: z.string().min(1).optional(),
    archive: z.boolean().optional(),
  })
  .strict();

export const categoryBlocks = {
  pool: z
    .object({
      fee: z.number().min(0).max(100).optional(),
      payoutScheme: z.array(z.string().min(1)).optional(),
      minPayout: z.number().nonnegative().optional(),
      regions: z.array(z.string().min(1)).optional(),
      stratum: z.array(z.string().min(1)).optional(),
    })
    .strict(),
  exchange: z
    .object({
      kinds: z.array(z.enum(exchangeKinds)).optional(),
      pairs: z.array(z.string().min(1)).optional(),
      kyc: z.enum(["required", "optional", "none"]).optional(),
    })
    .strict(),
  wallet: z
    .object({
      kinds: z.array(z.enum(walletKinds)).optional(),
      custody: z.enum(["self", "custodial"]).optional(),
      hardwareSupport: z.array(z.string().min(1)).optional(),
    })
    .strict(),
  rpc: z
    .object({
      endpoints: z.array(networkEndpoint).optional(),
      archive: z.boolean().optional(),
      rateLimits: z.string().optional(),
    })
    .strict(),
  client: z
    .object({
      language: z.string().min(1).optional(),
      license: spdx.optional(),
      syncModes: z.array(z.enum(syncModes)).optional(),
      wasp: z.enum(waspStates).optional(),
    })
    .strict(),
  dapp: z
    .object({
      kinds: z.array(z.enum(dappKinds)).optional(),
      contracts: z.array(z.object({ address, label: z.string().optional() }).strict()).optional(),
      chains: z.array(z.string().min(1)).optional(),
    })
    .strict(),
  merchant: z
    .object({
      accepts: z.array(z.string().min(1)).optional(),
      location: z.string().optional(),
    })
    .strict(),
  explorer: z
    .object({
      endpoints: z.array(networkEndpoint).optional(),
    })
    .strict(),
  channel: z
    .object({
      kinds: z.array(z.enum(channelKinds)).optional(),
    })
    .strict(),
  "mining-software": z
    .object({
      gpus: z.array(z.enum(gpuVendors)).optional(),
    })
    .strict(),
} satisfies Partial<Record<ProjectCategory, z.ZodObject>>;

export const blockCategories = Object.keys(categoryBlocks) as (keyof typeof categoryBlocks)[];

export const trustSchema = z
  .object({
    openSource: z.object({ repo: url, license: spdx.optional() }).strict().optional(),
    audits: z.array(url).optional(),
    verifiedContracts: z.array(address).optional(),
    ipfsFrontend: z.string().min(1).optional(),
    testSuite: url.optional(),
  })
  .strict();

export function projectObject(image: ImageFunction) {
  return baseObject("project", image).extend({
    categories: z.array(z.enum(projectCategories)).min(1),
    ...iconFields(image),
    images: z.array(image()).default([]),
    color: hexColor.optional(),
    links: z.array(linkSchema).default([]),
    platforms: z.array(z.enum(platforms)).default([]),
    trust: trustSchema.optional(),
    lifecycle: lifecycleField,
    reports: z.array(projectReport).optional(),
    added: isoDate.optional(),
    reviewed: botOwned(isoDate).optional(),
    latestRelease: botOwned(
      z.object({ tag: z.string().min(1), date: isoDate.optional(), url: url.optional() }).strict(),
    ).optional(),
    ...(Object.fromEntries(
      blockCategories.map((category) => [category, categoryBlocks[category].optional()]),
    ) as { [K in keyof typeof categoryBlocks]: z.ZodOptional<(typeof categoryBlocks)[K]> }),
  });
}

export function blockNeedsCategory(
  value: { categories: readonly string[] } & Record<string, unknown>,
  ctx: z.RefinementCtx,
): void {
  for (const category of blockCategories) {
    if (value[category] !== undefined && !value.categories.includes(category)) {
      ctx.addIssue({
        code: "custom",
        path: [category],
        message: `the ${category} block needs "${category}" in categories`,
      });
    }
  }
}

export function projectSchema(image: ImageFunction) {
  return projectObject(image).superRefine(blockNeedsCategory);
}
