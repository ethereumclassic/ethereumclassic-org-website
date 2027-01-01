// Kept free of Zod so the index scan and the relation vocabulary can import it without pulling in
// the schemas.

export const entityFolders = {
  project: "projects",
  person: "people",
  org: "orgs",
  fork: "forks",
  ecip: "ecips",
  concept: "concepts",
  essay: "essays",
  guide: "guides",
  faq: "faqs",
  event: "events",
  network: "networks",
  hub: "hubs",
  disambiguation: "disambiguation",
} as const;

export type EntityType = keyof typeof entityFolders;

export const entityTypes = Object.keys(entityFolders) as EntityType[];

export const lifecycleTypes = [
  "project",
  "org",
  "network",
  "guide",
] as const satisfies readonly EntityType[];

export const recordKinds = ["post", "video", "news", "resource"] as const;
export type RecordKind = (typeof recordKinds)[number];

export type NodeKind = EntityType | RecordKind;

export function isEntityType(value: string): value is EntityType {
  return value in entityFolders;
}

export const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export { isReservedId, reservedIds, sectionIndexes } from "./reserved-ids";

/**
 * Blog slugs are lowercase because Netlify answers a mixed-case path with a 301 to its lowercase
 * form.
 */
export const blogSlugPattern = /^[a-z0-9][a-z0-9._-]*$/;

export const opinionTag = "opinion";

export function isOpinion(tags: readonly string[] | undefined): boolean {
  return tags?.includes(opinionTag) ?? false;
}

export function titleFromId(id: string): string {
  const small = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "for", "by", "at"]);
  return id
    .split("-")
    .map((word, i) =>
      i > 0 && small.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}
