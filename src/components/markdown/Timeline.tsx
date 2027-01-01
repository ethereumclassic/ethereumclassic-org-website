import type { ComponentType, ReactNode } from "react";
import {
  etcOnly,
  plannedYear,
  type TimelineFacets,
  timelineQuery,
  timelineYearId,
  timelineYears,
} from "../../graph/timeline";
import { fill, formatQuarter } from "../../i18n/format";
import { KindIcon } from "../search/KindGlyph";
import { tabCountClass } from "../ui/filter-tabs";
import {
  AlertIcon,
  ChatIcon,
  CodeIcon,
  DiamondIcon,
  FlagIcon,
  type IconProps,
  OrderIcon,
  PeopleIcon,
  PinIcon,
  RowsIcon,
  ScalesIcon,
  TrendLineIcon,
} from "../ui/Icons";
import {
  Chip,
  chipClass,
  chipToggle,
  cx,
  hasFocusRing,
  headingLook,
  linkTitle,
  Meta,
} from "../ui/primitives";
import type { ListItem } from "./EntityList";

export interface TimelineItem extends ListItem {
  subkind?: string;
  chain?: string;
  block?: number;
  target?: string;
  symbol?: { viewBox: string; markup: string };
}

export interface TimelineLabels {
  etcOnly: string;
  blockLabel: string;
  oldest: string;
  newest: string;
  planned: string;
  block: string;
  filter: string;
  all: string;
  empty: string;
  reset: string;
  types: Record<string, readonly [string, string]>;
  kinds: Record<string, readonly [string, string]>;
  chains: Record<string, string>;
}

const explorer: Record<string, string> = {
  etc: "https://etc.blockscout.com/block/",
  eth: "https://eth.blockscout.com/block/",
};

const nodeTone: Record<string, string> = {
  etc: "border-accent-line text-accent",
  eth: "border-eth-line text-eth",
  none: "border-line text-dim",
};

const numeral = "font-mono text-meta tabular-nums";
const figure = cx(numeral, "text-dim");

/** The date column's width and gap on wide screens, which the rule's offset repeats. */
const dateColumn = "md:grid-cols-[6.5rem_auto_minmax(0,1fr)]";
const join = cx(
  "relative before:absolute before:w-hairline before:bg-line",
  "before:start-[calc(var(--spacing-sq-md)/2_-_var(--spacing-hairline)/2)] md:before:start-[calc(6.5rem_+_1rem_+_var(--spacing-sq-md)/2_-_var(--spacing-hairline)/2)]",
);
const joinYear =
  "before:top-[calc(var(--spacing)*-16*var(--theme-air))] before:bottom-[calc(var(--spacing)*-4*var(--theme-air)_-_var(--spacing-sq-md)/2)]";
const joinEntry =
  "before:top-[calc(var(--spacing-sq-md)/2)] before:bottom-[calc(var(--spacing)*-6*var(--theme-air)_-_var(--spacing-sq-md)/2)]";

const nameStart =
  "ps-[calc(var(--spacing-sq-md)_+_1rem)] md:ps-[calc(6.5rem_+_2rem_+_var(--spacing-sq-md))]";

const kindIcons: Record<string, ComponentType<IconProps>> = {
  call: ChatIcon,
  community: PeopleIcon,
  development: CodeIcon,
  governance: ScalesIcon,
  incident: AlertIcon,
  markets: TrendLineIcon,
  milestone: FlagIcon,
  summit: PinIcon,
};

function LabelIcon({ type, kind }: { type: string; kind?: string }) {
  const Icon = kind ? kindIcons[kind] : undefined;
  return Icon ? <Icon /> : <KindIcon type={type} />;
}

const reversed = "group-has-[[data-timeline-order]:checked]/timeline:flex-col-reverse";

