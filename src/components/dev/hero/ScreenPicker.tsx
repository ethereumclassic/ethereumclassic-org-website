import { ArrowRightIcon } from "../../ui/Icons";
import {
  currentBelow,
  cx,
  focusRing,
  frame,
  IconButton,
  linkNav,
  tileHover,
} from "../../ui/primitives";
import { label } from "../controls";
import { GROUPS, type ScreenSize, SIZES, sizeId } from "./sizes";

const THUMB = { w: 76, h: 40 };

const Dot = () => (
  <span className="size-1.5 rounded-full bg-accent">
    <span className="sr-only">moved</span>
  </span>
);

export function ScreenPicker({
  size,
  moved,
  onPick,
}: {
  size: ScreenSize;
  moved: ReadonlySet<string>;
  onPick: (id: string) => void;
}) {
  const id = sizeId(size);
  const at = SIZES.findIndex((s) => sizeId(s) === id);
  const step = (by: number) => {
    const next = SIZES[(Math.max(at, 0) + by + SIZES.length) % SIZES.length];
    if (next) onPick(sizeId(next));
  };
  const group = GROUPS.find((g) => g.sizes.some((s) => sizeId(s) === id));
  const sizes = group?.sizes ?? [size];
  const k = Math.min(
    THUMB.w / Math.max(...sizes.map((s) => s.w)),
    THUMB.h / Math.max(...sizes.map((s) => s.h)),
  );
  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-v-3 border-0 p-0" data-hero-screens={id}>
      <legend className="sr-only">Screen</legend>
      <div className="flex flex-wrap items-center gap-x-5 border-b border-line">
        {GROUPS.map((g) => (
          <button
            key={g.name}
            type="button"
            aria-current={g === group ? "true" : undefined}
            onClick={() => g !== group && g.sizes[0] && onPick(sizeId(g.sizes[0]))}
            className={cx(
              "-mb-hairline inline-flex cursor-pointer items-center gap-x-1.5 py-v-2 text-ui",
              linkNav,
              currentBelow,
              focusRing,
            )}
          >
            {g.name}
            {g.sizes.some((s) => moved.has(sizeId(s))) && <Dot />}
          </button>
        ))}
        <span className="ms-auto flex items-center gap-x-1.5">
          <IconButton size="sm" label="Previous screen" onClick={() => step(-1)}>
            <ArrowRightIcon weight="tool" size="glyph" className="rotate-180" />
          </IconButton>
          <IconButton size="sm" label="Next screen" onClick={() => step(1)}>
            <ArrowRightIcon weight="tool" size="glyph" />
          </IconButton>
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => {
          const on = sizeId(s) === id;
          return (
            <button
              key={sizeId(s)}
              type="button"
              title={s.name}
              aria-pressed={on}
              data-hero-screen={sizeId(s)}
              onClick={() => onPick(sizeId(s))}
              className={cx(
                "flex min-w-24 cursor-pointer flex-col items-center justify-end gap-v-1.5 px-3 py-v-2",
                frame,
                tileHover,
                focusRing,
                on && "bg-accent-wash",
              )}
            >
              <span
                className={cx("rounded-xs border", on ? "border-accent bg-accent" : "border-dim")}
                style={{ width: s.w * k, height: s.h * k }}
              />
              <span className={cx(label, "inline-flex items-center gap-x-1.5", on && "text-head")}>
                {sizeId(s)}
                {moved.has(sizeId(s)) && <Dot />}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
