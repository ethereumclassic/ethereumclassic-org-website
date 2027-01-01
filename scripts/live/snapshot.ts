// pnpm live:snapshot writes src/live/snapshot.json, the build's fallback figures. Unanswered
// figures keep their old value as stale. It reads a full day of blocks.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { collect } from "../../src/live/collect";
import { parseLiveDoc } from "../../src/live/types";

const DAY_OF_BLOCKS = 7_200;

const path = fileURLToPath(new URL("../../src/live/snapshot.json", import.meta.url));

export async function writeSnapshot(file = path) {
  const previous = parseLiveDoc(JSON.parse(await readFile(file, "utf8").catch(() => "null")));
  if (previous?.releases) previous.releases.checkedAt = new Date(0).toISOString();
  const doc = await collect({ previous, coldBlocks: DAY_OF_BLOCKS });
  await writeFile(file, `${JSON.stringify(doc, null, 2)}\n`);
  return doc;
}

if (process.argv[1]?.endsWith("scripts/live/snapshot.ts")) {
  const doc = await writeSnapshot();
  const stale = Object.values(doc.figures).filter((f) => f.stale).length;
  console.log(
    `${Object.keys(doc.figures).length} figures, ${stale} stale, failed: ${doc.failed.join(", ") || "none"}`,
  );
}
