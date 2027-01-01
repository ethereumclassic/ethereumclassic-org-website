import { z } from "astro/zod";
import { computedKeys } from "./base";
import { postObject } from "./blog";
import { type EntityType, entityTypes } from "./entity-types";
import { plainImage, translatableOf } from "./fields";
import { registryEntry } from "./index";
import { blockCategories } from "./project";
import {
  archiveObject,
  factObject,
  feedSourceObject,
  hiddenObject,
  metricsObject,
  newsObject,
  resourceObject,
  trafficObject,
  videoObject,
} from "./records";

export const schemaBaseUrl = "https://ethereumclassic.org/schemas";

type JsonSchema = Record<string, unknown>;

const metaKeys = ["translatable", "owner"] as const;

export function toJsonSchema(schema: z.ZodType): JsonSchema {
  return z.toJSONSchema(schema, {
    io: "input",
    target: "draft-2020-12",
    unrepresentable: ({ zodSchema, path, message }) => {
      const type = (zodSchema._zod.def as { type: string }).type;
      if (type === "date") return { type: "string", format: "date" };
      if (type === "bigint") return { type: "string", pattern: "^-?\\d+$" };
      throw new Error(`${message} at ${path.join(".")}`);
    },
    override: ({ jsonSchema }) => {
      const out = jsonSchema as Record<string, unknown>;
      for (const key of metaKeys) {
        if (key in out) {
          out[`x-${key}`] = out[key];
          delete out[key];
        }
      }
    },
  }) as JsonSchema;
}

const omitComputed = <T extends z.ZodObject>(object: T) =>
  object.omit(Object.fromEntries(computedKeys.map((k) => [k, true as const])) as never);

function categoryBlockRule(): JsonSchema[] {
  return blockCategories.map((category) => ({
    if: { required: [category] },
    // biome-ignore lint/suspicious/noThenProperty: JSON Schema's if/then keyword.
    then: {
      required: ["categories"],
      properties: { categories: { contains: { const: category } } },
    },
  }));
}

export function entityJsonSchema(type: EntityType): JsonSchema {
  const schema = toJsonSchema(omitComputed(registryEntry(type).object(plainImage)));
  return {
    $id: `${schemaBaseUrl}/${type}.json`,
    title: `${type} frontmatter`,
    ...schema,
    ...(type === "project" ? { allOf: categoryBlockRule() } : {}),
  };
}

export function localeJsonSchema(type: EntityType): JsonSchema {
  return {
    $id: `${schemaBaseUrl}/${type}.locale.json`,
    title: `${type} locale file frontmatter`,
    ...toJsonSchema(
      translatableOf(registryEntry(type).object(plainImage), registryEntry(type).localeFields),
    ),
  };
}

export const recordObjects = {
  post: omitComputed(postObject(plainImage)),
  video: videoObject,
  news: newsObject,
  resource: resourceObject,
  "feed-source": feedSourceObject,
  "feed-hidden": hiddenObject,
  fact: factObject,
  metrics: metricsObject,
  traffic: trafficObject,
  archive: archiveObject,
} as const;

export function allJsonSchemas(): Record<string, JsonSchema> {
  const out: Record<string, JsonSchema> = {};
  for (const type of entityTypes) {
    out[`${type}.json`] = entityJsonSchema(type);
    out[`${type}.locale.json`] = localeJsonSchema(type);
  }
  for (const [name, object] of Object.entries(recordObjects)) {
    out[`${name}.json`] = {
      $id: `${schemaBaseUrl}/${name}.json`,
      title: `${name} record`,
      ...toJsonSchema(object),
    };
  }
  return out;
}
