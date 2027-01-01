import { defineCollection } from "astro:content";
import { blogLoader } from "./loaders/blog";
import { dataLoader } from "./loaders/data";
import { wikiLoader } from "./loaders/wiki";
import { postSchema } from "./schemas/blog";
import { type EntityType, entityTypes } from "./schemas/entity-types";
import { type DataCollection, dataCollections, type EntityDefs, entityDefs } from "./schemas/index";
import {
  archiveSchema,
  factSchema,
  feedSourceSchema,
  hiddenSchema,
  metricsSchema,
  newsSchema,
  resourceSchema,
  trafficSchema,
  videoSchema,
} from "./schemas/records";

function entityCollection<T extends EntityType>(type: T) {
  const schema = entityDefs[type].schema as EntityDefs[T]["schema"];
  return defineCollection({
    loader: wikiLoader(type),
    schema: ({ image }) => schema(image) as ReturnType<EntityDefs[T]["schema"]>,
  });
}

type EntityCollections = { [T in EntityType]: ReturnType<typeof entityCollection<T>> };

const entityCollections = Object.fromEntries(
  entityTypes.map((type) => [type, entityCollection(type)]),
) as EntityCollections;

const dataSchemas = {
  videos: videoSchema,
  news: newsSchema,
  resources: resourceSchema,
  feedSources: feedSourceSchema,
  feedHidden: hiddenSchema,
  facts: factSchema,
  metrics: metricsSchema,
  traffic: trafficSchema,
  archive: archiveSchema,
} satisfies Record<DataCollection, unknown>;

function dataCollection<K extends DataCollection>(name: K) {
  return defineCollection({
    loader: dataLoader({ name: `neoclassic-${name}`, ...dataCollections[name] }),
    schema: dataSchemas[name] as (typeof dataSchemas)[K],
  });
}

export const collections = {
  ...entityCollections,
  blog: defineCollection({ loader: blogLoader(), schema: ({ image }) => postSchema(image) }),
  videos: dataCollection("videos"),
  news: dataCollection("news"),
  resources: dataCollection("resources"),
  feedSources: dataCollection("feedSources"),
  feedHidden: dataCollection("feedHidden"),
  facts: dataCollection("facts"),
  metrics: dataCollection("metrics"),
  traffic: dataCollection("traffic"),
  archive: dataCollection("archive"),
};
