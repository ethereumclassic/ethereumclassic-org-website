import { neoSolidPaths, neoViewBox } from "../../brand/neo-logo";
import { cx, focusRing } from "../ui/primitives";

export interface ForkMarkProps {
  label: string;
  text: string;
}

const paths = neoSolidPaths.map((d) => <path key={d} d={d} />);

export function ForkMark({ label, text }: ForkMarkProps) {
  return (
    <details data-fork-mark="" className="group mb-v-6 flow-root">
      <summary
        aria-label={label}
        className={cx(
          "relative float-left me-16 block h-28 cursor-pointer list-none rounded-sm text-accent [&::-webkit-details-marker]:hidden",
          focusRing,
        )}
      >
        <svg
          viewBox={neoViewBox}
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 h-full w-auto overflow-visible text-dim opacity-0 transition-[opacity,translate] duration-700 ease-out group-open:translate-x-[80%] group-open:opacity-mark motion-reduce:transition-none"
        >
          <g className="fill-none stroke-current stroke-hairline" strokeLinejoin="miter">
            {neoSolidPaths.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </svg>
        <svg
          viewBox={neoViewBox}
          aria-hidden="true"
          focusable="false"
          className="relative block h-full w-auto"
        >
          <g fill="currentColor">{paths}</g>
        </svg>
      </summary>
      <p data-fork-text="" className="m-0 overflow-hidden pt-v-2 font-mono text-meta text-dim">
        {text}
      </p>
    </details>
  );
}
