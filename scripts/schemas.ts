// pnpm schemas [dir] writes JSON Schemas to generated/schemas/ or the given directory.

import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { projectPath } from "../src/content-root";
import { allJsonSchemas } from "../src/schemas/json-schema";

export async function writeSchemas(dir: string): Promise<string[]> {
  await mkdir(dir, { recursive: true });
  const written: string[] = [];
  for (const [name, schema] of Object.entries(allJsonSchemas())) {
    const file = join(dir, name);
    await writeFile(file, `${JSON.stringify(schema, null, 2)}\n`);
    written.push(file);
  }
  return written;
}

if (process.argv[1]?.endsWith("scripts/schemas.ts")) {
  const dir = resolve(process.argv[2] ?? "generated/schemas");
  const written = await writeSchemas(dir);
  console.log(`wrote ${written.length} schemas to ${projectPath(dir)}`);
}
