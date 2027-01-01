import { bounds } from "./draw";

export function toggleKind(chosen: ReadonlySet<string>, kind: string): Set<string> {
  const next = new Set(chosen);
  if (next.has(kind)) next.delete(kind);
  else next.add(kind);
  return next;
}

export function narrows(kinds: readonly string[], chosen: ReadonlySet<string>): boolean {
  return chosen.size > 0 && kinds.some((kind) => !chosen.has(kind));
}

export function hiddenKinds(kinds: readonly string[], chosen: ReadonlySet<string>): Set<string> {
  if (!narrows(kinds, chosen)) return new Set();
  return new Set(kinds.filter((kind) => !chosen.has(kind)));
}

export interface CameraTarget {
  x: number;
  y: number;
  ratio: number;
  angle: number;
}

export const fullView: CameraTarget = { x: 0.5, y: 0.5, ratio: 1, angle: 0 };

export const frameMargin = 1.3;
export const frameClosest = 0.1;

export function frameFor(points: Iterable<{ x: number; y: number }>): CameraTarget {
  const { minX, minY, maxX, maxY } = bounds(points);
  if (!Number.isFinite(minX)) return fullView;
  const span = Math.max(maxX - minX, maxY - minY);
  const ratio = Math.min(1, Math.max(frameClosest, span * frameMargin));
  if (ratio === 1) return fullView;
  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, ratio, angle: 0 };
}

export function labelSettings(selection: boolean, fit: number) {
  return selection
    ? { labelDensity: 2, labelGridCellSize: 60, labelRenderedSizeThreshold: 0 }
    : { labelDensity: 0.6, labelGridCellSize: 90, labelRenderedSizeThreshold: 5 * fit };
}
