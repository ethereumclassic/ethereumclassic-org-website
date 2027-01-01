import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, idList, isoDate, pageDisclaimers } from "./fields";

export function essayObject(image: ImageFunction) {
  return baseObject("essay", image).extend({
    authors: idList(),
    date: isoDate.optional(),
    disclaimer: z.enum(pageDisclaimers).optional(),
    legacyUrl: z.string().startsWith("/").optional(),
  });
}

export const essaySchema = essayObject;
