import { z } from "astro/zod";
import { nestedRelationsFor } from "../graph/relations";
import { creditEntry } from "./credits";
import type { EntityType, NodeKind } from "./entity-types";
import {
  entityId,
  type ImageFunction,
  idList,
  isoDate,
  keywordList,
  translatable,
  url,
} from "./fields";

export const entityStatuses = ["stub", "draft", "stable"] as const;

export const sourceSchema = z.union([
  url,
  z.object({ url, title: z.string().optional(), date: isoDate.optional() }).strict(),
]);

export function relationsBlock(kind: NodeKind) {
  const shape = Object.fromEntries(
    nestedRelationsFor(kind).map((relation) => [relation.name, z.array(entityId).optional()]),
  );
  return z.object(shape).strict().default({});
}

export const computedShape = {
  locale: z.string().default("en"),
  translated: z.array(z.string()).default([]),
  bodyLocale: z.string().default("en"),
  inlineLinks: z.array(entityId).default([]),
  credits: z.array(creditEntry).default([]),
};

export const computedKeys = Object.keys(computedShape);

/** The object is strict so a misspelled key fails the build instead of disappearing. */
export function baseObject<T extends EntityType>(type: T, image: ImageFunction) {
  return z.strictObject({
    id: entityId.optional(),
    type: z.literal(type).optional(),
    title: translatable(z.string().min(1)),
    summary: translatable(z.string().min(1)).optional(),
    aliases: translatable(z.array(z.string().min(1))).default([]),
    keywords: keywordList(),
    status: z.enum(entityStatuses).default("draft"),
    image: image().optional(),
    imageAlt: translatable(z.string()).optional(),
    sameAs: z.array(url).default([]),
    sources: z.array(sourceSchema).default([]),
    redirectFrom: z.array(z.string().startsWith("/")).default([]),
    order: z.number().int().optional(),
    translation: z.enum(["machine", "human"]).optional(),
    seeAlso: idList(),
    relations: relationsBlock(type),
    ...computedShape,
  });
}
