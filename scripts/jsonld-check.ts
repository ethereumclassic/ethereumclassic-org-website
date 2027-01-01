// pnpm jsonld:check [--dir dist] checks every built page's JSON-LD against
// src/graph/jsonld-rules.ts and exits 1 on any error.

import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { checkJsonLd } from "../src/graph/jsonld-rules";

const at = process.argv.indexOf("--dir");
const dir = resolve(at >= 0 ? (process.argv[at + 1] ?? "dist") : "dist");

async function* pages(root: string): AsyncGenerator<string> {
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_astro" || entry.name === "pagefind" || entry.name === "og") continue;
      yield* pages(path);
    } else if (entry.name.endsWith(".html")) yield path;
  }
}

const script = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
let checked = 0;
const errors: string[] = [];
const notes = new Map<string, number>();
for await (const file of pages(dir)) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(script)) {
    checked++;
    const where = `/${relative(dir, file)}`;
    const findings = checkJsonLd(JSON.parse(match[1] ?? "{}"), where);
    errors.push(...findings.errors);
    for (const note of findings.notes) {
      const kind = note.slice(note.indexOf(": ") + 2);
      notes.set(kind, (notes.get(kind) ?? 0) + 1);
    }
  }
}
for (const error of errors) console.error(error);
for (const [note, count] of notes) console.log(`note: ${count} × ${note}`);
console.log(`${checked} JSON-LD graphs, ${errors.length} errors`);
process.exit(errors.length > 0 ? 1 : 0);
