// The server (src/search/render.ts) renders this too and must give the same markup as the
// island.

import { Fragment } from "react";
import { fillOrEmpty, formatCount } from "../../i18n/format";
import { Button, buttonClass, cx, Kicker, RowList } from "../ui/primitives";
import { GroupTabs, groupId } from "./GroupTabs";
import { Hit } from "./Hit";
import { type HitLook, hitLook } from "./hit-look";
import { Empty, ExplorerHint, Footer, Skeleton } from "./ResultStates";
import type { ResultsProps } from "./search-types";

export function Results({
  variant,
  state,
  chain,
  term,
  searchUrl,
  explorers,
  strings,
  onMore,
  moreHref,
  motion,
}: ResultsProps) {
  const page = variant === "page";
  const look: HitLook = page ? hitLook.page : hitLook.compact;
  if (chain) {
    return (
      <ExplorerHint
        term={term}
        explorers={explorers}
        strings={strings}
        page={page}
        className={page ? undefined : "py-v-2"}
      />
    );
  }
  if (state.status === "idle") return null;
  if (state.status === "loading") {
    return (
      <div data-search-status="loading" role="status" className={page ? undefined : "pb-v-2"}>
        <p className={cx(look.status, "flex items-center gap-2")}>
          <span
            aria-hidden="true"
            className="size-1.5 animate-pulse rounded-pill bg-accent motion-reduce:animate-none"
          />
          {strings.loading}
        </p>
        <Skeleton look={look} />
      </div>
    );
  }
  if (state.status === "error") {
    return (
      <p data-search-status="error" className={cx(look.status, !page && "pb-v-3")}>
        {strings.unavailable}
      </p>
    );
  }
  if (state.total === 0) return <Empty query={state.query} strings={strings} page={page} />;
  const shown = state.hits.length;
  const partial = page && shown < state.total;
  const count = fillOrEmpty(
    partial ? strings.countShown : state.total === 1 ? strings.countOne : strings.countMany,
    { n: state.total, shown, q: state.query },
  );
  const Presence = motion?.Presence ?? Fragment;
  const Group = motion?.Group ?? "section";
  return (
    <>
      <p data-search-status="done" className={look.status}>
        {count}
      </p>
      {page && state.groups.length > 1 ? (
        <GroupTabs
          groups={state.groups}
          total={state.total}
          complete={!partial}
          strings={strings}
        />
      ) : null}
      <Presence>
        {state.groups.map((group) => (
          <Group
            key={group.group}
            {...motion?.group}
            data-search-group={group.group}
            id={page ? groupId(group.group) : undefined}
            className={look.group || undefined}
          >
            <div className={look.head}>
              <Kicker as="h2" tone="dim" size={page ? "kicker" : "micro"} className={look.heading}>
                {strings.groups[group.group]}
              </Kicker>
              {page && !partial ? (
                <data value={group.hits.length} data-group-count="" className={look.count}>
                  {formatCount(group.hits.length, "en")}
                </data>
              ) : null}
            </div>
            <RowList as="ol" edge={page ? "bleed" : "framed"} className="m-0">
              <Presence>
                {group.hits.map((hit) => (
                  <Hit
                    key={hit.url}
                    hit={hit}
                    query={state.query}
                    strings={strings}
                    look={look}
                    path={page}
                    item={motion?.Item}
                    itemProps={motion?.item(hit.url)}
                  />
                ))}
              </Presence>
            </RowList>
          </Group>
        ))}
      </Presence>
      {partial && moreHref !== null ? (
        <p
          data-search-more=""
          className="mt-v-6 mb-0 flex flex-wrap items-baseline gap-x-4 gap-v-2"
        >
          <span className="text-small text-dim">{count}</span>
          {moreHref ? (
            <a href={moreHref} rel="next" className={buttonClass("text", "md")}>
              {strings.more}
            </a>
          ) : (
            <Button variant="text" size="md" onClick={onMore} disabled={state.more}>
              {strings.more}
            </Button>
          )}
        </p>
      ) : null}
      {page ? null : <Footer query={state.query} searchUrl={searchUrl} strings={strings} />}
    </>
  );
}
