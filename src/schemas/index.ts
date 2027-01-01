import type { z } from "astro/zod";
import { conceptObject, conceptSchema } from "./concept";
import { disambiguationObject, disambiguationSchema } from "./disambiguation";
import { ecipObject, ecipSchema } from "./ecip";
import { type EntityType, entityFolders, entityTypes, idPattern } from "./entity-types";
import { essayObject, essaySchema } from "./essay";
import { eventObject, eventSchema } from "./event";
import { faqObject, faqSchema } from "./faq";
import {
  botKeys,
  type ImageFunction,
  type LocaleField,
  plainImage,
  translatableKeys,
} from "./fields";
import { forkObject, forkSchema } from "./fork";
import { guideObject, guideSchema } from "./guide";
import { hubLocaleFields, hubObject, hubSchema } from "./hub";
import { networkObject, networkSchema } from "./network";
import { orgObject, orgSchema } from "./org";
import { personObject, personSchema } from "./person";
import { projectObject, projectSchema } from "./project";
import { type ProjectCategory, softwareCategories } from "./project-categories";

export * from "./entity-types";

/**
 * Clients are SoftwareSourceCode because Google's SoftwareApplication result needs a price and a
 * rating or review, which a node client cannot honestly fill.
 */
export function projectSchemaOrg(categories: readonly ProjectCategory[]): string[] {
  const code = categories.includes("client");
  const app = categories.some((c) => c !== "client" && softwareCategories.includes(c));
  const service = categories.some((c) => !softwareCategories.includes(c));
  return [
    ...(code ? ["SoftwareSourceCode"] : []),
    ...(app ? ["SoftwareApplication"] : []),
    ...(service ? ["Organization"] : []),
  ];
}

interface EntityDef<O extends z.ZodObject, S extends z.ZodType> {
  object: (image: ImageFunction) => O;
  schema: (image: ImageFunction) => S;
  infobox: string;
  schemaOrg: readonly string[] | ((data: { categories: readonly ProjectCategory[] }) => string[]);
  localeFields?: Readonly<Record<string, LocaleField>>;
}

const def = <O extends z.ZodObject, S extends z.ZodType>(d: EntityDef<O, S>) => d;

export const entityDefs = {
  project: def({
    object: projectObject,
    schema: projectSchema,
    infobox: "ProjectInfobox",
    schemaOrg: (data) => projectSchemaOrg(data.categories),
  }),
  person: def({
    object: personObject,
    schema: personSchema,
    infobox: "PersonInfobox",
    schemaOrg: ["Person"],
  }),
  org: def({
    object: orgObject,
    schema: orgSchema,
    infobox: "OrgInfobox",
    schemaOrg: ["Organization"],
  }),
  fork: def({
    object: forkObject,
    schema: forkSchema,
    infobox: "ForkInfobox",
    schemaOrg: ["Event"],
  }),
  ecip: def({
    object: ecipObject,
    schema: ecipSchema,
    infobox: "EcipInfobox",
    schemaOrg: ["TechArticle"],
  }),
  concept: def({
    object: conceptObject,
    schema: conceptSchema,
    infobox: "ConceptInfobox",
    schemaOrg: ["DefinedTerm"],
  }),
  essay: def({
    object: essayObject,
    schema: essaySchema,
    infobox: "EssayInfobox",
    schemaOrg: ["Article"],
  }),
  guide: def({
    object: guideObject,
    schema: guideSchema,
    infobox: "GuideInfobox",
    schemaOrg: ["HowTo"],
  }),
  faq: def({
    object: faqObject,
    schema: faqSchema,
    infobox: "FaqInfobox",
    schemaOrg: ["FAQPage"],
  }),
  event: def({
    object: eventObject,
    schema: eventSchema,
    infobox: "EventInfobox",
    schemaOrg: ["Event"],
  }),
  network: def({
    object: networkObject,
    schema: networkSchema,
    infobox: "NetworkInfobox",
    schemaOrg: ["Dataset"],
  }),
  hub: def({
    object: hubObject,
    schema: hubSchema,
    infobox: "HubInfobox",
    schemaOrg: ["CollectionPage"],
    localeFields: hubLocaleFields,
  }),
  disambiguation: def({
    object: disambiguationObject,
    schema: disambiguationSchema,
    infobox: "DisambiguationInfobox",
    schemaOrg: [],
  }),
} satisfies Record<EntityType, EntityDef<z.ZodObject, z.ZodType>>;

export type EntityDefs = typeof entityDefs;

export interface EntityRegistryEntry {
  type: EntityType;
  folder: string;
  collection: EntityType;
  object: (image: ImageFunction) => z.ZodObject;
  schema: (image: ImageFunction) => z.ZodType;
  infobox: string;
  schemaOrg: EntityDef<z.ZodObject, z.ZodType>["schemaOrg"];
  translatable: readonly string[];
  botOwned: readonly string[];
  fields: readonly string[];
  allowsManaged: boolean;
  localeFields: Readonly<Record<string, LocaleField>>;
}

export const registry: readonly EntityRegistryEntry[] = entityTypes.map((type) => {
  const d = entityDefs[type] as EntityDef<z.ZodObject, z.ZodType>;
  const object = d.object(plainImage);
  return {
    type,
    folder: entityFolders[type],
    collection: type,
    object: d.object,
    schema: d.schema,
    infobox: d.infobox,
    schemaOrg: d.schemaOrg,
    translatable: translatableKeys(object),
    botOwned: botKeys(object),
    fields: Object.keys(object.shape),
    allowsManaged: "managed" in object.shape,
    localeFields: d.localeFields ?? {},
  };
});

export function registryEntry(type: EntityType): EntityRegistryEntry {
  return registry.find((entry) => entry.type === type) as EntityRegistryEntry;
}

export const dataCollections = {
  videos: { dir: "videos", format: "yaml", idPattern, idHint: "name it <date>-<slug>" },
  news: { dir: "news", format: "yaml", idPattern, idHint: "name it <date>-<slug>" },
  resources: { dir: "resources", format: "yaml", idPattern, idHint: "use kebab-case" },
  feedSources: { dir: "feeds/sources", format: "yaml", idPattern, idHint: "use kebab-case" },
  feedHidden: { dir: "feeds/hidden", format: "yaml", idPattern, idHint: "use kebab-case" },
  facts: { dir: "data/facts", format: "yaml", idPattern, idHint: "use a kebab-case key" },
  metrics: {
    dir: "data/metrics",
    format: "json",
    idPattern: /^\d{4}-(0[1-9]|1[0-2])$/,
    idHint: "name it <yyyy-mm>.json",
  },
  traffic: {
    dir: "data/traffic",
    format: "json",
    idPattern: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
    idHint: "name it <yyyy-mm-dd>.json",
  },
  archive: {
    dir: "data/archive",
    format: "yaml",
    idPattern: /^[0-9a-f]{8,64}$/,
    idHint: "name it by the URL's hex hash",
  },
} as const satisfies Record<
  string,
  { dir: string; format: "yaml" | "json"; idPattern: RegExp; idHint: string }
>;

export type DataCollection = keyof typeof dataCollections;
