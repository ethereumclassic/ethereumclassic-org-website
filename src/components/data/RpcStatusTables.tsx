import { useEffect, useState } from "react";
import { fill, formatDayTime } from "../../i18n/format";
import type { WikiUi } from "../../i18n/ui-wiki";
import { chainlistPage, RPC_LAG_BLOCKS, rpcState } from "../../live/rpc-state";
import {
  newerRpcs,
  type RpcCheck,
  type RpcNetworkId,
  type RpcNetworkStatus,
  type RpcStatus,
} from "../../live/types";
import { Button, Chip, cx, linkQuiet } from "../ui/primitives";
import { tableCell, tableHead } from "../ui/table";
import { sectionDescription } from "../wiki/EntityParts";
import { fillNodes, useLivePart } from "./live-part";
import { endpointHost, isListed, providerFor, type RpcProviderRef } from "./rpc-providers";

export type RpcStatusWords = WikiUi["rpcStatus"];

const columnShare = {
  endpoint: "w-3/12",
  status: "w-2/12",
  lastSeen: "w-2/12",
  archive: "w-1/12",
  provider: "w-2/12",
  privacy: "w-2/12",
} as const;

function CopyAddress({ url, words }: { url: string; words: RpcStatusWords }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = () => {
    void navigator.clipboard?.writeText(url).then(
      () => setCopied(true),
      () => undefined,
    );
  };
  return (
    <>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the Copy button beside it is the keyboard's way */}
      <code className="cursor-pointer font-mono text-small wrap-anywhere" onClick={copy}>
        {url}
      </code>
      <Button
        variant="quiet"
        size="sm"
        data-copy-endpoint={url}
        aria-label={fill(words.copyLabel, { url })}
        onClick={copy}
        className={cx(
          "ms-2",
          !copied && "invisible group-hover/endpoint:visible focus-visible:visible",
        )}
      >
        {copied ? words.copied : words.copy}
      </Button>
    </>
  );
}

function StatusCell({
  check,
  network,
  words,
}: {
  check: RpcCheck;
  network: RpcNetworkStatus;
  words: RpcStatusWords;
}) {
  const state = rpcState(check, network);
  if (state === "unchecked") return <span data-rpc-state={state} />;
  const detail =
    state === "wrong-chain" ? fill(words.chainId, { id: String(check.chainId) }) : undefined;
  const tone = state === "ok" ? "positive" : "caution";
  return (
    <>
      <Chip tone={tone} data-rpc-state={state}>
        {words.states[state]}
      </Chip>
      {detail ? <span className="ms-2 text-meta text-dim">{detail}</span> : null}
    </>
  );
}

function LastSeenCell({
  check,
  words,
  locale,
}: {
  check: RpcCheck;
  words: RpcStatusWords;
  locale: string;
}) {
  if (!check.checkedAt) return null;
  const seen = check.up ? (check.lastUpAt ?? check.checkedAt) : check.lastUpAt;
  return seen ? (
    <time dateTime={seen} data-rpc-last-seen="" className="font-mono text-meta text-dim">
      {formatDayTime(seen, locale)}
    </time>
  ) : (
    <span data-rpc-last-seen="" className="text-meta text-dim">
      {words.neverUp}
    </span>
  );
}

export function archiveWord(check: RpcCheck): "yes" | "no" | undefined {
  if (check.archive === undefined) return;
  return check.archive ? "yes" : "no";
}

