import { neoSolidPaths, neoViewBox } from "../../brand/neo-logo";

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={neoViewBox} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {neoSolidPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
