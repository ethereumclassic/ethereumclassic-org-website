// Reading order taken from the old site's Learn menu, as entity ids that old addresses redirect
// to.

export const readingOrder: readonly string[] = [
  "faqs",
  "user-faqs",
  "researcher-faqs",
  "investor-faqs",
  "miner-faqs",
  "developer-faqs",
  "contributor-faqs",
  "why-classic",
  "why-code-is-law",
  "why-genesis",
  "why-decentralism",
  "why-eth-btc-etc",
  "why-sound-money",
  "why-proof-of-work",
  "knowledge",
  "courses",
  "ethereum-classic-course",
  "etc-proof-of-work-course",
  "ethereum-classic-foundation",
  "theory",
  "investing",
  "timeline",
  "future-classic",
  "using-metamask-with-etc",
  "videos",
];

const listsInstead = new Set(["faqs", "knowledge", "courses", "videos"]);

export function readNext(id: string): string | undefined {
  if (listsInstead.has(id)) return undefined;
  const i = readingOrder.indexOf(id);
  return i < 0 ? undefined : readingOrder[i + 1];
}
