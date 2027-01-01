import { z } from "astro/zod";
import { baseObject } from "./base";
import { entityId, type ImageFunction } from "./fields";

export function disambiguationObject(image: ImageFunction) {
  return baseObject("disambiguation", image).extend({
    targets: z.array(entityId).min(2),
  });
}

export const disambiguationSchema = disambiguationObject;
