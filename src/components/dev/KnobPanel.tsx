import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDownIcon, CloseIcon } from "../ui/Icons";
import {
  Button,
  Chip,
  cx,
  disclosureChevron,
  disclosureSummary,
  Field,
  IconButton,
  Kicker,
  Panel,
} from "../ui/primitives";
import {
  exportCss,
  factorOf,
  factorRange,
  formatOklch,
  KNOBS_KEY,
  type Knob,
  type KnobStore,
  knobGroups,
  lengthOf,
  type Oklch,
  overrideCss,
  sliderRange,
  toOklch,
} from "./knob-css";

const STYLE_ID = "knob-overrides";

function readStore(): KnobStore {
  try {
    const raw = JSON.parse(localStorage.getItem(KNOBS_KEY) ?? "null") as Partial<KnobStore> | null;
    return { values: raw?.values ?? {}, css: raw?.css ?? "", everywhere: raw?.everywhere ?? false };
  } catch {
    return { values: {}, css: "", everywhere: false };
  }
}

function applyCss(css: string) {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = css;
}

const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const slider = "w-full accent-accent";
const label = "font-mono text-meta text-dim";

interface KnobRowProps {
  knob: Knob;
  value: string;
  onShow: boolean;
  set: (key: string, value: string | undefined) => void;
}

const channels: { key: keyof Oklch; name: string; min: number; max: number; step: number }[] = [
  { key: "l", name: "L", min: 0, max: 100, step: 0.1 },
  { key: "c", name: "C", min: 0, max: 0.4, step: 0.001 },
  { key: "h", name: "H", min: 0, max: 360, step: 0.1 },
  { key: "a", name: "A", min: 0, max: 1, step: 0.01 },
];

const KnobRow = memo(function KnobRow({ knob, value, onShow, set }: KnobRowProps) {
  const changed = value !== knob.value;
  const where = knob.media ? ` at ${knob.media}` : "";
  const colour = knob.kind === "colour" ? toOklch(value) : undefined;
  const length = colour ? undefined : lengthOf(value);
  const factor = colour || length ? undefined : factorOf(value);
  const range = sliderRange(lengthOf(knob.value) ? knob.value : value);
  const steps = factor ? factorRange(factorOf(knob.value)?.n ?? factor.n) : undefined;
  const toPx = () => {
    const probe = document.createElement("div");
    probe.style.cssText = `position:absolute;visibility:hidden;width:${value}`;
    document.body.append(probe);
    const px = Math.min(probe.getBoundingClientRect().width, 64);
    probe.remove();
    write(`${Number(px.toFixed(1))}px`);
  };
  const write = (next: string) => set(knob.key, next === knob.value ? undefined : next);
  return (
    <div className="flex flex-col gap-v-1.5 border-t border-line py-v-2.5" data-knob={knob.key}>
      <div className="flex items-center gap-2">
        {knob.kind === "colour" && (
          <span
            className="block size-sq-xs shrink-0 rounded-xs border border-line"
            style={{ background: value }}
          />
        )}
        <code
          className={cx(
            "min-w-0 flex-1 break-all font-mono text-meta",
            changed ? "text-head" : "text-copy",
          )}
        >
          {knob.name}
          {where && <span className="text-dim">{where}</span>}
        </code>
        {!onShow && <span className={label}>{knob.theme}</span>}
        {changed && <Chip tone="positive">changed</Chip>}
        {changed && (
          <Button
            variant="quiet"
            size="sm"
            aria-label={`Reset ${knob.name}`}
            title={`Back to ${knob.value}`}
            onClick={() => set(knob.key, undefined)}
          >
            Reset
          </Button>
        )}
      </div>
      <Field
        value={value}
        spellCheck={false}
        aria-label={`${knob.name}${where}`}
        className="font-mono"
        onChange={(e) => write(e.currentTarget.value)}
      />
      {colour &&
        channels.map((ch) => (
          <label key={ch.key} className="grid grid-cols-[1.5rem_1fr_3.5rem] items-center gap-x-2">
            <span className={label}>{ch.name}</span>
            <input
              type="range"
              className={slider}
              min={ch.min}
              max={ch.max}
              step={ch.step}
              value={colour[ch.key]}
              aria-label={`${knob.name} ${ch.name}`}
              onChange={(e) =>
                write(formatOklch({ ...colour, [ch.key]: Number(e.currentTarget.value) }))
              }
            />
            <span className={cx(label, "text-end")}>
              {Number(colour[ch.key].toFixed(ch.step < 0.01 ? 3 : 2))}
            </span>
          </label>
        ))}
      {length && (
        <input
          type="range"
          className={slider}
          min={range.min}
          max={range.max}
          step={range.step}
          value={length.n}
          aria-label={`${knob.name} slider`}
          onChange={(e) => write(`${Number(e.currentTarget.value)}${length.unit}`)}
        />
      )}
      {factor && steps && (
        <label className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-2">
          <span className={label}>×</span>
          <input
            type="range"
            className={slider}
            min={steps.min}
            max={steps.max}
            step={steps.step}
            value={Math.min(factor.n, steps.max)}
            aria-label={`${knob.name} multiple of ${factor.base}`}
            onChange={(e) => write(factor.write(Number(e.currentTarget.value)))}
          />
          <span className={cx(label, "text-end")}>
            {factor.n} × {factor.base.replace("--", "")}
          </span>
          <Button variant="quiet" size="sm" title="Set as a length of its own" onClick={toPx}>
            px
          </Button>
        </label>
      )}
      {changed && <span className={label}>was {knob.value}</span>}
    </div>
  );
});