function NetworkTable({
  id,
  network,
  rows,
  providers,
  words,
  locale,
  canCopy,
}: {
  id: RpcNetworkId;
  network: RpcNetworkStatus;
  rows: RpcCheck[];
  providers: readonly RpcProviderRef[];
  words: RpcStatusWords;
  locale: string;
  canCopy: boolean;
}) {
  const c = words.columns;
  return (
    <div data-rpc-network={id} className="mb-v-6">
      <h3 className="mt-v-6 mb-v-2 flex items-baseline gap-2">
        {words.networks[id]}
        <a
          href={chainlistPage(network.chainId)}
          rel="noopener"
          className={cx("font-mono text-meta font-normal", linkQuiet)}
        >
          {network.chainId}
        </a>
      </h3>
      <div data-table-wrap className="scroll-shade overflow-x-auto">
        <table
          data-table
          className="m-0 table w-full min-w-200 table-fixed border-collapse text-ui"
        >
          <colgroup>
            {Object.entries(columnShare).map(([column, share]) => (
              <col key={column} className={share} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.endpoint}
              </th>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.status}
              </th>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.lastSeen}
              </th>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.archive}
              </th>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.provider}
              </th>
              <th scope="col" className={cx(tableHead, "text-start")}>
                {c.privacy}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((check) => {
              const provider = providerFor(check.url, providers);
              const archive = archiveWord(check);
              return (
                <tr key={check.url} data-rpc-endpoint={check.url} className="group/endpoint">
                  <td className={cx(tableCell, "text-start")}>
                    {canCopy ? (
                      <CopyAddress url={check.url} words={words} />
                    ) : (
                      <code className="font-mono text-small wrap-anywhere">{check.url}</code>
                    )}
                  </td>
                  <td className={cx(tableCell, "text-start")}>
                    <StatusCell check={check} network={network} words={words} />
                  </td>
                  <td className={cx(tableCell, "text-start")}>
                    <LastSeenCell check={check} words={words} locale={locale} />
                  </td>
                  <td className={cx(tableCell, "text-start")} data-rpc-archive={archive ?? ""}>
                    {archive ? words.archive[archive] : null}
                  </td>
                  <td className={cx(tableCell, "text-start")}>
                    {provider ? (
                      <a href={provider.url}>{provider.title}</a>
                    ) : (
                      endpointHost(check.url)
                    )}
                  </td>
                  <td className={cx(tableCell, "text-start")} data-tracking={check.tracking ?? ""}>
                    {words.privacy[check.tracking ?? "unrated"]}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RpcStatusTables({
  snapshot,
  providers,
  words,
  locale = "en",
  provider,
}: {
  snapshot: RpcStatus;
  providers: readonly RpcProviderRef[];
  words: RpcStatusWords;
  locale?: string;
  provider?: string;
}) {
  const rpcs = useLivePart("rpcs", snapshot, newerRpcs);
  const [canCopy, setCanCopy] = useState(false);
  useEffect(() => setCanCopy(typeof navigator !== "undefined" && !!navigator.clipboard), []);
  const chainlist = (
    <a href={chainlistPage(rpcs.networks.mainnet.chainId)} rel="noopener">
      {words.chainlist}
    </a>
  );
  const networks = (Object.keys(rpcs.networks) as RpcNetworkId[]).flatMap((id) => {
    const network = rpcs.networks[id];
    const rows = network.endpoints.filter(
      (e) =>
        isListed(e, providers) && (!provider || providerFor(e.url, providers)?.url === provider),
    );
    return rows.length > 0 ? [{ id, network, rows }] : [];
  });
  return (
    <div data-rpc-status={rpcs.checkedAt} data-pagefind-ignore="">
      {provider ? null : (
        <p className={sectionDescription}>
          {fillNodes(words.intro, { chainlist, lag: String(RPC_LAG_BLOCKS) })}
        </p>
      )}
      {networks.map(({ id, network, rows }) => (
        <NetworkTable
          key={id}
          id={id}
          network={network}
          rows={rows}
          providers={providers}
          words={words}
          locale={locale}
          canCopy={canCopy}
        />
      ))}
      {provider ? null : (
        <p data-rpc-checked className="mt-0 max-w-measure text-meta text-dim">
          {fill(words.checked, { time: formatDayTime(rpcs.checkedAt, locale) })}
        </p>
      )}
    </div>
  );
}