function Node({ item }: { item: TimelineItem }) {
  const tone = nodeTone[item.chain ?? "none"] ?? nodeTone.none;
  return (
    <span
      aria-hidden="true"
      className="relative z-1 col-start-1 row-span-2 row-start-1 flex size-sq-md shrink-0 items-center justify-center md:col-start-2"
    >
      {item.symbol ? (
        <span
          className={cx(
            "flex size-full items-center justify-center rounded-pill border bg-deep",
            !item.date && "border-dashed",
            tone,
          )}
        >
          <svg
            viewBox={item.symbol.viewBox}
            className="size-sq-xs"
            focusable="false"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: the fork's own symbol.svg, read at build
            dangerouslySetInnerHTML={{ __html: item.symbol.markup }}
          />
        </span>
      ) : item.kind === "fork" ? (
        <span
          className={cx(
            "flex size-full items-center justify-center rounded-pill border bg-deep",
            !item.date && "border-dashed",
            tone,
          )}
        >
          <span className="size-2 rounded-pill bg-current" />
        </span>
      ) : (
        <span className={cx("size-3 rounded-pill bg-current", tone)} />
      )}
    </span>
  );
}

interface Mixed {
  what: boolean;
  chain: boolean;
}

function Entry({
  item,
  labels,
  mixed,
}: {
  item: TimelineItem;
  labels: TimelineLabels;
  mixed: Mixed;
}) {
  const what = !mixed.what
    ? undefined
    : item.subkind
      ? labels.kinds[item.subkind]?.[0]
      : labels.types[item.kind]?.[0];
  const chain = mixed.chain && item.chain === "eth" ? labels.chains.eth : undefined;
  return (
    <li
      data-chain={item.chain}
      data-timeline-entry=""
      data-type={item.kind}
      data-kind={item.subkind}
      data-etc={etcOnly(item) ? "1" : undefined}
      className={cx(
        "m-0 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 text-ui",
        dateColumn,
        join,
        joinEntry,
      )}
    >
      <Node item={item} />
      <div className="col-start-2 row-start-2 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-v-0.5 md:col-start-3 md:row-start-1 md:pt-v-1.5">
        <a
          href={item.url}
          data-stub={item.stub ? "" : undefined}
          className={cx(
            "font-medium no-underline hover:underline hover:decoration-hairline",
            nodeTone[item.chain ?? "none"] ?? nodeTone.none,
          )}
        >
          {item.title}
        </a>
        {(what || chain) && (
          <Meta as="span">
            {what ? (
              <span data-timeline-what="">
                <Chip
                  tone={item.subkind === "incident" ? "caution" : undefined}
                  className="gap-x-[0.4em]"
                >
                  <LabelIcon type={item.kind} kind={item.subkind} />
                  {what}
                </Chip>
              </span>
            ) : null}
            {chain ? <span>{chain}</span> : null}
          </Meta>
        )}
      </div>
      <div className="col-start-2 row-start-1 flex flex-col items-start md:col-start-1 md:row-span-2 md:items-end md:pt-v-2.25">
        {item.block !== undefined ? (
          <a
            href={`${explorer[item.chain ?? "etc"] ?? explorer.etc}${item.block}`}
            rel="noopener"
            title={fill(labels.block, { block: item.block.toLocaleString("en-US") })}
            className={cx(numeral, linkTitle)}
          >
            <data data-fork-block="" value={item.block}>
              {item.block === 0 && `${labels.blockLabel} `}
              {item.block.toLocaleString("en-US")}
            </data>
          </a>
        ) : null}
        {item.date ? (
          <time data-fork-date="" dateTime={item.date} className={figure}>
            {item.date}
          </time>
        ) : item.target ? (
          <span className={figure}>{formatQuarter(item.target)}</span>
        ) : null}
      </div>
      {item.summary ? (
        <p className="col-start-2 row-start-3 m-0 mt-v-1 max-w-measure text-small text-dim md:col-start-3 md:row-start-2">
          {item.summary}
        </p>
      ) : null}
    </li>
  );
}

function Count({ count }: { count: number }) {
  return (
    <data value={count} data-count="" className={tabCountClass}>
      {count.toLocaleString("en-US")}
    </data>
  );
}

const filterChip = cx(chipToggle("box"), "gap-x-[0.5em]");

const chipList = "m-0 flex list-none flex-wrap gap-x-2 gap-v-2 p-0";

