import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, iconFields, lifecycleField, partialDate } from "./fields";
import { linkSchema } from "./project";

export function orgObject(image: ImageFunction) {
  return baseObject("org", image).extend({
    ...iconFields(image),
    founded: partialDate.optional(),
    lifecycle: lifecycleField,
    links: z.array(linkSchema).default([]),
  });
}

export const orgSchema = orgObject;
