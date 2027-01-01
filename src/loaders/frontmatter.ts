// YAML is parsed with the core schema, so a bare date stays a string for the schemas.

import { parse } from "yaml";

export interface ParsedMarkdown {
  data: Record<string, unknown>;
  body: string;
  frontmatter: string;
}

const fence = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

export function parseYaml(source: string, file: string): unknown {
  try {
    return parse(source, { prettyErrors: true });
  } catch (error) {
    throw new Error(`${file}: invalid YAML. ${(error as Error).message}`);
  }
}

export function splitFrontmatter(raw: string, file: string): ParsedMarkdown {
  const text = raw.replace(/^\uFEFF/, "");
  const match = text.match(fence);
  if (!match) return { data: {}, body: text, frontmatter: "" };
  const data = parseYaml(match[1] ?? "", file) ?? {};
  if (typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`${file}: frontmatter must be a YAML mapping`);
  }
  return {
    data: data as Record<string, unknown>,
    body: text.slice(match[0].length),
    frontmatter: match[0],
  };
}
