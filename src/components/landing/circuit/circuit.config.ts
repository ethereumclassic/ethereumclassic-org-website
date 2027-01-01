export interface CircuitSeries {
  id: string;
  members: string[];
  label: "secondWave";
}

export interface CircuitConfig {
  milestones: string[];
  skip: string[];
  series: CircuitSeries[];
  split: string;
  merge: string;
  tunnel: { from: string; to: string };
  eras: {
    first: number;
    future: number;
    dateFrom: Record<number, string>;
    spec: string;
  };
  hashrateMax: number;
}

export const circuitConfig: CircuitConfig = {
  milestones: ["mess-on", "merge-hashrate"],
  skip: [
    "dao-funds-assurance",
    "dao-soft-fork-flaw",
    "dao-split-window",
    "gate-funds-returned",
    "etcdev-shutdown",
    "mess-off",
    "aztlan-rejected",
    "besu-drops-etc",
    "bootnode-attack",
    "carbonvote",
    "classic-ether-wallet-hijack",
    "dao-attacker-cashout",
    "dao-attacker-report",
    "dao-soft-fork",
    "e3-dag-limit",
    "early-attack-threats",
    "ecip-1098-withdrawn",
    "geth-bug-split",
    "hashrate-collapse-2016",
    "nolympia",
    "openethereum-drops-etc",
    "replay-attacks",
    "shanghai-dos",
    "summerwill-steps-down",
    "twitter-ergo",
    "white-hat-drain",
    "whitehat-dump",
  ],
  series: [
    {
      id: "attack-2020-wave",
      members: ["attack-2020-08-a", "attack-2020-08-b", "attack-2020-08-c"],
      label: "secondWave",
    },
  ],
  split: "dao-fork",
  merge: "merge",
  tunnel: { from: "mess-on", to: "spiral" },
  eras: { first: 2, future: 1, dateFrom: { 2: "gotham" }, spec: "ecip-1017" },
  hashrateMax: 300e12,
};
