import { GlobeIcon } from "../ui/Icons";
import { cx, IconButton, menuLink, Panel } from "../ui/primitives";

export interface LangMenuProps {
  label: string;
  current: string;
  options: { code: string; name: string; hreflang: string; href: string }[];
  squeeze?: boolean;
}

/** Every class written out, so Tailwind generates each one. Index is the column count. */
const columns = {
  base: ["", "grid-cols-1", "grid-cols-2"],
  sm: ["", "sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3"],
  lg: ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"],
};

export function LangMenu({ label, current, options, squeeze = true }: LangMenuProps) {
  const n = Math.max(1, options.length);
  return (
    <details
      data-lang-menu=""
      className="relative motion-safe:details-content:opacity-0 motion-safe:details-content:[transition:opacity_150ms_ease-out,content-visibility_150ms_allow-discrete] motion-safe:open:details-content:opacity-100"
    >
      <IconButton as="summary" variant="bare" size="wide" label={label} title={label}>
        <GlobeIcon weight="tool" size="glyph" className={cx(squeeze && "max-xs:hidden")} />
        <span
          data-lang-code=""
          aria-hidden="true"
          className="font-mono text-kicker leading-none font-medium tracking-kicker uppercase [text-box:trim-both_cap_alphabetic]"
        >
          {current}
        </span>
      </IconButton>
      <Panel
        as="ul"
        variant="popover"
        padding="sm"
        data-lang-list=""
        className={cx(
          "absolute end-0 top-full z-menu m-0 mt-v-2 grid w-max max-w-[calc(100vw-2*var(--gutter))] min-w-40 list-none gap-x-1",
          // The list slides on its own, since a transform on ::details-content would move the
          // list's containing block.
          "motion-safe:[transition:translate_150ms_cubic-bezier(0.2,0,0,1)] motion-safe:[details:not([open])>&]:[translate:0_-0.375rem] motion-safe:starting:[details[open]>&]:[translate:0_-0.375rem]",
          columns.base[Math.min(n, 2)],
          columns.sm[Math.min(n, 3)],
          columns.lg[Math.min(n, 4)],
        )}
      >
        {options.map((option) => (
          <li key={option.code} data-lang-item="" className="m-0">
            <a
              data-lang-option=""
              href={option.href}
              hrefLang={option.hreflang}
              lang={option.hreflang}
              aria-current={option.code === current ? "true" : undefined}
              className={cx(menuLink, "whitespace-nowrap")}
            >
              {option.name}
            </a>
          </li>
        ))}
      </Panel>
    </details>
  );
}
