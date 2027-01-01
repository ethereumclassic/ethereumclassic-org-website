// pnpm new <type> <id> writes content/wiki/<folder>/<id>/index.md from the type's template.
// NEOCLASSIC_CONTENT picks another root.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { contentRoot, projectPath } from "../src/content-root";
import {
  entityFolders,
  entityTypes,
  idPattern,
  isEntityType,
  isReservedId,
} from "../src/schemas/entity-types";
import { entityTemplate } from "../src/schemas/template";

export async function newEntity(type: string, id: string, root = contentRoot()): Promise<string> {
  if (!isEntityType(type)) {
    throw new Error(`"${type}" is not a type. Types: ${entityTypes.join(", ")}`);
  }
  if (!idPattern.test(id) || isReservedId(id)) {
    throw new Error(`"${id}" is not a valid id, use lowercase kebab-case ASCII`);
  }
  for (const other of entityTypes) {
    const taken = join(root, "wiki", entityFolders[other], id);
    if (existsSync(taken)) throw new Error(`${projectPath(taken)} already exists`);
  }
  const dir = join(root, "wiki", entityFolders[type], id);
  await mkdir(dir, { recursive: true });
  const file = join(dir, "index.md");
  await writeFile(file, entityTemplate(type, id), { flag: "wx" });
  return file;
}

const isMain = process.argv[1]?.endsWith("scripts/new.ts");
if (isMain) {
  const [type, id] = process.argv.slice(2);
  if (!type || !id) {
    console.error(`usage: pnpm new <type> <id>\ntypes: ${entityTypes.join(", ")}`);
    process.exit(1);
  }
  try {
    console.log(`wrote ${projectPath(await newEntity(type, id))}`);
  } catch (error) {
    console.error((error as Error).message);
    process.exit(1);
  }
}
