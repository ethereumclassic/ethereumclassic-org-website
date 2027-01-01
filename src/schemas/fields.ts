import type { ImageFunction } from "astro/content/config";
import { z } from "astro/zod";
import { idPattern } from "./entity-types";

export type { ImageFunction };

export interface FieldMeta {
  translatable?: boolean;
  owner?: "bot";
}

type AnySchema = z.ZodType;

export function translatable<S extends AnySchema>(schema: S): S {
  return schema.meta({ translatable: true }) as S;
}

export function botOwned<S extends AnySchema>(schema: S): S {
  return schema.meta({ owner: "bot" }) as S;
}

/**
 * Zod keeps .meta() on the exact schema it was called on, and .optional() or .default() wrap it,
 * so walk inward.
 */
export function metaOf(schema: AnySchema): FieldMeta {
  const out: Record<string, unknown> = {};
  let current: AnySchema | undefined = schema;
  while (current) {
    const found = z.globalRegistry.get(current) as Record<string, unknown> | undefined;
    for (const [key, value] of Object.entries(found ?? {})) {
      if (!(key in out)) out[key] = value;
    }
    const def = current._zod.def as {
      type: string;
      innerType?: AnySchema;
      in?: AnySchema;
    };
    current = def.innerType ?? (def.type === "pipe" ? def.in : undefined);
  }
  return out as FieldMeta;
}

type Shape = Record<string, AnySchema>;

export function keysWhere(object: { shape: Shape }, test: (meta: FieldMeta) => boolean): string[] {
  return Object.keys(object.shape).filter((key) => test(metaOf(object.shape[key] as AnySchema)));
}

export function translatableKeys(object: { shape: Shape }): string[] {
  return keysWhere(object, (meta) => meta.translatable === true);
}

export function botKeys(object: { shape: Shape }): string[] {
  return keysWhere(object, (meta) => meta.owner === "bot");
}

export function translatableOf<T extends z.ZodObject>(
  object: T,
  localeFields: Readonly<Record<string, LocaleField>> = {},
) {
  const mask = Object.fromEntries(translatableKeys(object).map((key) => [key, true as const]));
  const overrides = Object.fromEntries(
    Object.entries(localeFields).map(([key, field]) => [key, field.schema.optional()]),
  );
  return object
    .pick(mask as never)
    .partial()
    .extend({ translation: z.enum(["machine", "human"]).optional(), ...overrides })
    .strict();
}

export interface LocaleField {
  schema: z.ZodType;
  merge(english: unknown, translation: unknown, file: string): unknown;
}

export const entityId = z.string().regex(idPattern, "ids are lowercase kebab-case ASCII");

export const idList = () => z.array(entityId).default([]);

/**
 * Loaders parse YAML with the core schema, so dates arrive as strings. A Date from another YAML
 * parser is turned back into one.
 */
export const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.iso.date(),
);

export const partialDate = z.preprocess(
  (value) =>
    value instanceof Date
      ? value.toISOString().slice(0, 10)
      : typeof value === "number"
        ? String(value)
        : value,
  z
    .string()
    .regex(
      /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/,
      "use YYYY, YYYY-MM or YYYY-MM-DD",
    ),
);

export const utcTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "times are HH:MM in UTC");

export const url = z.url();

export const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "colours are #rrggbb");

export const lifecycleStatuses = ["active", "retired"] as const;

export const lifecycleField = z
  .object({
    status: z.enum(lifecycleStatuses),
    since: partialDate.optional(),
    note: z.string().min(1).optional(),
  })
  .strict()
  .optional();

export const iconBackgrounds = ["light", "dark", "auto"] as const;
export type IconBackground = (typeof iconBackgrounds)[number];

export function iconFields(image: ImageFunction) {
  return {
    icon: image().optional(),
    iconBackground: z.enum(iconBackgrounds).default("auto"),
  };
}

export const address = z
  .string()
  .regex(/^0x[0-9a-fA-F]{40}$/, "addresses are 0x plus 40 hex digits");

/** An SPDX licence expression such as `LGPL-3.0` or `MIT OR Apache-2.0`. */
export const spdx = z
  .string()
  .regex(/^[A-Za-z0-9.+-]+(?: (?:AND|OR|WITH) [A-Za-z0-9.+-]+)*$/, "use an SPDX licence id");

export const tagList = () =>
  z.array(z.string().transform((tag) => tag.trim().toLowerCase().replace(/\s+/g, "-"))).default([]);

/**
 * A search query equal to a keyword puts the page first, so each keyword is a whole query and not
 * a topic.
 */
export const keywordList = () => z.array(z.string().trim().min(2)).default([]);

export const videoProviders = ["youtube", "odysee", "peertube", "x-space"] as const;

export const videoRefShape = {
  provider: z.enum(videoProviders),
  id: z.string().min(1),
  instance: url.optional(),
  offset: z.number().int().nonnegative().optional(),
};

export const videoRefObject = z.object(videoRefShape);

export function peertubeNeedsInstance(
  value: { provider: string; instance?: string },
  ctx: z.RefinementCtx,
): void {
  if (value.provider === "peertube" && !value.instance) {
    ctx.addIssue({
      code: "custom",
      path: ["instance"],
      message: "peertube videos need an instance",
    });
  }
}

export const videoRef = videoRefObject.superRefine(peertubeNeedsInstance);

export const plainImage = (() => z.string()) as unknown as ImageFunction;

export const pageDisclaimers = ["opinion", "verify", "debate"] as const;

export const postDisclaimers = ["debate"] as const;
