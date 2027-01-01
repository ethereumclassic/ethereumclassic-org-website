import { chipClass, cx, hasFocusRing } from "../ui/primitives";

export function AtlasLegend({
  kinds,
  chosen,
  all,
  onAll,
  swatches,
  counts,
  labels,
  show,
  stubs,
  stubCount,
  hideStubs,
  onStubs,
  open,
  disabled,
  onToggle,
}: {
  kinds: readonly string[];
  chosen: ReadonlySet<string>;
  all: string;
  onAll: () => void;
  swatches: Map<string, string> | null;
  counts: Map<string, number>;
  labels: Record<string, string>;
  show: string;
  stubs: string;
  stubCount: number;
  hideStubs: boolean;
  onStubs: () => void;
  open: boolean;
  disabled: boolean;
  onToggle: (kind: string) => void;
}) {
  return (
    <fieldset
      data-atlas-legend
      disabled={disabled}
      className={cx(
        "m-0 min-w-0 flex-1 flex-wrap items-center gap-x-1 gap-v-1 border-0 p-0",
        open ? "flex" : "flex max-md:hidden",
      )}
    >
      <legend className="sr-only">{show}</legend>
      <label
        data-atlas-all
        className={cx(
          chipClass(undefined, "tag", false, chosen.size === 0),
          hasFocusRing,
          "cursor-pointer",
        )}
      >
        <input type="checkbox" className="sr-only" checked={chosen.size === 0} onChange={onAll} />
        {all}
      </label>
      {kinds.map((kind) => {
        const on = chosen.has(kind);
        const swatch = swatches?.get(kind);
        return (
          <label
            key={kind}
            className={cx(
              chipClass(undefined, "tag", false, on),
              hasFocusRing,
              "cursor-pointer gap-1.5",
            )}
          >
            <input
              type="checkbox"
              className="sr-only"
              checked={on}
              onChange={() => onToggle(kind)}
            />
            {swatch && (
              <span
                aria-hidden="true"
                data-swatch
                className="size-2 rounded-full"
                style={{ background: swatch }}
              />
            )}
            {labels[kind] ?? kind}
            <span className="min-w-[2ch] text-dim">{counts.get(kind) ?? ""}</span>
          </label>
        );
      })}
      {stubCount > 0 && (
        <label
          data-atlas-stubs
          className={cx(
            chipClass(undefined, "tag"),
            hasFocusRing,
            "ms-2 cursor-pointer gap-1.5",
            // Important, since the chip's own no-underline sets the same property.
            hideStubs && "line-through!",
          )}
        >
          <input type="checkbox" className="sr-only" checked={!hideStubs} onChange={onStubs} />
          <span aria-hidden="true" className="size-2 rounded-full border border-dim" />
          {stubs}
          <span className="min-w-[2ch] text-dim">{stubCount}</span>
        </label>
      )}
    </fieldset>
  );
}
