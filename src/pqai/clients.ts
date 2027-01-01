// {tag}, {version}, {file}, {sums}, {hash} and {commit} are filled from the newest release, so
// never type a version here (a unit test fails on it). {name: text} shows only while that option
// is on.

import type { ClientRelease } from "../live/types";
import type { StageClient } from "./stages";

export const methodNames = ["source", "binary", "nix", "docker"] as const;
export type MethodName = (typeof methodNames)[number];

export const optionNames = [
  "mainnet",
  "mordor",
  "mine",
  "ports",
  "portsMainnet",
  "portsMordor",
] as const;

export interface Method {
  get: string;
  start?: string;
  update?: string;
  docs: string;
  docsOf?: string;
  guide?: string;
}

export interface PqaiClient {
  id: string;
  name: string;
  node: StageClient;
  repo: string;
  docs?: string;
  logo?: false;
  methods: Partial<Record<MethodName, Method>> & { source: Method };
}

const coreGethDocs = "https://etclabscore.github.io/core-geth";
const fukuiiDocs = "https://docs.fukuii.com";
const getcDocs = "https://go-ethereum-classic.github.io/go-ethereum-classic";
const github = (repo: string) => `https://github.com/${repo}`;
const download = (repo: string) => `URL=${github(repo)}/releases/download/{tag}
curl -LO $URL/{file}
curl -LO $URL/{sums}`;

const nixos = (module: string, option: string, pkg: string, extra = "", rpc = "") => `# flake.nix
inputs.etc-nix.url = "github:classix-dev/etc-nix";

# configuration.nix, with etc-nix passed in specialArgs
imports = [ etc-nix.nixosModules.${module} ];
etc.${option}.instances.main = {
  network = "{mainnet:classic}{mordor:mordor}";${rpc}
  package = pkgs.callPackage "${"$"}{etc-nix}/pkgs/${pkg}.nix" {
    version = "{version}";${extra}
    hash = "{hash}";
  };
};`;
const nix = {
  update: "nixos-rebuild switch",
  docs: "https://github.com/classix-dev/etc-nix#readme",
  docsOf: "etc-nix",
};

const gethSource = (repo: string, target: string) => `git clone ${github(repo)}.git
cd ${repo.split("/")[1]}
git checkout {tag}
make ${target}`;
const gethSourceUpdate = (target: string) => `git fetch --tags
git checkout {tag}
make ${target}`;

// Core-Geth and Getc share a data folder unless told otherwise, so beside another client each gets
// its own.
const coreGethFlags =
  "{mainnet:--classic}{mordor:--mordor}{mine: --http --mine --miner.etherbase 0xYourAddress}{portsMainnet: --datadir core-geth-data}{portsMordor: --datadir core-geth-mordor}{ports: --port 30402 --http.port 8602 --authrpc.port 8702} console";
const getcFlags =
  "{mainnet:--classic}{mordor:--mordor}{mine: --http --mine --miner.pending.feeRecipient 0xYourAddress}{portsMainnet: --datadir getc-data}{portsMordor: --datadir getc-mordor}{ports: --port 30404 --http.port 8604} console";
const fukuiiFlags =
  "{mainnet:etc}{mordor:mordor}{mine: -Dfukuii.mining.coinbase=0xYourAddress -Dfukuii.mining.gas-limit-target=8000000 -Dfukuii.mining.stratum.enabled=true}{ports: -Dfukuii.network.server-address.port=30403 -Dfukuii.network.discovery.port=30403 -Dfukuii.network.rpc.http.port=8603 -Dfukuii.admin.port=8703}";
const nethermindStart =
  "./nethermind --configs-dir configs --config {mainnet:classic}{mordor:mordor}{mine: --Mining.Enabled true --EtcMining.Mode Remote --EtcMining.Coinbase 0xYourAddress}{ports: --Network.P2PPort 30405 --Network.DiscoveryPort 30405 --JsonRpc.Port 8605}";
const retcFlags =
  "--chain {mainnet:classic}{mordor:mordor} --http{mine: --mine --miner.etherbase 0xYourAddress}{ports: --port 30406 --discovery.port 30406 --http.port 8606}";

const dockerStop = (name: string) => `docker stop ${name}
docker rm ${name}`;