function FilterBar({
  facets,
  labels,
  anchor,
  children,
}: {
  facets: TimelineFacets;
  labels: TimelineLabels;
  anchor: string;
  children: ReactNode;
}) {
  const href = (filter: Parameters<typeof timelineQuery>[0]) =>
    `${timelineQuery(filter) || "."}#${anchor}`;
  const types = facets.types.length > 1 ? facets.types : [];
  const kinds = facets.kinds.length > 1 ? facets.kinds : [];
  const tags = [
    { value: "", count: facets.total, label: labels.all, type: undefined },
    ...types.map(({ value, count }) => ({
      value,
      count,
      label: labels.types[value]?.[1] ?? value,
      type: undefined,
    })),
    ...kinds.map(({ value, count, type }) => ({
      value,
      count,
      type,
      label: labels.kinds[value]?.[1] ?? value,
    })),
  ];
  return (
    <nav
      aria-label={labels.filter}
      data-timeline-tags=""
      data-pagefind-ignore=""
      className="mb-v-10"
    >
      <ul className={chipList}>
        {tags.map(({ value, count, label, type }) => (
          <li key={value} className="m-0">
            <a
              href={href(type ? { kind: value } : { type: value })}
              data-timeline-set={type ? "kind" : "type"}
              data-value={value}
              data-type={type}
              aria-current={!value ? "page" : undefined}
              className={filterChip}
            >
              {value ? <LabelIcon type={type ?? value} kind={type && value} /> : <RowsIcon />}
              {label}
              <Count count={count} />
            </a>
          </li>
        ))}
        <li className="m-0">
          <a href={href({ etc: "1" })} data-timeline-set="etc" className={filterChip}>
            <DiamondIcon />
            {labels.etcOnly}
          </a>
        </li>
        <li className="m-0 ms-auto">{children}</li>
      </ul>
    </nav>
  );
}

function OrderSwitch({ labels }: { labels: TimelineLabels }) {
  return (
    <label className={cx(chipClass(undefined, "box", true), "cursor-pointer gap-2", hasFocusRing)}>
      <input
        type="checkbox"
        className="peer sr-only"
        aria-label={labels.newest}
        data-timeline-order=""
      />
      <OrderIcon weight="tool" size="glyph" className="peer-checked:-scale-y-100" />
      <span aria-hidden="true" className="peer-checked:hidden">
        {labels.oldest}
      </span>
      <span aria-hidden="true" className="hidden peer-checked:inline">
        {labels.newest}
      </span>
    </label>
  );
}

export const timelineScript = `(() => {
  const root = document.currentScript && document.currentScript.closest("[data-timeline]");
  if (!root) return;
  const all = (q) => Array.from(root.querySelectorAll(q));
  const items = all("[data-timeline-entry]");
  const years = all("[data-timeline-year]");
  const links = all("a[data-timeline-set]");
  const order = root.querySelector("[data-timeline-order]");
  const empty = root.querySelector("[data-timeline-empty]");
  const keys = ["type", "kind", "etc"];
  const of = (el, key) => el.getAttribute("data-" + key) || "";
  const read = () => {
    const params = new URLSearchParams(location.search);
    const state = {};
    for (const key of keys) {
      const value = params.get(key);
      if (value && items.some((item) => of(item, key) === value)) state[key] = value;
    }
    if (state.kind) state.type = of(items.find((item) => of(item, "kind") === state.kind), "type");
    return state;
  };
  const matches = (item, state) => keys.every((key) => !state[key] || of(item, key) === state[key]);
  const address = (state) => {
    const params = new URLSearchParams();
    for (const key of keys) if (state[key] && !(key === "type" && state.kind)) params.set(key, state[key]);
    if (order && order.checked) params.set("order", "desc");
    const query = params.toString();
    return location.pathname + (query ? "?" + query : "") + "#" + root.id;
  };
  // The view a link shows when it is on, and whether it is on now.
  const view = (link, state) => {
    const set = link.getAttribute("data-timeline-set");
    const value = of(link, "value");
    if (set === "reset") return { on: false, to: {} };
    if (set === "etc") return { on: !!state.etc, to: { ...state, etc: state.etc ? undefined : "1" } };
    if (set === "type") return { on: !state.kind && (state.type || "") === value, to: { type: value, etc: state.etc } };
    return { on: state.kind === value, to: { type: of(link, "type"), kind: value, etc: state.etc } };
  };
  const jumps = years.map((year) =>
    year.id ? Array.from(document.querySelectorAll('a[href="#' + year.id + '"]')) : []
  );
  const apply = () => {
    const state = read();
    let shown = 0;
    for (const item of items) {
      item.hidden = !matches(item, state);
      if (!item.hidden) shown += 1;
    }
    years.forEach((year, i) => {
      year.hidden = !year.querySelector("[data-timeline-entry]:not([hidden])");
      for (const jump of jumps[i]) (jump.closest("li") || jump).hidden = year.hidden;
    });
    document.dispatchEvent(new Event("toc:refresh"));
    if (empty) empty.hidden = shown > 0;
    for (const link of links) {
      const set = link.getAttribute("data-timeline-set");
      const { on, to } = view(link, state);
      const count = items.filter((item) => matches(item, to)).length;
      const number = link.querySelector("[data-count]");
      if (number) {
        number.value = String(count);
        number.textContent = count.toLocaleString("en-US");
      }
      link.setAttribute("href", address(on && set === "kind" ? { etc: state.etc } : to));
      if (on) link.setAttribute("aria-current", set === "type" ? "page" : "true");
      else link.removeAttribute("aria-current");
      if (set === "kind") link.parentElement.hidden = count === 0 && !on;
    }
  };
  if (order) {
    order.checked = new URLSearchParams(location.search).get("order") === "desc";
    order.addEventListener("change", () => {
      history.replaceState(null, "", address(read()));
      apply();
    });
  }
  root.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest("a[data-timeline-set]");
    if (!link) return;
    event.preventDefault();
    history.pushState(null, "", link.getAttribute("href"));
    apply();
  });
  addEventListener("popstate", () => {
    if (order) order.checked = new URLSearchParams(location.search).get("order") === "desc";
    apply();
  });
  apply();
})();`;

