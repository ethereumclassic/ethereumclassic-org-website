import { localizePath } from "../i18n/paths";
import type { EntityType } from "../schemas/entity-types";

export const entityPath = (id: string): string => `/${id}/`;

export function pagePath(kind: "news" | "resource", id: string): undefined;
export function pagePath(kind: "post" | "video" | EntityType, id: string): string;
export function pagePath(kind: string, id: string): string | undefined;
export function pagePath(kind: string, id: string): string | undefined {
  if (kind === "post") return `/blog/${id}/`;
  if (kind === "video") return `/videos/${id}/`;
  if (kind === "news" || kind === "resource") return undefined;
  return entityPath(id);
}

export function entityUrl(id: string, locale: string): string {
  return localizePath(entityPath(id), locale);
}