export function KnobPanel({ knobs }: { knobs: Knob[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [everywhere, setEverywhere] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState("");
  const [onScreen, setOnScreen] = useState<"dark" | "light">("dark");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const store = readStore();
    const known = new Set(knobs.map((k) => k.key));
    setValues(Object.fromEntries(Object.entries(store.values).filter(([k]) => known.has(k))));
    setEverywhere(store.everywhere);
    setOnScreen(theme());
    setReady(true);
    const watch = new MutationObserver(() => setOnScreen(theme()));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, [knobs]);

  const css = useMemo(() => overrideCss(knobs, values), [knobs, values]);
  const exported = useMemo(() => exportCss(knobs, values), [knobs, values]);

  useEffect(() => {
    if (!ready) return;
    applyCss(css);
    try {
      localStorage.setItem(
        KNOBS_KEY,
        JSON.stringify({ values, css, everywhere } satisfies KnobStore),
      );
    } catch {
      // Private mode, the edits last for this page only.
    }
  }, [ready, css, values, everywhere]);

  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-knobs-open", open);
    const wide = window.matchMedia("(min-width: 64rem)");
    const pad = () => {
      root.style.paddingInlineEnd = open && wide.matches ? "26rem" : "";
      root.style.paddingBlockEnd = open && !wide.matches ? "55vh" : "";
    };
    pad();
    wide.addEventListener("change", pad);
    return () => wide.removeEventListener("change", pad);
  }, [open]);

  const set = useCallback((key: string, value: string | undefined) => {
    setValues((prev) => {
      const next = { ...prev };
      if (value === undefined) delete next[key];
      else next[key] = value;
      return next;
    });
  }, []);

  const flipTheme = () => document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click();
  const copy = async () => {
    await navigator.clipboard.writeText(exported);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const count = Object.keys(values).length;
  const needle = filter.trim().toLowerCase();
  const words = needle.split(/\s+/).filter(Boolean);
  const shown = words.length
    ? knobs.filter((k) => {
        const hay = `${k.key} ${k.group} ${values[k.key] ?? k.value}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
    : knobs;

  if (!open)
    return (
      <div className="fixed end-4 bottom-4 z-menu">
        <Button variant="primary" onClick={() => setOpen(true)}>
          {count ? `Knobs (${count})` : "Knobs"}
        </Button>
      </div>
    );

  return (
    <aside
      aria-label="Knobs"
      data-knob-panel=""
      className="fixed inset-x-0 bottom-0 z-menu flex h-[55vh] flex-col lg:inset-x-auto lg:end-0 lg:top-0 lg:h-auto lg:w-[26rem]"
    >
      <Panel variant="popover" padding="none" className="flex flex-1 flex-col overflow-hidden">
        <div className="flex flex-col gap-v-3 px-4 py-v-3">
          <div className="flex items-center gap-2">
            <Kicker tone="accent" className="m-0 flex-1">
              Knobs, {onScreen} on screen
            </Kicker>
            <Button size="sm" variant="quiet" onClick={flipTheme}>
              {onScreen === "dark" ? "Light" : "Dark"}
            </Button>
            <IconButton
              variant="bare"
              size="sm"
              label="Close the knobs"
              onClick={() => setOpen(false)}
            >
              <CloseIcon weight="tool" size="glyph" />
            </IconButton>
          </div>
          <Field
            type="search"
            placeholder="Search, such as green, light line or 1rem"
            aria-label="Search the knobs"
            value={filter}
            onChange={(e) => setFilter(e.currentTarget.value)}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-v-2 text-small">
            <label className="flex items-center gap-2 text-copy">
              <input
                type="checkbox"
                className="accent-accent"
                checked={everywhere}
                onChange={(e) => setEverywhere(e.currentTarget.checked)}
              />
              Apply on every page
            </label>
            <span className="flex-1 text-dim">{count} changed</span>
            <Button size="sm" variant="default" disabled={!count} onClick={() => setValues({})}>
              Reset all
            </Button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-v-6">
          <details className="border-t border-line py-v-2" open={count > 0}>
            <summary className={cx(disclosureSummary, "text-ui")}>
              Export
              <ChevronDownIcon className={disclosureChevron} />
            </summary>
            {exported ? (
              <div className="flex flex-col gap-v-2 pt-v-2">
                <textarea
                  readOnly
                  value={exported}
                  rows={Math.min(14, exported.split("\n").length)}
                  aria-label="The changed knobs as CSS"
                  className="w-full rounded-md border border-line bg-deep px-2 py-v-2 font-mono text-meta text-head"
                />
                <Button size="sm" variant="primary" onClick={copy}>
                  {copied ? "Copied" : "Copy CSS"}
                </Button>
              </div>
            ) : (
              <p className="m-0 pt-v-2 text-small text-dim">Nothing changed yet.</p>
            )}
          </details>
          {knobGroups.map((group) => {
            const inGroup = shown.filter((k) => k.group === group);
            if (!inGroup.length) return null;
            const changed = inGroup.filter((k) => values[k.key] !== undefined).length;
            const colours = group.includes("Palette") || group === "Other Colours";
            const offScreen =
              (group === "Dark Palette" && onScreen === "light") ||
              (group === "Light Palette" && onScreen === "dark");
            return (
              <details
                key={group}
                className="border-t border-line py-v-2"
                open={colours || Boolean(needle)}
              >
                <summary className={cx(disclosureSummary, "text-ui")}>
                  {group}
                  <span className="text-dim">
                    {inGroup.length}
                    {changed ? `, ${changed} changed` : ""}
                    {offScreen ? ", not on screen" : ""}
                  </span>
                  <ChevronDownIcon className={disclosureChevron} />
                </summary>
                {inGroup.map((knob) => (
                  <KnobRow
                    key={knob.key}
                    knob={knob}
                    value={values[knob.key] ?? knob.value}
                    onShow={knob.theme === "both" || knob.theme === onScreen}
                    set={set}
                  />
                ))}
              </details>
            );
          })}
        </div>
      </Panel>
    </aside>
  );
}
