import { z } from "astro/zod";
import { baseObject } from "./base";
import { type ImageFunction, lifecycleField, url } from "./fields";

export function networkObject(image: ImageFunction) {
  return baseObject("network", image).extend({
    chainId: z.number().int().positive(),
    networkId: z.number().int().positive().optional(),
    testnet: z.boolean().default(false),
    lifecycle: lifecycleField,
    endpoints: z
      .array(
        z
          .object({
            url,
            kind: z.enum(["http", "ws"]).default("http"),
            archive: z.boolean().optional(),
          })
          .strict(),
      )
      .default([]),
  });
}

export const networkSchema = networkObject;
