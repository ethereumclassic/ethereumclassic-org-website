import { fill, formatDayTime } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import type { WikiUi } from "../../i18n/ui-wiki";
import { newerPools, type PoolRow, type PoolStatus } from "../../live/types";
import type { IconBackground } from "../../schemas/fields";
import { cx, type IconImage, IconTile, insetFrame } from "../ui/primitives";
import { ShareBar } from "../ui/ShareBar";
import { tableCell, tableHead, tableNumeric } from "../ui/table";
import { sectionDescription } from "../wiki/EntityParts";
import { si } from "./live-format";
import { fillNodes, useLivePart } from "./live-part";

export type PoolWords = WikiUi["pools"];

export type PoolPages = Record<
  string,
  { title: string; href: string; icon?: IconImage; iconBackground?: IconBackground }
>;

const addressPage = (address: string) => `https://etc.blockscout.com/address/${address}`;

function PoolName({ row, pages, words }: { row: PoolRow; pages: PoolPages; words: PoolWords }) {
  const page = row.id ? pages[row.id] : undefined;
  if (page || row.id) {
    const title = page?.title ?? row.name;
    return (
      <span className="flex items-center gap-x-2">
        <IconTile
          {...(page?.icon ? { image: page.icon } : { monogram: title.slice(0, 1) })}
          size="xs"
          background={page?.iconBackground}
        />
        {page ? <a href={page.href}>{title}</a> : title}
      </span>
    );
  }
  const address = row.addresses[0] ?? "";
  return (
    <a
      href={addressPage(address)}
      rel="noopener"
      title={words.unnamed}
      className="font-mono text-small"
    >
      {row.name}
    </a>
  );
}

export function PoolShares({
  snapshot,
  pages,
  words,
  locale = "en",
  intro = true,
  framed = false,
  keep = false,
}: {
  snapshot: PoolStatus;
  pages: PoolPages;
  words: PoolWords;
  locale?: string;
  intro?: boolean;
  framed?: boolean;
  keep?: boolean;
}) {
  const pools = useLivePart("pools", snapshot, newerPools);
  const counted = new Set(pools.pools.map((p) => p.id));
  const gone = keep ? snapshot.pools.filter((p) => p.id && !counted.has(p.id)) : [];
  const rows = [
    ...pools.pools,
    ...gone.map((p) => ({ ...p, blocks: 0, share: 0, hashrate: undefined })),
  ];
  const c = words.columns;
  const number = (digits: number) =>
    new Intl.NumberFormat(intlLocale(locale), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  const percent = (v: number) => `${number(1).format(v)}%`;
  const rate = (v: number) => `${si(v, 1, locale)}H/s`;
  const blockscout = (
    <a href={pools.source.url} rel="noopener">
      {words.blockscout}
    </a>
  );
  const heads: [string, boolean][] = [
    [c.pool, false],
    [c.share, true],
    [c.blocks, true],
    [c.hashrate, true],
  ];
  const largest = Math.max(...pools.pools.map((p) => p.share), pools.other?.share ?? 0, 1e-9);
  const shareCell = (share: number, named: boolean) => (
    <td className={cx(tableCell, "w-1/2 min-w-48")}>
      <span className="flex items-center gap-x-3">
        <ShareBar share={share / largest} quiet={!named} data-pool-bar="" />
        <span className="w-14 shrink-0 text-end font-mono tabular-nums">{percent(share)}</span>
      </span>
    </td>
  );
  return (
    <div data-pool-shares={pools.fetchedAt} data-pagefind-ignore="">
      {intro ? <p className={sectionDescription}>{words.intro}</p> : null}
      <div data-table-wrap className={cx("overflow-x-auto", framed ? insetFrame : "scroll-shade")}>
        <table data-table className="m-0 table w-full min-w-120 border-collapse text-ui">
          <thead>
            <tr>
              {heads.map(([label, numeric]) => (
                <th
                  key={label}
                  scope="col"
                  className={cx(tableHead, numeric ? "text-end" : "text-start")}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={pools.stale ? "text-dim" : undefined}>
            {rows.map((row) => (
              <tr key={row.id ?? row.addresses[0]} data-pool={row.id ?? row.addresses[0]}>
                <td className={cx(tableCell, "min-w-40 text-start")}>
                  <PoolName row={row} pages={pages} words={words} />
                </td>
                {shareCell(row.share, Boolean(row.id))}
                <td className={cx(tableCell, tableNumeric)}>{number(0).format(row.blocks)}</td>
                <td className={cx(tableCell, tableNumeric)}>
                  {row.hashrate !== undefined ? <bdi>{rate(row.hashrate)}</bdi> : null}
                </td>
              </tr>
            ))}
            {pools.other ? (
              <tr data-pool="other">
                <td className={cx(tableCell, "text-start text-copy")}>
                  {fill(words.other, { n: number(0).format(pools.other.addresses) })}
                </td>
                {shareCell(pools.other.share, false)}
                <td className={cx(tableCell, tableNumeric)}>
                  {number(0).format(pools.other.blocks)}
                </td>
                <td className={tableCell} />
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {framed ? null : (
        <p data-pool-window className="mt-v-2 max-w-measure text-meta text-dim">
          {fill(words.window, {
            blocks: number(0).format(pools.window.blocks),
            from: formatDayTime(pools.window.fromAt, locale),
            to: formatDayTime(pools.window.toAt, locale),
            time: formatDayTime(pools.fetchedAt, locale),
          })}{" "}
          {fillNodes(words.source, { blockscout })}
        </p>
      )}
    </div>
  );
}