export const pqaiClients: readonly PqaiClient[] = [
  {
    id: "core-geth",
    name: "Core-Geth",
    node: "core-geth",
    repo: github("etclabscore/core-geth"),
    docs: `${coreGethDocs}/`,
    methods: {
      binary: {
        get: `${download("etclabscore/core-geth")}
sha256sum -c {sums}
unzip -o {file} -d core-geth`,
        start: `core-geth/geth ${coreGethFlags}`,
        docs: `${coreGethDocs}/getting-started/installation/#pre-built-executable`,
        guide: "/blog/2026-11-18-run-your-own-etc-node-part-3-download-the-core-geth-binary/",
      },
      source: {
        get: gethSource("etclabscore/core-geth", "all"),
        start: `./build/bin/geth ${coreGethFlags}`,
        update: gethSourceUpdate("all"),
        docs: `${coreGethDocs}/developers/build-from-source/#source`,
        guide: "/blog/2026-10-15-run-your-own-etc-node-part-1-build-core-geth-from-source/",
      },
      nix: {
        get: nixos("coreGeth", "coreGeth", "core-geth-bin", "", "\n  http.enable = true;"),
        ...nix,
      },
      docker: {
        get: `docker run -d --name coregeth \\
  -v coregeth:/root \\
  -p 30303:30303 -p 30303:30303/udp \\
  -p 127.0.0.1:8545:8545 \\
  etclabscore/core-geth:{tag} \\
  {mainnet:--classic}{mordor:--mordor} --http --http.addr 0.0.0.0{mine: --mine --miner.etherbase 0xYourAddress}`,
        update: dockerStop("coregeth"),
        docs: "https://github.com/etclabscore/core-geth#quickstart",
        guide: "/blog/2026-10-28-run-your-own-etc-node-part-2-run-core-geth-with-docker/",
      },
    },
  },
  {
    id: "fukuii",
    name: "Fukuii",
    node: "fukuii",
    repo: github("chippr-robotics/fukuii"),
    docs: `${fukuiiDocs}/`,
    methods: {
      binary: {
        // The launcher loads every file in lib/, so a new release must never be unpacked over an
        // old one.
        get: `URL=https://github.com/chippr-robotics/fukuii/releases/download/{tag}
curl -LO $URL/fukuii-{version}.zip
curl -LO $URL/{sums}
sha256sum -c {sums} --ignore-missing
unzip fukuii-{version}.zip
cd fukuii-{version}`,
        start: `./bin/fukuii ${fukuiiFlags}`,
        docs: `${fukuiiDocs}/getting-started/quickstart/#release-archive`,
      },
      source: {
        get: `git clone https://github.com/chippr-robotics/fukuii.git
cd fukuii
git checkout {tag}
git submodule update --init --recursive
sbt dist
cd target/universal
unzip -o fukuii-{version}.zip
cd fukuii-{version}`,
        start: `./bin/fukuii ${fukuiiFlags}`,
        update: `cd ../../..
git fetch --tags
git checkout {tag}
git submodule update --init --recursive
sbt dist
cd target/universal
unzip -o fukuii-{version}.zip
cd fukuii-{version}`,
        docs: `${fukuiiDocs}/getting-started/build-from-source/`,
      },
      docker: {
        get: `docker run -d \\
  --name fukuii \\
  --restart unless-stopped \\
  -p 30303:30303/tcp \\
  -p 30303:30303/udp \\
  -v fukuii-data:/app/data \\
  ghcr.io/chippr-robotics/fukuii:{version}{mordor: mordor}`,
        update: dockerStop("fukuii"),
        docs: `${fukuiiDocs}/getting-started/quickstart/#signed-container`,
      },
    },
  },
  {
    id: "geth-classic",
    name: "Getc",
    node: "getc",
    repo: github("go-ethereum-classic/go-ethereum-classic"),
    docs: `${getcDocs}/`,
    logo: false,
    methods: {
      binary: {
        get: `${download("go-ethereum-classic/go-ethereum-classic")}
sha256sum -c {sums} --ignore-missing
mkdir -p getc && tar xzf {file} -C getc`,
        start: `getc/geth ${getcFlags}`,
        docs: "https://github.com/go-ethereum-classic/go-ethereum-classic#running-ethereum-classic",
      },
      source: {
        get: gethSource("go-ethereum-classic/go-ethereum-classic", "geth"),
        start: `./build/bin/geth ${getcFlags}`,
        update: gethSourceUpdate("geth"),
        docs: "https://github.com/go-ethereum-classic/go-ethereum-classic#building-the-source",
      },
      nix: {
        get: nixos(
          "coreGeth",
          "coreGeth",
          "getc-bin",
          '\n    gitCommit = "{commit}";',
          "\n  http.enable = true;",
        ),
        ...nix,
      },
    },
  },
  {
    id: "nethermind-etc-plugin",
    name: "Netc",
    node: "nethermind",
    repo: github("nethermindEtc/nethermind-etc-plugin"),
    methods: {
      binary: {
        // The project's checksum file lists the bundles under bundles/, a folder the downloads do
        // not have.
        get: `${download("nethermindEtc/nethermind-etc-plugin")}
sed 's|bundles/||' {sums} | sha256sum -c --ignore-missing
unzip -o {file} -d nethermind-etc`,
        start: `cd nethermind-etc
${nethermindStart}`,
        docs: "https://github.com/nethermindEtc/nethermind-etc-plugin#installation",
      },
      source: {
        get: `git clone https://github.com/nethermindEtc/nethermind-etc-plugin.git
cd nethermind-etc-plugin
git checkout {tag}
dotnet build -c Release
cp src/Nethermind.EthereumClassic/bin/Release/net*/Nethermind.EthereumClassic.dll ../nethermind-etc/plugins/`,
        start: `cd ../nethermind-etc
${nethermindStart}`,
        docs: "https://github.com/nethermindEtc/nethermind-etc-plugin#build-from-source",
      },
      nix: {
        get: nixos("nethermind", "nethermind", "nethermind-etc-bin"),
        ...nix,
      },
    },
  },
  {
    id: "retc",
    name: "Retc",
    node: "retc",
    repo: github("reth-etc/retc"),
    methods: {
      // The release has no checksum file. GitHub attests which workflow built the archive.
      binary: {
        get: `curl -LO ${github("reth-etc/retc")}/releases/download/{tag}/{file}
gh attestation verify {file} --repo reth-etc/retc
mkdir -p retc && tar xzf {file} -C retc`,
        start: `./retc/retc node ${retcFlags}`,
        docs: "https://github.com/reth-etc/retc#running-a-node",
      },
      source: {
        get: `git clone https://github.com/reth-etc/retc.git
cd retc
git checkout {tag}
cargo build --release --bin retc`,
        start: `./target/release/retc node ${retcFlags}`,
        update: `git fetch --tags
git checkout {tag}
cargo build --release --bin retc`,
        docs: "https://github.com/reth-etc/retc#building",
      },
    },
  },
];

