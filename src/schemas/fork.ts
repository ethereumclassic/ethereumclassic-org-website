import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, idList, isoDate, translatable } from "./fields";

export function forkObject(image: ImageFunction) {
  return baseObject("fork", image).extend({
    chain: z.enum(["etc", "eth"]),
    block: z.number().int().nonnegative().optional(),
    date: isoDate.optional(),
    planned: z.number().int().positive().optional(),
    target: z
      .string()
      .regex(/^\d{4}-Q[1-4]$/)
      .optional(),
    ecips: idList(),
    symbol: z.string().min(1).optional(),
    symbolImage: image().optional(),
    caption: translatable(z.string().min(1)).optional(),
    adopts: idList(),
  });
}

export const forkSchema = forkObject;
