// pnpm pqai:baseline writes src/pqai/baseline.json, the first stage of the drawing on /pqai/. Run
// it once, on the day the baseline stands for.

import { readFileSync, writeFileSync } from "node:fs";
import { readClientNodes } from "../../src/live/client-nodes";

const file = "src/pqai/baseline.json";
const { day } = JSON.parse(readFileSync(file, "utf8")) as { day: string };
const nodes = await readClientNodes({ fetch, timeoutMs: 15_000 });
writeFileSync(file, `${JSON.stringify({ day, ...nodes }, null, 2)}\n`);
console.log(`${file}: ${JSON.stringify(nodes.counts)} at ${nodes.checkedAt}`);
