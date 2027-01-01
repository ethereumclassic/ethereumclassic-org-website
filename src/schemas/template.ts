import type { z } from "astro/zod";
import { nestedRelationsFor } from "../graph/relations";
import { computedKeys } from "./base";
import { type EntityType, titleFromId } from "./entity-types";
import { plainImage } from "./fields";
import { registryEntry } from "./index";

type Def = {
  type: string;
  innerType?: z.ZodType;
  in?: z.ZodType;
  out?: z.ZodType;
  element?: z.ZodType;
  entries?: Record<string, string>;
  values?: unknown[];
  format?: string;
};

const defOf = (schema: z.ZodType) => schema._zod.def as unknown as Def;

function core(schema: z.ZodType): z.ZodType {
  let current = schema;
  for (;;) {
    const def = defOf(current);
    if (def.innerType) current = def.innerType;
    else if (def.type === "pipe" && def.in && def.out) {
      current = defOf(def.in).type === "transform" ? def.out : def.in;
    } else return current;
  }
}

const enumValues = (schema: z.ZodType): string[] => {
  const def = defOf(core(schema));
  return def.type === "enum" ? Object.values(def.entries ?? {}) : [];
};

const isDate = (schema: z.ZodType) => defOf(core(schema)).format === "date";

function placeholder(key: string, schema: z.ZodType, id: string): string {
  const inner = core(schema);
  const def = defOf(inner);
  if (key === "title") return titleFromId(id);
  if (isDate(schema)) return new Date().toISOString().slice(0, 10);
  const options = enumValues(inner);
  if (options.length) return `${options[0]} # one of ${options.join(", ")}`;
  switch (def.type) {
    case "number":
      return id.match(/\d+/)?.[0] ?? "1";
    case "boolean":
      return "false";
    case "literal":
      return String(def.values?.[0]);
    case "array": {
      const element = def.element ? enumValues(def.element) : [];
      return element.length ? `[${element[0]}] # any of ${element.join(", ")}` : "[] # fill in";
    }
    case "object":
      return "{}";
    default:
      return `Fill in ${key}`;
  }
}

function hint(schema: z.ZodType): string {
  const inner = core(schema);
  const def = defOf(inner);
  if (isDate(schema)) return " YYYY-MM-DD";
  const options = enumValues(inner);
  if (options.length) return ` # one of ${options.join(", ")}`;
  if (def.type === "array") {
    const element = def.element ? enumValues(def.element) : [];
    return element.length ? ` [] # any of ${element.join(", ")}` : " []";
  }
  if (def.type === "object") return " {}";
  return "";
}

const skipped = new Set(["id", "type", "status", "relations", "translation", ...computedKeys]);

export function entityTemplate(type: EntityType, id: string): string {
  const entry = registryEntry(type);
  const shape = entry.object(plainImage).shape as Record<string, z.ZodType>;
  const required: string[] = [];
  const optional: string[] = [];
  for (const [key, field] of Object.entries(shape)) {
    if (skipped.has(key) || entry.botOwned.includes(key)) continue;
    if (field.safeParse(undefined).success) optional.push(`# ${key}:${hint(field)}`);
    else required.push(`${key}: ${placeholder(key, field, id)}`);
  }
  const relations = nestedRelationsFor(type).map((r) => `#   ${r.name}: []`);
  const lines = [
    "---",
    ...required.filter((line) => line.startsWith("title:")),
    "status: stub # stub, draft or stable",
    ...required.filter((line) => !line.startsWith("title:")),
    ...optional,
    ...(relations.length ? ["# relations:", ...relations] : []),
    "---",
    "",
  ];
  return `${lines.join("\n")}\n`;
}
