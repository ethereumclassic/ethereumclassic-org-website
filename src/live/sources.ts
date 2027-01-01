import { blockscoutReader } from "./readers/blockscout";
import { coingeckoReader } from "./readers/coingecko";
import { etcnodesReader } from "./readers/etcnodes";
import type { SourceReader } from "./readers/http";
import { mempoolReader } from "./readers/mempool";
import { poolApisReader } from "./readers/pool-apis";
import { poolsReader } from "./readers/pools";
import { rpcReader } from "./readers/rpc";

export { clientOf, countryOf, knownBreakdown, knownClients, versionOf } from "./clients";
export { rpcEndpoints } from "./quorum";
export { previousDayTransactions } from "./readers/blockscout";
export type { EarlierReading, Fetch, Reading, SourceReader } from "./readers/http";
export {
  blockFullness,
  EARLIER_RETRY_S,
  earlierRpc,
  FULLNESS_MAX_CALLS,
  GAS_FULL_RATIO,
  MIN_GAS_GWEI,
  RPC_HEAD_TIMEOUT_MS,
  recommendedGas,
  rpcSource,
} from "./readers/rpc";

export const readers: SourceReader[] = [
  rpcReader,
  coingeckoReader,
  blockscoutReader,
  etcnodesReader,
  poolsReader,
  poolApisReader,
  mempoolReader,
];
