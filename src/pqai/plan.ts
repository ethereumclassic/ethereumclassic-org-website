export const forkStages = ["devnet", "testnet", "mainnet"] as const;
export type ForkStage = (typeof forkStages)[number];

export interface PlannedFork {
  id: "wasp" | "stinger";
  name: string;
  ecip: { name: string; url: string };
  done?: true;
  running?: Partial<Record<ForkStage, string>>;
}

const ecip = (number: number) => `https://ecips.ethereumclassic.org/ECIPs/ecip-${number}`;
const call = (number: number) => `https://cc.ethereumclassic.org/calls/${number}`;

export const plannedForks: readonly PlannedFork[] = [
  {
    id: "wasp",
    name: "Wasp",
    ecip: { name: "ECIP-1132", url: ecip(1132) },
    done: true,
    running: { devnet: "https://github.com/etc-clients/devnets" },
  },
  { id: "stinger", name: "Stinger", ecip: { name: "ECIP-1133", url: ecip(1133) } },
];

export const planLinks = {
  ecips: [
    { name: "ECIP-1131, Zero Base Fee", url: ecip(1131) },
    { name: "ECIP-1132, Wasp", url: ecip(1132) },
    { name: "ECIP-1133, Stinger", url: ecip(1133) },
  ],
  discussion: [
    {
      name: "A Post-Quantum Path for ETC",
      url: "https://github.com/orgs/ethereumclassic/discussions/593",
    },
  ],
  calls: [
    { name: "Call 64, PQAI Pathway", url: call(64) },
    { name: "Call 65, Wasp", url: call(65) },
  ],
  info: [{ name: "pqai.classix.dev", url: "https://pqai.classix.dev" }],
} as const;
