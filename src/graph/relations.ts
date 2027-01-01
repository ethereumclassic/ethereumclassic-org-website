// Relations are stored on one side only, the side named here, and the build computes the inverse.

import { type EntityType, entityTypes, type NodeKind } from "../schemas/entity-types";

const anyEntity: readonly EntityType[] = entityTypes;

export interface Relation {
  name: string;
  inverse: string;
  from: readonly NodeKind[];
  to: readonly NodeKind[];
  field: "relations" | string;
  label: string;
  inverseLabel: string;
  jsonld?: string;
  inverseJsonld?: string;
}

export const relations = [
  {
    name: "maintainedBy",
    inverse: "maintains",
    from: ["project", "network", "guide"],
    to: ["org", "person"],
    field: "relations",
    label: "Maintained by",
    inverseLabel: "Maintains",
    jsonld: "maintainer",
  },
  {
    name: "implements",
    inverse: "implementedBy",
    from: ["project"],
    to: ["ecip", "fork", "concept"],
    field: "relations",
    label: "Implements",
    inverseLabel: "Implemented by",
  },
  {
    name: "activates",
    inverse: "activatedIn",
    from: ["fork"],
    to: ["ecip"],
    field: "ecips",
    label: "Activates",
    inverseLabel: "Activated in",
  },
  {
    name: "adopts",
    inverse: "adoptedIn",
    from: ["fork"],
    to: ["fork"],
    field: "adopts",
    label: "Adopts",
    inverseLabel: "Adopted in",
  },
  {
    name: "supersedes",
    inverse: "supersededBy",
    from: ["ecip", "project", "concept", "guide", "network"],
    to: ["ecip", "project", "concept", "guide", "network"],
    field: "relations",
    label: "Supersedes",
    inverseLabel: "Superseded by",
  },
  {
    name: "forkOf",
    inverse: "forkedInto",
    from: ["project", "network"],
    to: ["project", "network"],
    field: "relations",
    label: "Fork of",
    inverseLabel: "Forked into",
    jsonld: "isBasedOn",
  },
  {
    name: "partOf",
    inverse: "hasPart",
    from: anyEntity,
    to: anyEntity,
    field: "relations",
    label: "Part of",
    inverseLabel: "Has part",
    jsonld: "isPartOf",
    inverseJsonld: "hasPart",
  },
  {
    name: "author",
    inverse: "authored",
    from: ["post", "essay", "guide"],
    to: ["person", "org"],
    field: "authors",
    label: "Author",
    inverseLabel: "Authored",
    jsonld: "author",
  },
  {
    name: "about",
    inverse: "subjectOf",
    from: ["post", "video", "news", "resource"],
    to: anyEntity,
    field: "about",
    label: "About",
    inverseLabel: "Subject of",
    jsonld: "about",
    inverseJsonld: "subjectOf",
  },
  {
    name: "mentions",
    inverse: "mentionedBy",
    from: ["post", "video"],
    to: anyEntity,
    field: "mentions",
    label: "Mentions",
    inverseLabel: "Mentioned by",
    jsonld: "mentions",
  },
  {
    name: "speaker",
    inverse: "spokeAt",
    from: ["event"],
    to: ["person", "org"],
    field: "speakers",
    label: "Speakers",
    inverseLabel: "Spoke at",
    jsonld: "performer",
    inverseJsonld: "performerIn",
  },
  {
    name: "seeAlso",
    inverse: "seeAlso",
    from: anyEntity,
    to: anyEntity,
    field: "seeAlso",
    label: "See also",
    inverseLabel: "See also",
  },
] as const satisfies readonly Relation[];

export type RelationName = (typeof relations)[number]["name"];

export const relationByName = new Map<string, Relation>(relations.map((r) => [r.name, r]));
export const relationByInverse = new Map<string, Relation>(relations.map((r) => [r.inverse, r]));

export function isSymmetric(relation: Relation): boolean {
  return relation.name === relation.inverse;
}

export function nestedRelationsFor(kind: NodeKind): Relation[] {
  return relations.filter(
    (r) => r.field === "relations" && (r.from as readonly NodeKind[]).includes(kind),
  );
}

export function fieldRelationsFor(kind: NodeKind): Relation[] {
  return relations.filter(
    (r) => r.field !== "relations" && (r.from as readonly NodeKind[]).includes(kind),
  );
}

export function allowsTarget(relation: Relation, kind: NodeKind): boolean {
  return (relation.to as readonly NodeKind[]).includes(kind);
}
