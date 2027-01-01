import { z } from "astro/zod";
import { relations } from "../graph/relations";
import { entityTypes, recordKinds } from "./entity-types";
import { eventKinds } from "./event";
import { entityId } from "./fields";
import { channelKinds, dappKinds, exchangeKinds, lifecycleStatuses, walletKinds } from "./project";
import { projectCategories } from "./project-categories";
import { resourceKinds } from "./records";

const relationNames = relations.flatMap((r) => [r.name, r.inverse]);

export const queryKinds = [
  ...new Set<string>([
    ...walletKinds,
    ...exchangeKinds,
    ...dappKinds,
    ...channelKinds,
    ...eventKinds,
    "opinion",
    ...resourceKinds,
  ]),
] as [string, ...string[]];

export const querySortKeys = ["title", "date", "block", "order", "added"] as const;
type SortKey = (typeof querySortKeys)[number];

const sortAliases = { name: "title" } as const satisfies Record<string, SortKey>;

const sortKey = z
  .enum([...querySortKeys, ...(Object.keys(sortAliases) as (keyof typeof sortAliases)[])])
  .transform((key): SortKey => (key in sortAliases ? sortAliases[key as "name"] : key) as SortKey);

export const queryObject = z
  .object({
    type: z.enum([...entityTypes, ...recordKinds]).optional(),
    category: z.enum(projectCategories).optional(),
    relation: z.enum(relationNames as [string, ...string[]]).optional(),
    id: entityId.optional(),
    tag: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "tags are kebab-case")
      .optional(),
    kind: z.enum(queryKinds).optional(),
    lifecycle: z.enum(lifecycleStatuses).optional(),
    chain: z.enum(["etc", "eth"]).optional(),
    sort: sortKey.optional(),
    order: z.enum(["asc", "desc"]).optional(),
    limit: z.coerce.number().int().positive().optional(),
  })
  .strict();

export const query = queryObject.superRefine((value, ctx) => {
  if (value.relation && !value.id) {
    ctx.addIssue({ code: "custom", path: ["id"], message: "a relation query needs an id" });
  }
  if (value.category && value.type && value.type !== "project") {
    ctx.addIssue({ code: "custom", path: ["category"], message: "categories belong to projects" });
  }
  if (!value.type && !value.category && !value.relation) {
    ctx.addIssue({ code: "custom", message: "a query needs a type, a category or a relation" });
  }
});

export type Query = z.output<typeof query>;
