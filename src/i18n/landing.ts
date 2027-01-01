import { figureLabels } from "../components/data/live-format";
import { landing as ar } from "./landing-ar";
import { landing as de } from "./landing-de";
import { landing as el } from "./landing-el";
import { landing as es } from "./landing-es";
import { landing as fr } from "./landing-fr";
import { landingHe } from "./landing-he";
import { landing as hi } from "./landing-hi";
import { landing as hr } from "./landing-hr";
import { landing as it } from "./landing-it";
import { landingJa } from "./landing-ja";
import { landing as ko } from "./landing-ko";
import { landing as ms } from "./landing-ms";
import { landing as nl } from "./landing-nl";
import { landing as pt } from "./landing-pt";
import { landing as ru } from "./landing-ru";
import { landing as th } from "./landing-th";
import { landing as tr } from "./landing-tr";
import { landing as vi } from "./landing-vi";
import { landing as zh } from "./landing-zh";
import { landing as zhYue } from "./landing-zh-yue";
import { merge } from "./merge";

const ordinals = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth"];

const en = {
  title: "Code is Law",
  wordmark: "Ethereum Classic",
  start: "Onward",
  description:
    "Ethereum Classic, the original Ethereum chain. Proof of work, smart contracts, a fixed supply and a protocol that does not pick winners.",
  statueLabel:
    "Lady Justice drawn in green dots. The whole statue is in view at first, and scrolling moves in close to one part of her after another.",
  statueCredit: "Statue model after SR_STUDIO's Lady Justice, CC BY 4.0",
  statueCreditUrl:
    "https://sketchfab.com/3d-models/lady-justice-with-scales-and-sword-3845e08853de4572960763b59f37890f",
  marquee: {
    label: "Network figures",
    daysToNext: "est. {n} days to the next reduction",
    ofCap: "{n} / {cap} ETC",
    capShare: "{n}",
    /** {pct} has no sign. */
    change: {
      up: "up {pct} percent over 24 hours",
      down: "down {pct} percent over 24 hours",
      flat: "flat over 24 hours",
      basis: "24 h change against {time}, {source}",
    },
  },
  figures: figureLabels,
  figureTitle: {
    fetched: "{source}, fetched {time}",
    stale: ", last good value, the source has not answered since",
  },
  listSeparator: ", ",
  search: {
    heading: "Explore Classic",
    /**
     * Each example must have a good first hit in this locale's search index. Check against
     * dist/pagefind when changing the list.
     */
    examples: [
      "core-geth",
      "Thanos",
      "how many confirmations",
      "wallets",
      "mining pools",
      "code is law",
      "Spiral",
      "run a node",
    ],
    example: 'Try "core-geth" or "how many confirmations"',
    more: [
      "Mordor",
      "ECIP-1017",
      "Gotham",
      "faucet",
      "Atlantis",
      "Agharta",
      "Phoenix",
      "Mystique",
      "Fukuii",
      "ETC Cooperative",
      "block explorer",
      "hardware wallet",
    ],
    chipsLabel: "Example searches",
  },
  doors: {
    heading: "Start Here",
    setup: {
      title: "Set Up a Wallet",
      text: "Web, mobile and hardware wallets that hold ETC.",
    },
    get: { title: "Get ETC", text: "Exchanges and swaps that list ETC." },
    node: {
      title: "Run a Node",
      text: "Core-Geth, Besu and the other clients, with their sync modes.",
    },
    build: {
      title: "Build",
      text: "The same EVM and the same tools. Deploy with Hardhat or Foundry.",
    },
    mine: { title: "Mine ETC", text: "Pools, software and hardware for mining with Etchash." },
    faqs: { title: "Read the FAQs", text: "Answers for users, investors, miners and developers." },
    why: {
      title: "Learn Why ETC",
      text: "Where it came from, what decentralization is for and why Code is Law.",
    },
    timeline: {
      title: "See the Timeline",
      text: "Upgrades and major events since 2014, and the forks still to come.",
    },
    community: {
      title: "Join the Community",
      text: "Channels to talk in, teams at work and events to go to.",
    },
  },
  activity: {
    heading: "Latest Activity",
    all: "All News",
  },
  principles: {
    heading: "What Ethereum Classic Stands For",
    /** [[double brackets]] mark the claim that links to its proof. */
    plinth: {
      title: "Proof of Work",
      text: "Proof of Work ties Ethereum Classic to physical reality. Miners spend energy to add each block, with the [[greatest hashrate]] of any EVM blockchain.",
    },
    sword: {
      title: "Smart Contracts",
      text: "Smart contracts enforce their own terms. They run exactly as programmed, without downtime, censorship or third party interference. Most [[code, wallets and tools written for Ethereum]] are compatible.",
    },
    scales: {
      title: "Sound Money",
      text: "Like Bitcoin, Ethereum Classic measures out new coins on a fixed schedule. The block reward drops 20% every five million blocks, so [[supply will never pass about 210.7 million ETC]].",
    },
    blindfold: {
      title: "Protocol Neutrality",
      text: "Built on Cypherpunk principles, the protocol is blind to who you are. [[The same rules apply to everyone]], and Ethereum Classic kept them in 2016 when Ethereum changed its state to refund The DAO. Code is Law.",
    },
    decade: "Over a Decade",
    decadeLine:
      "In the {years} years {genesis}, miners have secured {tx} transactions in {blocks} blocks with {hashes} hashes.",
    decadeShort:
      "In the {years} years {genesis}, miners have secured {blocks} blocks with {hashes} hashes.",
    genesis: "since Genesis",
  },
  circuit: {
    heading: "Timeline",
    sub: "Major Events in Ethereum Classic, From Genesis to Present.",
    more: "More About Classic",
    intro:
      "Ethereum Classic drawn as a circuit board. Ethereum leaves at block 1,920,000, every 51% attack branches off and hits the trace, and the upgrades Ethereum Classic took from Ethereum come across as jumper wires.",
    hashrateUnit: "TH/s",
    hashrateAlt:
      "Hashrate from about {from} {unit} in {fromYear} to {to} {unit} in {toYear}, with a peak of {peak} {unit} in {peakMonth}.",
    hashratePeak: "Peak {value} {unit}",
    hashrateStart: "Hashrate {value} {unit}",
    block: (n: string) => `block ${n}`,
    range: (from: string, to: string) => `${from} to ${to}`,
    secondWave: "Second Wave of 51% Attacks",
    era: (n: number) => `${ordinals[n - 2] ?? `${n - 1}th`} Fifthening`,
    reward: (reward: string) => `${reward} ETC`,
    expected: (date: string) => `expected around ${date}`,
    head: "Block {n}",
    headLine: "still being drawn, one block about every {seconds} seconds",
    now: "now",
  },
  numbers: {
    heading: "The Chain in Figures",
    trend: "{change} over {days} days",
    more: "More Stats",
    mapLink: "Where the network runs, on the stats page",
  },
  network: {
    heading: "Where the Network Runs",
    lead: "{nodes} nodes in {countries} countries.",
    mapLabel:
      "World map in dots with one circle per country, its area in proportion to the nodes there. The most nodes run in {list}.",
    country: "{name} {n}",
    countriesLabel: "Countries with the most nodes",
    regionsLabel: "Nodes by continent",
    regions: {
      europe: "Europe",
      asia: "Asia",
      northAmerica: "North America",
      southAmerica: "South America",
      africa: "Africa",
      oceania: "Oceania",
    },
    clientsHeading: "Client Diversity",
    otherClients: "Other software",
    clientsLink: "Compare the clients",
    releasesHeading: "{client} Releases",
    releasesText:
      "The releases the {client} nodes report. Named builds carry their operator's name in place of a version.",
    otherReleases: "Other releases",
    namedBuilds: "Named builds",
  },
};

export type LandingUi = typeof en;

export type LandingStrings = {
  [K in keyof LandingUi]?: LandingUi[K] extends (...args: never[]) => unknown
    ? LandingUi[K]
    : LandingUi[K] extends object
      ? DeepPartial<LandingUi[K]>
      : LandingUi[K];
};
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => unknown
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

const strings: Record<string, LandingStrings> = {
  ja: landingJa,
  he: landingHe,
  zh,
  ar,
  de,
  es,
  el,
  fr,
  hi,
  hr,
  it,
  ko,
  ms,
  nl,
  pt,
  ru,
  th,
  tr,
  vi,
  "zh-yue": zhYue,
};

export const landingTables = { en, full: strings };

export function landingUi(locale: string): LandingUi {
  const own = strings[locale];
  return own && Object.keys(own).length ? merge(en, own, true) : en;
}
