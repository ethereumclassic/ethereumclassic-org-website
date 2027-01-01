import type { z } from "astro/zod";
import { Document, isScalar, visit } from "yaml";
import { postObject, postSchema } from "../../src/schemas/blog";
import { type EntityType, isEntityType } from "../../src/schemas/entity-types";
import { plainImage } from "../../src/schemas/fields";
import { registryEntry } from "../../src/schemas/index";
import {
  newsObject,
  newsSchema,
  resourceObject,
  resourceSchema,
  videoObject,
  videoSchema,
} from "../../src/schemas/records";

export type RecordKind = "post" | "video" | "news" | "resource";
export type FileKind = EntityType | RecordKind;

const tailKeys = ["sameAs", "sources", "redirectFrom", "seeAlso", "relations"];

function shapeKeys(kind: FileKind): string[] {
  if (isEntityType(kind)) return [...registryEntry(kind).fields];
  const objects = {
    post: postObject(plainImage),
    video: videoObject,
    news: newsObject,
    resource: resourceObject,
  };
  return Object.keys(objects[kind].shape);
}

const orders = new Map<FileKind, string[]>();

export function keyOrder(kind: FileKind): string[] {
  let order = orders.get(kind);
  if (!order) {
    const keys = shapeKeys(kind);
    order = [
      ...keys.filter((k) => !tailKeys.includes(k)),
      ...tailKeys.filter((k) => keys.includes(k)),
    ];
    orders.set(kind, order);
  }
  return order;
}

function schemaFor(kind: FileKind): z.ZodType {
  if (isEntityType(kind)) return registryEntry(kind).schema(plainImage);
  return {
    post: postSchema(plainImage),
    video: videoSchema,
    news: newsSchema,
    resource: resourceSchema,
  }[kind];
}

const isPlain = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export function prune(value: unknown): unknown {
  if (Array.isArray(value)) {
    const items = value.map(prune).filter((v) => v !== undefined);
    return items.length ? items : undefined;
  }
  if (isPlain(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, inner] of Object.entries(value)) {
      const next = prune(inner);
      if (next !== undefined) out[key] = next;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === "" || value === null) return undefined;
  return value;
}

export function orderKeys(kind: FileKind, data: Record<string, unknown>): Record<string, unknown> {
  const order = keyOrder(kind);
  const unknown = Object.keys(data).filter((k) => !order.includes(k));
  if (unknown.length) throw new Error(`${kind}: unknown keys ${unknown.join(", ")}`);
  const out: Record<string, unknown> = {};
  for (const key of order) if (key in data) out[key] = data[key];
  return out;
}

export function toYaml(data: unknown): string {
  const doc = new Document(data);
  visit(doc, {
    Seq(_, node) {
      if (node.items.every((item) => isScalar(item) && !String(item.value).includes("\n"))) {
        node.flow = true;
      }
    },
    Map(_, node) {
      const scalars = node.items.every((pair) => isScalar(pair.value));
      if (scalars && node.items.length <= 3 && isLinkLike(node)) node.flow = true;
    },
  });
  return doc.toString({ lineWidth: 0, flowCollectionPadding: false });
}

function isLinkLike(node: { items: { key: unknown }[] }): boolean {
  const keys = node.items.map((pair) => (isScalar(pair.key) ? String(pair.key.value) : ""));
  return keys.includes("url") || keys.includes("person") || keys.includes("github");
}

export function checkData(kind: FileKind, data: unknown, file: string): void {
  const parsed = schemaFor(kind).safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `  ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`${file}: the importer wrote data its schema rejects\n${issues}`);
  }
}

export function markdownFile(
  kind: FileKind,
  data: Record<string, unknown>,
  body: string,
  file: string,
): string {
  const clean = orderKeys(kind, (prune(data) ?? {}) as Record<string, unknown>);
  checkData(kind, clean, file);
  const text = body.replace(/^\n+/, "").replace(/\s+$/, "");
  return `---\n${toYaml(clean)}---\n${text ? `\n${text}\n` : ""}`;
}

export function yamlFile(kind: FileKind, data: Record<string, unknown>, file: string): string {
  const clean = orderKeys(kind, (prune(data) ?? {}) as Record<string, unknown>);
  checkData(kind, clean, file);
  return toYaml(clean);
}
