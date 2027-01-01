import { z } from "astro/zod";
import { entityId } from "./fields";

export const attachmentSchema = z.strictObject({
  file: z.string().regex(/^\/[^\s?#]+\.pdf$/, "a site path to a PDF, /media/name.pdf"),
  title: z.string().min(1).optional(),
  lang: z
    .string()
    .regex(/^[a-z]{2,3}(-[A-Za-z0-9]+)*$/, "a language tag such as de or zh-Hans")
    .optional(),
  page: entityId.optional(),
});

export type Attachment = z.output<typeof attachmentSchema>;

export const attachmentList = () => z.array(attachmentSchema).default([]);
