import { z } from "astro/zod";
import { parse } from "yaml";
import raw from "../../content/announcement.yaml?raw";
import { enabledLocales } from "../i18n/locales";
import { localizePath } from "../i18n/paths";

const perLocale = z.record(z.string(), z.string().trim().min(1));

export const announcementSchema = z
  .object({
    enabled: z.boolean().default(false),
    id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, "id is lower case words joined by hyphens"),
    allPages: z.boolean().default(false),
    tone: z.enum(["note", "caution"]).default("note"),
    lead: perLocale.optional(),
    text: perLocale,
    link: z.object({ href: z.string().min(1), label: perLocale }).optional(),
  })
  .strict();

export type AnnouncementConfig = z.infer<typeof announcementSchema>;

export function parseAnnouncement(source: string): AnnouncementConfig {
  const config = announcementSchema.parse(parse(source) ?? {});
  if (config.enabled) {
    const fields: [string, Record<string, string> | undefined][] = [
      ["text", config.text],
      ["lead", config.lead],
      ["link.label", config.link?.label],
    ];
    for (const [name, values] of fields) {
      if (!values) continue;
      const missing = enabledLocales.filter((l) => !values[l.code]).map((l) => l.code);
      if (missing.length > 0) {
        throw new Error(`content/announcement.yaml: ${name} has no ${missing.join(", ")}`);
      }
    }
  }
  return config;
}

export interface Announcement {
  id: string;
  tone: "note" | "caution";
  lead?: string;
  text: string;
  link?: { href: string; label: string };
}

export function announcementFor(
  config: AnnouncementConfig,
  page: { locale: string; landing: boolean },
): Announcement | undefined {
  if (!config.enabled) return undefined;
  if (!config.allPages && !page.landing) return undefined;
  const pick = (values: Record<string, string>) => values[page.locale] ?? values.en;
  const href = config.link?.href;
  return {
    id: config.id,
    tone: config.tone,
    lead: config.lead ? pick(config.lead) : undefined,
    text: pick(config.text),
    link:
      config.link && href
        ? {
            href: href.startsWith("/") ? localizePath(href, page.locale) : href,
            label: pick(config.link.label),
          }
        : undefined,
  };
}

export const announcement: AnnouncementConfig = parseAnnouncement(raw);

export const dismissedKey = "announcement-dismissed";

export const dismissedScript = (id: string): string =>
  `try{if(localStorage.getItem(${JSON.stringify(dismissedKey)})===${JSON.stringify(id)})document.documentElement.dataset.announcementClosed=""}catch(e){}`;