export interface TimelineProps {
  items: TimelineItem[];
  labels: TimelineLabels;
  directive?: "timeline" | "fork-timeline";
  facets?: TimelineFacets;
  anchor?: string;
}

export function Timeline({
  items,
  labels,
  directive = "timeline",
  facets,
  anchor = "timeline-view",
}: TimelineProps) {
  const distinct = (values: (string | undefined)[]) => new Set(values.filter(Boolean)).size > 1;
  const mixed: Mixed = {
    what: distinct(items.map((i) => i.subkind ?? i.kind)),
    chain: distinct(items.map((i) => i.chain)),
  };
  const YearHead = facets ? "h2" : "h3";
  return (
    <div
      id={facets ? anchor : undefined}
      className="timeline not-prose group/timeline my-v-6 scroll-mt-[calc(var(--spacing-header)+1.5rem)]"
      data-directive={directive}
      data-timeline=""
    >
      {facets ? (
        <FilterBar facets={facets} labels={labels} anchor={anchor}>
          <OrderSwitch labels={labels} />
        </FilterBar>
      ) : (
        <div className="mb-v-4 flex justify-end">
          <OrderSwitch labels={labels} />
        </div>
      )}
      {facets ? (
        <p data-timeline-empty="" hidden className="m-0 text-dim">
          {labels.empty}{" "}
          <a href={`.#${anchor}`} data-timeline-set="reset" className={linkTitle}>
            {labels.reset}
          </a>
        </p>
      ) : null}
      <ol className={cx("m-0 flex list-none flex-col gap-v-16 p-0", reversed)}>
        {timelineYears(items).map(({ year, entries }) => (
          <li
            key={year}
            id={facets ? timelineYearId(year || plannedYear) : undefined}
            data-timeline-year={year || plannedYear}
            className="m-0"
          >
            <YearHead
              data-timeline-head=""
              className={cx(headingLook.h3, "m-0 mb-v-4", nameStart, join, joinYear)}
            >
              {year || labels.planned}
            </YearHead>
            <ol className={cx("m-0 flex list-none flex-col gap-v-6 p-0", reversed)}>
              {entries.map((item) => (
                <Entry key={item.key} item={item} labels={labels} mixed={mixed} />
              ))}
            </ol>
          </li>
        ))}
      </ol>
      {facets ? (
        // biome-ignore lint/security/noDangerouslySetInnerHtml: the filter script above, a constant
        <script dangerouslySetInnerHTML={{ __html: timelineScript }} />
      ) : null}
    </div>
  );
}
