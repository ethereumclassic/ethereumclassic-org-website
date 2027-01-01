import { z } from "astro/zod";
import { baseObject } from "./base";
import {
  entityId,
  type ImageFunction,
  type LocaleField,
  pageDisclaimers,
  translatable,
} from "./fields";
import { platforms } from "./project";
import { query } from "./query";

export const hubTableColumns = [
  ...platforms,
  "windows-amd",
  "windows-nvidia",
  "linux-amd",
  "linux-nvidia",
] as const;
export type HubTableColumn = (typeof hubTableColumns)[number];

const featuredKey = z
  .string()
  .regex(
    /^(?:(?:post|video|news|resource)\/)?[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "featured takes ids, or records as <kind>/<id>",
  );

export const sectionDisplays = ["rows", "tiles", "cards", "names"] as const;
export type SectionDisplay = (typeof sectionDisplays)[number];

export const hubSection = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1).optional(),
    query,
    except: z.array(entityId).min(1).optional(),
    table: z.array(z.enum(hubTableColumns)).min(1).optional(),
    display: z.enum(sectionDisplays).optional(),
    columns: z.number().int().min(1).max(3).optional(),
    wideFrom: z.number().int().min(1).optional(),
    wide: z.boolean().optional(),
  })
  .strict();

export function hubObject(image: ImageFunction) {
  return baseObject("hub", image).extend({
    sections: translatable(z.array(hubSection)).default([]),
    featured: z.array(featuredKey).default([]),
    disclaimer: z.enum(pageDisclaimers).optional(),
  });
}

export const hubSchema = hubObject;

const sectionTitle = z.strictObject({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
});

/**
 * Locale files translate section titles and descriptions by position, in the same order as
 * index.md. Queries stay in index.md so a translation cannot change what a section lists.
 */
export const hubLocaleFields: Record<string, LocaleField> = {
  sections: {
    schema: z.array(sectionTitle),
    merge(english, translation, file) {
      const base = Array.isArray(english) ? (english as Record<string, unknown>[]) : [];
      if (!Array.isArray(translation)) {
        throw new Error(`${file}: sections must be a list with one title per section`);
      }
      translation.forEach((item, i) => {
        if (item && typeof item === "object" && "query" in item) {
          throw new Error(`${file}: sections[${i}].query: queries stay in index.md`);
        }
      });
      const parsed = z.array(sectionTitle).safeParse(translation);
      if (!parsed.success) {
        const issue = parsed.error.issues[0];
        throw new Error(`${file}: sections.${issue?.path.join(".")}: ${issue?.message}`);
      }
      if (parsed.data.length !== base.length) {
        throw new Error(
          `${file}: sections has ${parsed.data.length} items and index.md has ${base.length}, give one title per section in the same order`,
        );
      }
      return base.map((section, i) => ({
        ...section,
        title: parsed.data[i]?.title ?? section.title,
        ...((parsed.data[i]?.description ?? section.description)
          ? { description: parsed.data[i]?.description ?? section.description }
          : {}),
      }));
    },
  },
};
