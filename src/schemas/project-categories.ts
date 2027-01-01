export const projectCategories = [
  "client",
  "wallet",
  "exchange",
  "pool",
  "mining-software",
  "explorer",
  "rpc",
  "dapp",
  "merchant",
  "tooling",
  "bridge",
  "channel",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const softwareCategories: readonly ProjectCategory[] = [
  "client",
  "wallet",
  "dapp",
  "explorer",
  "tooling",
  "bridge",
  "mining-software",
];
