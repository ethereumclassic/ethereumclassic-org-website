import { z } from "astro/zod";
import { baseObject } from "./base";
import {
  type ImageFunction,
  idList,
  isoDate,
  peertubeNeedsInstance,
  translatable,
  url,
  utcTime,
  videoRefObject,
} from "./fields";

export const eventKinds = [
  "summit",
  "call",
  "incident",
  "milestone",
  "community",
  "development",
  "governance",
  "markets",
] as const;

export function eventObject(image: ImageFunction) {
  return baseObject("event", image).extend({
    kind: z.enum(eventKinds),
    chain: z.enum(["etc", "eth"]).optional(),
    date: isoDate,
    time: utcTime.optional(),
    dateEnd: isoDate.optional(),
    block: z.number().int().nonnegative().optional(),
    blockEnd: z.number().int().nonnegative().optional(),
    caption: translatable(z.string().min(1)).optional(),
    series: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    video: videoRefObject.optional(),
    join: url.optional(),
    reorgDepth: z.number().int().positive().optional(),
    doubleSpent: z
      .object({
        etc: z.number().nonnegative().optional(),
        usd: z.number().nonnegative().optional(),
      })
      .strict()
      .optional(),
    location: translatable(z.string().min(1)).optional(),
    speakers: idList(),
    managed: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    canonical: url.optional(),
  });
}

export function eventSchema(image: ImageFunction) {
  return eventObject(image).superRefine((value, ctx) => {
    for (const key of ["reorgDepth", "doubleSpent"] as const) {
      if (value[key] !== undefined && value.kind !== "incident") {
        ctx.addIssue({ code: "custom", path: [key], message: `${key} is for incidents` });
      }
    }
    if (
      value.blockEnd !== undefined &&
      (value.block === undefined || value.blockEnd < value.block)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["blockEnd"],
        message: "blockEnd needs a block at or before it",
      });
    }
    if (value.dateEnd && value.dateEnd < value.date) {
      ctx.addIssue({ code: "custom", path: ["dateEnd"], message: "dateEnd is before date" });
    }
    if (value.video) peertubeNeedsInstance(value.video, ctx);
  });
}
