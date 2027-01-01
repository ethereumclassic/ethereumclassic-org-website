// pnpm search:check [words] checks that expected pages lead searches of the last build's index, or
// prints results for the words given.

import { resolve } from "node:path";
import { collectFirst, searchAll, searchLimits } from "../../src/components/search/collect";
import { groupHits, type SearchHit } from "../../src/components/search/search-model";
import { contentRoot } from "../../src/content-root";
import { getGraph } from "../../src/graph/index";
import { retired } from "../../src/graph/select";
import { lifecycleTypes } from "../../src/schemas/entity-types";
import { pagefindIn } from "../../src/search/pagefind-node";

const expected: Record<string, string[]> = {
  "The DAO": ["/why-genesis/", "/dao-fork/", "/dao-hack/"],
  dao: ["/why-genesis/", "/dao-fork/", "/dao-hack/"],
  "dao hack": ["/why-genesis/", "/dao-hack/"],
  history: ["/why-genesis/", "/timeline/"],
  etc: ["/why-classic/"],
  "why classic": ["/why-classic/"],
  "code is law": ["/why-code-is-law/", "/code-is-law/"],
  immutability: ["/why-code-is-law/"],
  decentralization: ["/why-decentralism/"],
  "proof of work": ["/why-proof-of-work/", "/proof-of-work/"],
  "proof of stake": ["/why-proof-of-work/"],
  "monetary policy": ["/why-sound-money/"],
  roadmap: ["/future-classic/"],
  "51% attack": ["/blog/2023-11-21-what-is-a-51-attack/"],
  "buy etc": ["/exchanges/"],
  wallet: ["/wallets/"],
  "mining pool": ["/mining-pools/"],
  node: ["/clients/"],
  metamask: ["/using-metamask-with-etc/", "/metamask/"],
  testnet: ["/networks/", "/mordor/"],
  vitalik: ["/vitalik-buterin/"],
  olympia: ["/olympia/"],
  thanos: ["/thanos/"],
};

const pagefind = await pagefindIn(resolve("dist/pagefind"), "en");

async function hitsFor(term: string): Promise<SearchHit[]> {
  const found = await searchAll(pagefind, term);
  if (!found) throw new Error(`Pagefind gave no answer for "${term}"`);
  const { hits } = await collectFirst(found, term, searchLimits.header);
  return groupHits(hits).flatMap((group) => group.hits);
}

const asked = process.argv.slice(2).join(" ");
if (asked) {
  for (const hit of await hitsFor(asked))
    console.log(`${hit.type.padEnd(9)}${hit.title}  ${hit.url}`);
  process.exit(0);
}

const failures: string[] = [];
for (const [term, urls] of Object.entries(expected)) {
  const got = (await hitsFor(term)).map((hit) => hit.url);
  if (urls.some((url, i) => got[i] !== url))
    failures.push(
      `"${term}" opens on ${got.slice(0, urls.length).join(", ")}, not ${urls.join(", ")}`,
    );
}

const graph = await getGraph(contentRoot());
const gone = new Set([...graph.nodes.values()].filter(retired).map((node) => `/${node.id}/`));
const all = await pagefind.search(null, { filters: { type: { any: [...lifecycleTypes] } } });
const pages = await Promise.all((all?.results ?? []).map((result) => result.data()));
const indexed = pages.filter((page) => gone.has(page.url)).map((page) => page.url);
if (indexed.length)
  failures.push(`${indexed.length} retired pages are in the index, ${indexed[0]} first`);

for (const failure of failures) console.error(failure);
console.log(`${Object.keys(expected).length} searches checked, ${failures.length} problems`);
process.exit(failures.length ? 1 : 0);