export function releaseParts(release: Partial<ClientRelease> | undefined): Record<string, string> {
  const { tag = "", file = "", sums = "", hash = "" } = release ?? {};
  const commit = /-([0-9a-f]{8})\.tar\.gz$/.exec(file)?.[1] ?? "";
  return { tag, version: tag.replace(/^v/, ""), file, sums, hash, commit };
}

export const canFill = (code: string, parts: Record<string, string>): boolean =>
  Object.entries(parts).every(([name, value]) => value !== "" || !code.includes(`{${name}}`));

/**
 * Add a step here when a fork gets its block. The page's feed carries these, so followers hear of
 * it.
 */
export const pqaiMilestones: readonly { date: string; title: string; text: string; url: string }[] =
  [
    {
      date: "2026-12-28",
      title: "Early February is the target for Wasp on Mordor",
      text: "Community Call 65 set the target for the testnet. There is no block number yet, and no date for mainnet.",
      url: "https://cc.ethereumclassic.org/calls/65",
    },
    {
      date: "2026-12-20",
      title: "A public devnet runs Wasp",
      text: "Core-Geth, Getc, Netc and Retc follow one test chain with Wasp active. Anyone can join.",
      url: "https://github.com/etc-clients/devnets",
    },
    {
      date: "2026-12-19",
      title: "The three PQAI ECIPs are published as Drafts",
      text: "ECIP-1131 is the zero base fee, ECIP-1132 is Wasp and ECIP-1133 is Stinger.",
      url: "https://ecips.ethereumclassic.org/ECIPs/ecip-1132",
    },
  ];
