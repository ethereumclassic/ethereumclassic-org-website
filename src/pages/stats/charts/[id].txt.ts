import type { APIRoute } from "astro";
import { packPoints } from "../../../live/chart-points";
import { type ChartSpec, chartPoints, chartSpecs, readBackfill } from "../../../live/history-view";

export function getStaticPaths() {
  return chartSpecs
    .filter((spec) => !spec.liveOnly)
    .map((spec) => ({ params: { id: spec.id }, props: { spec } }));
}

export const GET: APIRoute = async ({ props }) => {
  const spec = props.spec as ChartSpec;
  return new Response(
    `${packPoints(chartPoints(spec, await readBackfill(spec.file ?? spec.series)))}\n`,
    {
      headers: { "content-type": "text/plain; charset=utf-8" },
    },
  );
};
