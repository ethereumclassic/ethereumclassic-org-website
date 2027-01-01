import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { storyStarts, WINDOWS } from "../../landing/story/windows";
import { Button, cx } from "../../ui/primitives";
import { label, slider } from "../controls";
import { type ScreenSize, SIZES, sizeId } from "./sizes";

const LIVE = ["390x844", "820x1180", "1000x1000", "844x390", "1440x900", "2560x1080"];
const TALL = 560;

type Where = { y: number; H: number; stop: number; starts: number[]; end: number };

const screens = (v: number) => v.toFixed(2);

function Timeline({
  scenes,
  scene,
  onScene,
}: {
  scenes: string[];
  scene: number;
  onScene: (stop: number) => void;
}) {
  const rows = useMemo(() => {
    const heights = [...new Set(SIZES.map((s) => s.h))].sort((a, b) => a - b);
    return heights.map((H) => ({
      H,
      ids: SIZES.filter((s) => s.h === H).map(sizeId),
      ...storyStarts(scenes.length, H, WINDOWS),
    }));
  }, [scenes.length]);
  const longest = Math.max(...rows.map((r) => r.end));
  return (
    <div className="flex flex-col gap-v-1" data-hero-timeline="">
      {rows.map(({ H, ids, starts, end }) => (
        <div key={H} className="flex items-center gap-x-3">
          <span className={cx(label, "w-60 shrink-0 truncate")} title={ids.join(", ")}>
            {H} px tall, {screens(end / H)} screens
          </span>
          <div className="flex min-w-0 flex-1">
            <div className="flex" style={{ width: `${(end / longest) * 100}%` }}>
              {starts.map((start, stop) => {
                const next = starts[stop + 1] ?? end;
                return (
                  <Button
                    key={scenes[stop]}
                    size="sm"
                    variant={stop === scene ? "primary" : "default"}
                    title={`${scenes[stop]}: from ${Math.round(start)} px (${screens(start / H)} screens) for ${Math.round(next - start)} px`}
                    data-hero-slot={stop}
                    aria-pressed={stop === scene}
                    onClick={() => onScene(stop)}
                    className="min-w-0 justify-start truncate"
                    style={{ width: `${((next - start) / end) * 100}%` }}
                  >
                    {stop} at {screens(start / H)}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Live({ landing, scenes }: { landing: string; scenes: string[] }) {
  const [id, setId] = useState("1440x900");
  const [open, setOpen] = useState(false);
  const [where, setWhere] = useState<Where | null>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const size: ScreenSize = SIZES.find((s) => sizeId(s) === id) ?? (SIZES[0] as ScreenSize);
  const scale = Math.min(1, TALL / size.h);

  const read = useCallback(() => {
    const win = iframe.current?.contentWindow;
    const section = win?.document.querySelector<HTMLElement>("[data-story-section]");
    if (!win || !section) return;
    const starts = (section.dataset.storyStarts ?? "").split(" ").map(Number);
    const end = section.getBoundingClientRect().bottom + win.scrollY - win.innerHeight;
    setWhere({
      y: win.scrollY,
      H: win.innerHeight,
      stop: Number(section.dataset.storyStop) || 0,
      starts,
      end,
    });
  }, []);
  const onLoad = useCallback(() => {
    const win = iframe.current?.contentWindow;
    if (!win) return;
    win.addEventListener("scroll", read, { passive: true });
    read();
  }, [read]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: another screen is another page
  useEffect(() => setWhere(null), [id, open]);

  const next = where ? where.starts[where.stop + 1] : undefined;
  return (
    <div className="flex flex-col gap-v-2" data-hero-live={open ? id : undefined}>
      <div className="flex flex-wrap items-center gap-x-4 gap-v-2">
        <fieldset className="m-0 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-v-1.5 border-0 p-0">
          <legend className="sr-only">Screen</legend>
          {LIVE.map((screen) => (
            <Button
              key={screen}
              size="sm"
              variant={screen === id ? "primary" : "default"}
              aria-pressed={screen === id}
              data-hero-live-screen={screen}
              onClick={() => setId(screen)}
            >
              {screen}
            </Button>
          ))}
        </fieldset>
        <Button size="sm" data-hero-live-open="" onClick={() => setOpen((on) => !on)}>
          {open ? "Close the Landing" : "Scroll the Landing Here"}
        </Button>
        {open && where && (
          <>
            <label className={cx(label, "flex items-center gap-x-2")}>
              scroll
              <span className="w-72">
                <input
                  type="range"
                  className={slider}
                  data-hero-live-scroll=""
                  min={0}
                  max={Math.round(where.end + where.H)}
                  step={1}
                  value={Math.round(where.y)}
                  onChange={(e) =>
                    iframe.current?.contentWindow?.scrollTo({
                      top: Number(e.currentTarget.value),
                      behavior: "instant",
                    })
                  }
                />
              </span>
            </label>
            <span
              className={cx(label, "text-head tabular-nums")}
              role="status"
              data-hero-live-at=""
            >
              {Math.round(where.y)} px, {screens(where.y / where.H)} screens, stop {where.stop}{" "}
              {scenes[where.stop]}
              {next === undefined
                ? `, the story ends in ${Math.max(0, Math.round(where.end - where.y))} px`
                : `, ${Math.round(next - where.y)} px to the next`}
            </span>
          </>
        )}
      </div>
      {open && (
        <div
          className="relative box-content overflow-hidden rounded-md border border-line bg-deep"
          style={{ width: size.w * scale, height: size.h * scale }}
        >
          <iframe
            ref={iframe}
            key={id}
            src={landing}
            title={`The landing at ${size.w} by ${size.h}`}
            className="absolute top-0 left-0 max-w-none origin-top-left border-0"
            style={{ width: size.w, height: size.h, transform: `scale(${scale})` }}
            onLoad={onLoad}
          />
        </div>
      )}
    </div>
  );
}

export function StoryTiming({
  scenes,
  scene,
  onScene,
  landing,
}: {
  scenes: string[];
  scene: number;
  onScene: (stop: number) => void;
  landing: string;
}) {
  const back = Math.round(WINDOWS.back * 100);
  return (
    <div className="flex flex-col gap-v-3">
      <p className="m-0 max-w-[90ch] text-small text-dim">
        Each bar is the scroll one height of screen gives the story, to one scale, and each piece
        the stretch a stop has: its words stand at their rest place for all of it, and where the
        next piece starts the words change and the statue moves, both at once. The number is where
        the stop takes over, in screen heights from the top of the page. The hero has{" "}
        {slotText(WINDOWS.first)}, a principle {slotText(WINDOWS.slot)} and Over a Decade{" "}
        {slotText(WINDOWS.last)} before the story scrolls away. Scrolling back up, a stop is kept{" "}
        {back}% of a screen past its start. The lengths are the knobs in story/windows.ts and the
        fade's times are in landing/story.css. Press a piece to see that scene.
      </p>
      <Timeline scenes={scenes} scene={scene} onScene={onScene} />
      <Live landing={landing} scenes={scenes} />
    </div>
  );
}

const slotText = (span: [number, number, number]) =>
  `${Math.round(span[0] * 100)}% of the screen's height (${span[1]} to ${span[2]} px)`;
