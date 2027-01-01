import { z } from "astro/zod";
import { attachmentList } from "./attachments";
import { computedShape } from "./base";
import {
  entityId,
  type ImageFunction,
  idList,
  isoDate,
  keywordList,
  peertubeNeedsInstance,
  postDisclaimers,
  tagList,
  translatable,
  videoRefObject,
} from "./fields";

export { isOpinion, opinionTag } from "./entity-types";

export function postObject(image: ImageFunction) {
  return z.strictObject({
    title: translatable(z.string().min(1)),
    summary: translatable(z.string().min(1)).optional(),
    date: isoDate,
    updated: isoDate.optional(),
    authors: idList(),
    /**
     * The name an author signed the post with, where it differs from their page title. The byline
     * always shows this original name.
     */
    signed: z.record(entityId, z.string().min(1)).optional(),
    byline: z.string().min(1).optional(),
    about: z.array(entityId).max(3).default([]),
    mentions: idList(),
    tags: tagList(),
    keywords: keywordList(),
    series: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    part: z.number().int().nonnegative().optional(),
    disclaimer: z.enum(postDisclaimers).optional(),
    image: image().optional(),
    imageAlt: translatable(z.string()).optional(),
    /** The picture shown when the post is shared, where it differs from `image`. */
    ogImage: image().optional(),
    video: videoRefObject.optional(),
    attachments: attachmentList(),
    unlisted: z.boolean().optional(),
    legacyUrl: z.string().startsWith("/").optional(),
    translation: z.enum(["machine", "human"]).optional(),
    ...computedShape,
  });
}

export function postSchema(image: ImageFunction) {
  return postObject(image).superRefine((value, ctx) => {
    if (value.video) peertubeNeedsInstance(value.video, ctx);
    for (const id of Object.keys(value.signed ?? {})) {
      if (value.authors.includes(id)) continue;
      ctx.addIssue({ code: "custom", path: ["signed", id], message: "is not one of the authors" });
    }
    if ((value.series === undefined) !== (value.part === undefined)) {
      ctx.addIssue({
        code: "custom",
        path: [value.series === undefined ? "series" : "part"],
        message: "a post in a series names both its series and its part",
      });
    }
  });
}
