// One slice of the link check, run by checkLinksInParallel
// (src/legacy/link-check-parallel.ts) as its own process.
//   tsx scripts/link-check-shard.ts <dist> <index> <count> <fragmentTargets 0|1> <assets 0|1> <indexed 0|1> <scripts 0|1>
// Prints the slice's result as JSON on stdout.

import { checkLinks } from "../src/legacy/link-check";
import { plannedRoutes } from "../src/legacy/routes";

const [dir, index, count, fragments, assets, indexed, scripts] = process.argv.slice(2);
if (!dir) throw new Error("usage: link-check-shard.ts <dist> <index> <count> <0|1> <0|1> <0|1>");
const result = await checkLinks(dir, {
  planned: plannedRoutes,
  fragmentTargets: fragments === "1",
  shard: { index: Number(index), count: Number(count) },
  assets: assets === "1",
  indexed: indexed === "1",
  scripts: scripts === "1",
});
process.stdout.write(JSON.stringify(result));
