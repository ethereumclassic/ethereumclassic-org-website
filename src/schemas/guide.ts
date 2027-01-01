import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, idList, lifecycleField } from "./fields";
import { platforms } from "./project";

export function guideObject(image: ImageFunction) {
  return baseObject("guide", image).extend({
    difficulty: z.enum(["beginner", "intermediate", "advanced"]).optional(),
    platforms: z.array(z.enum(platforms)).default([]),
    authors: idList(),
    lifecycle: lifecycleField,
  });
}

export const guideSchema = guideObject;
