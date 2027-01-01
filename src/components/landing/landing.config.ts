import { SUPPLY_CAP } from "../../live/derive";
import type { FigureKey } from "../../live/types";

export type DoorIcon =
  | "wallet"
  | "etc"
  | "node"
  | "code"
  | "pick"
  | "question"
  | "book"
  | "timeline"
  | "people";

export interface DoorConfig {
  key: "setup" | "get" | "node" | "build" | "mine" | "faqs" | "why" | "timeline" | "community";
  target: string;
  icon: DoorIcon;
}

export const doors: DoorConfig[] = [
  { key: "setup", target: "wallets", icon: "wallet" },
  { key: "get", target: "exchanges", icon: "etc" },
  { key: "node", target: "clients", icon: "node" },
  { key: "build", target: "development", icon: "code" },
  { key: "mine", target: "mining", icon: "pick" },
  { key: "faqs", target: "faqs", icon: "question" },
];

export const exploreDoors: DoorConfig[] = [
  ...doors,
  { key: "why", target: "why-classic", icon: "book" },
  { key: "timeline", target: "timeline", icon: "timeline" },
  { key: "community", target: "community", icon: "people" },
];

export type PrincipleKey = "plinth" | "sword" | "scales" | "blindfold";

/**
 * `anchor` is a heading id of the English body, which every translation keeps
 * (src/markdown/heading-anchors.ts).
 */
export const principles: { key: PrincipleKey; claim: string; anchor?: string }[] = [
  { key: "plinth", claim: "merge-hashrate" },
  { key: "sword", claim: "development-guides" },
  { key: "scales", claim: "ecip-1017" },
  { key: "blindfold", claim: "why-decentralism", anchor: "protocol-neutrality" },
];

export const marquee: { key: FigureKey; with?: FigureKey; cap?: number }[] = [
  { key: "priceUsd" },
  { key: "marketCapUsd" },
  { key: "hashrate" },
  { key: "difficulty" },
  { key: "blockTime" },
  { key: "blockFullness" },
  { key: "gasPrice" },
  { key: "height" },
  { key: "era", with: "daysToNextEra" },
  { key: "blockReward" },
  { key: "transactions24h" },
  { key: "transactionsTotal" },
  { key: "addresses" },
  { key: "nodes" },
  { key: "supply", cap: SUPPLY_CAP, with: "supplyCapShare" },
  { key: "totalDifficulty" },
  { key: "daysSinceGenesis" },
];

/** Only figures with a line or a meter belong here, each short enough for half a phone width. */
export const numbers: { live: FigureKey[]; genesis: string } = {
  live: ["height", "transactions24h", "hashrate", "priceUsd", "supplyCapShare", "daysToNextEra"],
  genesis: "frontier",
};

export const decadeFigures: FigureKey[] = [
  "height",
  "totalDifficulty",
  "transactionsTotal",
  "blockTime",
  "hashrate",
  "transactions24h",
];

export const decade = { history: "timeline" };

export const network = {
  clients: "clients",
  releasesOf: "core-geth",
  topReleases: 5,
  topCountries: 8,
};
