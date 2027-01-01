import type { MethodName } from "../pqai/clients";
import type { ForkStage, PlannedFork } from "../pqai/plan";
import { type DeepPartial, localized } from "./merge";
import { pqai as ar } from "./pqai-ar";
import { pqai as de } from "./pqai-de";
import { pqai as el } from "./pqai-el";
import { pqai as es } from "./pqai-es";
import { pqai as fr } from "./pqai-fr";
import { pqai as he } from "./pqai-he";
import { pqai as hi } from "./pqai-hi";
import { pqai as hr } from "./pqai-hr";
import { pqai as it } from "./pqai-it";
import { pqai as ja } from "./pqai-ja";
import { pqai as ko } from "./pqai-ko";
import { pqai as ms } from "./pqai-ms";
import { pqai as nl } from "./pqai-nl";
import { pqai as ru } from "./pqai-ru";
import { pqai as th } from "./pqai-th";
import { pqai as zh } from "./pqai-zh";

interface ClientWords {
  about: string;
  /** Where its Wasp rules are, as of Community Call 65. */
  wasp: string;
  notes?: Partial<Record<MethodName, string>>;
  feedNote?: string;
  mining?: string;
}

/** Getc's default data folder is Core-Geth's, so this is said beside each way to install it. */
const getcData =
  "On a machine that ran Core-Geth it takes over that data, so stop Core-Geth and keep a copy first.";

