// Light sources start at media "not all" so they stay off without JS. The island switches each
// to the query in its data-still-light.

import type { StopStills, ThemedStill } from "./statue-stills";

export function HeroStill({ still, sizes }: { still: ThemedStill; sizes: string }) {
  return (
    <picture>
      <source
        data-still-light="all"
        media="not all"
        srcSet={still.light.srcset}
        sizes={sizes}
        type="image/webp"
      />
      <img
        className="statue-still motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out"
        src={still.dark.src}
        srcSet={still.dark.srcset}
        sizes={sizes}
        width={still.dark.width}
        height={still.dark.height}
        alt=""
        loading="lazy"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}

const TALL = "(max-aspect-ratio: 1/1)";

export function StopStill({ still }: { still: StopStills }) {
  return (
    <picture className="step-still">
      <source
        data-still-light={TALL}
        media="not all"
        srcSet={still.tall.light.srcset}
        sizes="100vw"
        type="image/webp"
      />
      <source
        data-still-light="all"
        media="not all"
        srcSet={still.wide.light.srcset}
        sizes="100vw"
        type="image/webp"
      />
      <source media={TALL} srcSet={still.tall.dark.srcset} sizes="100vw" type="image/webp" />
      <img
        src={still.wide.dark.src}
        srcSet={still.wide.dark.srcset}
        sizes="100vw"
        width={still.wide.dark.width}
        height={still.wide.dark.height}
        alt=""
        loading="lazy"
        fetchPriority="low"
        decoding="async"
      />
    </picture>
  );
}
