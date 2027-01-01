import type { SectionDisplay } from "../../schemas/hub";
import { type CollectionOptions, sharedWidth, spillFrom } from "../ui/primitives";

export type { SectionDisplay };

export const namesOver = 20;
export const fullUpTo = 5;

export interface SectionFacts {
  count: number;
  cards: boolean;
  hubs: boolean;
  links?: boolean;
  display?: SectionDisplay;
  grid?: GridOverride;
}

export interface SectionLayout {
  display: SectionDisplay;
  collection: CollectionOptions & { min?: string };
  full: boolean;
}

export function sectionDisplay(facts: SectionFacts): SectionDisplay {
  if (facts.display && (facts.cards || (facts.display !== "cards" && facts.display !== "names")))
    return facts.display;
  if (facts.cards) return facts.count > namesOver ? "names" : "cards";
  if (facts.hubs || facts.links) return "tiles";
  return "rows";
}

export interface GridOverride {
  columns?: number;
  wideFrom?: number;
  wide?: boolean;
}

export function gridOverride(section: GridOverride): GridOverride | undefined {
  const { columns, wideFrom, wide } = section;
  const over: GridOverride = {
    ...(columns !== undefined ? { columns } : {}),
    ...(wideFrom !== undefined ? { wideFrom } : {}),
    ...(wide !== undefined ? { wide } : {}),
  };
  return Object.keys(over).length ? over : undefined;
}

const wideColumns: Record<SectionDisplay, number> = {
  rows: 1,
  tiles: 4,
  cards: 4,
  names: 6,
};

function ownOptions(
  display: SectionDisplay,
  grid?: GridOverride,
): CollectionOptions & { min?: string } {
  if (display === "rows") return { layout: "list" };
  const base: CollectionOptions & { min?: string } =
    display === "names"
      ? { layout: "grid", maxCols: wideColumns.names, wideFrom: 1, min: "10rem" }
      : {
          layout: "grid",
          maxCols: wideColumns[display],
          wideFrom: spillFrom,
          ...(display === "tiles" ? { min: "16rem" } : {}),
        };
  return {
    ...base,
    ...(grid?.columns !== undefined ? { inColumn: grid.columns } : {}),
    ...(grid?.wideFrom !== undefined ? { wideFrom: grid.wideFrom } : {}),
    ...(grid?.wide !== undefined ? { wide: grid.wide } : {}),
  };
}

export function hubLayouts(sections: readonly SectionFacts[]): SectionLayout[] {
  const displays = sections.map(sectionDisplay);
  const own = sections.map((s, i) => ({
    count: s.count,
    options: ownOptions(displays[i] ?? "rows", s.grid),
  }));
  const shared = sharedWidth(own);
  return sections.map((s, i) => {
    const display = displays[i] ?? "rows";
    return {
      display,
      collection: shared[i] ?? {},
      full: display === "cards" && s.count <= fullUpTo,
    };
  });
}
