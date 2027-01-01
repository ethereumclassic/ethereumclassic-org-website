import { Button, cx } from "../ui/primitives";
import type { AtlasStrings } from "./Atlas";
import type { Phase } from "./atlas-data";

export function Loader({
  phase,
  hydrated,
  strings,
  exploreIndex,
  onRetry,
}: {
  phase: Phase;
  hydrated: boolean;
  strings: AtlasStrings;
  exploreIndex: string;
  onRetry: () => void;
}) {
  const fallback = (
    <p data-atlas-fallback className="m-0 max-w-md text-small text-dim">
      {strings.noScript} <a href={exploreIndex}>{strings.exploreIndex}</a>.
    </p>
  );
  if (!hydrated) {
    return (
      <div className="absolute inset-0 grid place-items-center px-6 py-v-6 text-center">
        {fallback}
      </div>
    );
  }
  if (phase.at === "error") {
    return (
      <div
        data-atlas-loader="error"
        role="alert"
        className="absolute inset-0 grid place-content-center justify-items-center gap-x-3 gap-v-3 px-6 py-v-6 text-center"
      >
        <p className="m-0 font-serif text-head">{strings.failed}</p>
        <Button size="md" onClick={onRetry}>
          {strings.retry}
        </Button>
        {fallback}
      </div>
    );
  }
  const share =
    phase.at === "fetch" && phase.total > 0 ? Math.min(1, phase.got / phase.total) : null;
  const status =
    phase.at === "draw"
      ? strings.drawing
      : `${strings.loading}${
          share !== null
            ? ` ${Math.round(share * 100)}%`
            : phase.at === "fetch" && phase.got > 0
              ? ` ${Math.round(phase.got / 1024)} KB`
              : ""
        }`;
  return (
    <div
      data-atlas-loader={phase.at}
      className="pointer-events-none absolute inset-0 grid place-content-center justify-items-center gap-x-3 gap-v-3"
    >
      <p role="status" className="m-0 font-mono text-meta tracking-mono text-dim tabular-nums">
        {status}
      </p>
      <div className="h-hairline w-40 overflow-hidden bg-line">
        <div
          className={cx(
            "h-full bg-accent",
            share === null ? "w-full motion-safe:animate-pulse" : "transition-[width] duration-150",
          )}
          style={
            share === null
              ? { opacity: phase.at === "draw" ? 1 : 0.6 }
              : { width: `${share * 100}%` }
          }
        />
      </div>
    </div>
  );
}
