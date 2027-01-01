import { z } from "astro/zod";
import { baseObject } from "./base";
import type { ImageFunction } from "./fields";
import { linkSchema } from "./project";
import { roleSchema } from "./roles";

export function personObject(image: ImageFunction) {
  return baseObject("person", image).extend({
    avatar: image().optional(),
    identities: z
      .object({
        github: z.array(z.string().min(1)).default([]),
        names: z.array(z.string().min(1)).default([]),
      })
      .strict()
      .default({ github: [], names: [] }),
    links: z.array(linkSchema).default([]),
    roles: z.array(roleSchema).default([]),
  });
}

export const personSchema = personObject;
