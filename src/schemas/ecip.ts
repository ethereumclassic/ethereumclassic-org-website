import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, isoDate, url } from "./fields";

export const ecipStatuses = [
  "draft",
  "last-call",
  "accepted",
  "final",
  "active",
  "replaced",
  "rejected",
  "withdrawn",
  "superseded",
  "deferred",
] as const;

export const ecipTypes = ["standards-track", "meta", "informational"] as const;

export const ecipCategories = ["core", "networking", "interface", "erc", "ecbp"] as const;

const kebab = (value: unknown) =>
  typeof value === "string" ? value.trim().toLowerCase().replace(/\s+/g, "-") : value;

export function ecipObject(image: ImageFunction) {
  return baseObject("ecip", image).extend({
    number: z.number().int().positive(),
    ecipStatus: z.preprocess(kebab, z.enum(ecipStatuses)),
    ecipType: z.preprocess(kebab, z.enum(ecipTypes)).optional(),
    ecipCategory: z.preprocess(kebab, z.enum(ecipCategories)).optional(),
    created: isoDate.optional(),
    url: url.optional(),
  });
}

export const ecipSchema = ecipObject;