const en = {
  title: "PQAI ETC",
  display: "2027 Client Diversity Push",
  description:
    "What PQAI is, when the Wasp and Stinger forks are due on Ethereum Classic, and how to install, update and follow each of the five clients.",
  dek: "Ethereum Classic will soon go through two protocol upgrades, Wasp and Stinger, to make it post-quantum and AI safe.",
  goal: "Right now, most of the network runs Core-Geth, so the network will be more secure if most operators switch to an alternative client. This page tracks the move to an even split across five clients, with instructions for running each.",
  newTab: "(opens in a new tab)",
  timeline: {
    label: "The way to both forks",
    today: { name: "Today", when: "Spiral rules" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Running, open to all",
        testnet: "Early February 2027",
        mainnet: "Q1 2027",
      },
      stinger: { fork: "Q2 2027" },
    } as Record<PlannedFork["id"], Partial<Record<ForkStage | "fork", string>>>,
  },
  choose: "Choose a Client",
  what: {
    heading: "What Is PQAI?",
    lead: "PQAI is short for post-quantum and AI. It is the plan to move Ethereum Classic accounts to signatures that a quantum computer cannot forge.",
    items: {
      risk: {
        title: "The Risk",
        text: "Every account signs with ECDSA. A large enough quantum computer could break it, and AI is being used to look for faster attacks.",
      },
      operators: {
        title: "Node Operators",
        text: "If you run a node, update it before each fork. If you only hold ETC, there is nothing to do yet.",
      },
      wasp: {
        title: "Wasp Comes First",
        text: "[Wasp](/wasp/) lets an existing address run contract code, which prepares the ground for Stinger, and fixes the base fee at zero. All node operators will need to upgrade to a new release before the fork. A node that does not will stop following the network.",
      },
      stinger: {
        title: "Stinger Adds the New Signature",
        text: "[Stinger](/stinger/) lets each account move to a signature built to withstand quantum computers and keep its address.",
      },
    },
    learn: "Learn More",
    more: {
      ecips: "ECIPs",
      discussion: "ECIP Discussion",
      calls: "Community Calls",
      info: "PQAI Info",
    },
  },
  figure: {
    label: "The share of each client, from the start of 2027 to the goal",
    nav: "Choose a client for its instructions",
    today: "Today",
    acceptable: "Target",
    acceptableWhy: "Under half, so a bug in one client cannot take most of the network with it.",
    ideal: "Ideal",
    idealShare: "Each Client at 20%",
    idealWhy: "Five even parts. If any client fails, 80% of the nodes carry on.",
    nodes: "{count} nodes",
    share: "{name} at {share}",
  },
  draw: {
    heading: "Find Your Client",
    plain:
      "One of the four that are not Core-Geth if you are a solo user. Any three of the five if you run a pool or an exchange with many users.",
    roles: {
      solo: {
        name: "I Am a Solo User",
        about: "One random minority client is recommended.",
        why: "Each node off Core-Geth brings the network closer to an even split.",
      },
      pool: {
        name: "I Run a Pool or Exchange with Many Users",
        about: "Three random clients are recommended.",
        why: "If one is out of sync, you can switch quickly to the two that agree.",
      },
    },
  },
  why: {
    heading: "Be Ready Before the Fork",
    items: {
      update: {
        title: "Everyone Must Update",
        text: "The latest hard fork was [Spiral](/spiral/), in February 2024. Old versions will not sync when Wasp activates.",
      },
      practise: {
        title: "Practise Now",
        text: "Today, the 5 clients support Spiral, so you can switch, sync and update with plenty of time before the next fork.",
      },
      follow: {
        title: "Follow Releases",
        text: "Wasp comes in a new version that is not out yet. [Subscribe](/feeds/pqai.xml) to hear of it, and upgrade when it's ready.",
      },
    },
  },
  pick: {
    heading: "Choose a Client",
    methods: { source: "Source", binary: "Binary", nix: "Nix", docker: "Docker" },
    missing: {
      source: "No source yet",
      binary: "No binary yet",
      nix: "No working Nix package yet",
      docker: "No Docker image yet",
    },
    docs: "{name} installation instructions",
    guide: "Kevin Lord's step-by-step guide",
    options: { mordor: "Mordor testnet", mine: "Mining", ports: "Beside another client" },
    install: "Install",
    installStart: "Install and start",
    start: "Start",
    update: {
      binary: "To update, stop the node, install again and start it. The chain data stays.",
      source: "To update, stop the node, run this and start it",
      nix: "To update, put in the new version and hash, both filled in here, and run",
      docker: "To update, run this and install again. The chain data stays.",
    },
    mining:
      "Put in the address to be paid. Miners fetch work from the RPC port, which only this machine can reach.",
    release: "Release",
    maintainedBy: "Maintained By",
    noRelease: "None yet",
    follow: "Follow Updates",
    feed: "{name} releases, by RSS",
    email: "Email from GitHub",
    emailHow: "On the repository, choose Watch, Custom, Releases.",
    all: "All five and the fork dates, by RSS",
    more: "More",
    page: "About",
    docsSite: "Docs",
    repo: "GitHub",
    copy: "Copy",
    copied: "Copied",
    manual: "There is no command for {tag} here. Get it from its release page.",
    clients: {
      "core-geth": {
        about:
          "A version of go-ethereum for Ethereum Classic and other Proof of Work chains, written in Go.",
        wasp: "On a branch",
        notes: {
          source: "Needs Git, Go and a C compiler.",
        },
      },
      fukuii: {
        about: "An independent client written in Scala, continued from Input Output's Mantis.",
        wasp: "In the release, switched off",
        feedNote: "It carries nightly builds too.",
        notes: {
          binary:
            "Needs Java 25 or newer. Data from before 1.0 does not open, so those nodes sync again.",
          source: "Needs Git, Java 25 and sbt.",
          docker: "RPC answers inside the container only.",
        },
        mining:
          "Put in the address to be paid. Miners use RPC on port 8546, or Stratum on 8008, where each miner logs in with an address of its own.",
      },
      "geth-classic": {
        about:
          "Short for Go Ethereum Classic. Current go-ethereum, written in Go, with the Ethereum Classic rules.",
        wasp: "On a branch",
        notes: {
          source: `Needs Git, Go 1.25 or newer and a C compiler. ${getcData}`,
          binary: getcData,
          nix: getcData,
        },
      },
      "nethermind-etc-plugin": {
        about:
          "The Nethermind client, written in C#, with a plugin that adds the Ethereum Classic rules.",
        wasp: "On a branch",
        notes: {
          source:
            "This builds the plugin alone, for a Nethermind you installed from the binary. Needs Git and the .NET SDK.",
        },
      },
      retc: {
        about:
          "The Reth client, written in Rust, with Proof of Work and the Ethereum Classic rules added.",
        wasp: "On a branch",
        notes: {
          binary:
            "The project calls it experimental. Needs an x86-64 processor with AVX2, glibc 2.34 or newer and, to check the download, the GitHub CLI. The first sync replays the whole chain, or starts from a snapshot with `retc download`.",
          source:
            "The project calls it experimental. Needs Git and Rust 1.100 or newer. The first sync replays the whole chain, or starts from a snapshot with `retc download`.",
        },
      },
    } as Record<string, ClientWords>,
  },
};

export type PqaiUi = typeof en;

export const pqaiFeed = {
  title: "Ethereum Classic PQAI Updates",
  description:
    "New releases of the five Ethereum Classic clients, and each step of the Wasp and Stinger forks.",
  release: "{name} {tag} is out. Read its notes, check the checksum and update one node at a time.",
};

export type PqaiStrings = DeepPartial<PqaiUi>;

const strings: Record<string, PqaiStrings> = {
  ar,
  de,
  el,
  es,
  fr,
  he,
  hi,
  hr,
  it,
  ja,
  ko,
  ms,
  nl,
  ru,
  th,
  zh,
};

export const pqaiTables = { en, full: strings };

export const pqaiUi = localized<PqaiUi>(en, (locale) => strings[locale]);
