import type { ReleaseParts } from "../../layouts/news-data";
import { Chip, IconTile } from "../ui/primitives";

export function ReleaseThumb({ release, latest }: { release: ReleaseParts; latest?: string }) {
  return (
    <div
      data-release-thumb=""
      className="relative flex size-full min-w-0 flex-col justify-end bg-ink px-4 py-tile-y"
    >
      {release.icon ? (
        <IconTile
          image={release.icon}
          size="md"
          className="absolute start-4 top-tile-y"
          {...(release.iconBackground ? { background: release.iconBackground } : {})}
        />
      ) : null}
      {latest ? (
        <Chip tone="positive" className="absolute end-4 top-tile-y" data-release-latest="">
          {latest}
        </Chip>
      ) : null}
      <div aria-hidden="true" className="min-w-0">
        <div className="line-clamp-2 font-serif text-figure/[1.15] text-balance text-head">
          {release.client}
        </div>
        <data
          value={release.version}
          dir="ltr"
          className="mt-v-1 block truncate font-mono text-dek text-accent rtl:text-end"
        >
          {release.version}
        </data>
      </div>
    </div>
  );
}
