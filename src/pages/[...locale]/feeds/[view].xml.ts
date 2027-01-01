import type { APIRoute } from "astro";
import { localePaths } from "../../../i18n/static-paths";
import { type FeedView, feedViews } from "../../../surfaces/feed";
import { feedResponse } from "../../../surfaces/feed-rss";

export function getStaticPaths() {
  return localePaths().flatMap(({ params, props }) =>
    feedViews
      .filter((view) => view !== "news")
      .map((view) => ({ params: { ...params, view }, props: { ...props, view } })),
  );
}

export const GET: APIRoute = ({ props, site }) =>
  feedResponse(props.locale as string, String(site), props.view as FeedView);
