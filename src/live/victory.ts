import { ETH_FROZEN_WORK } from "./derive";
import type { LiveFigures } from "./types";

export function victoryProjection({ totalDifficulty: work, hashrate: rate }: LiveFigures) {
  if (!work || !Number.isFinite(work.value) || work.value <= 0) return null;
  const start = Date.parse(work.fetchedAt);
  if (!Number.isFinite(start)) return null;
  if (work.value > ETH_FROZEN_WORK) return { reached: true, work } as const;
  if (
    !rate ||
    !Number.isFinite(rate.value) ||
    rate.value <= 0 ||
    !Number.isFinite(Date.parse(rate.fetchedAt))
  )
    return null;
  const duration = Math.floor(((ETH_FROZEN_WORK - work.value) / rate.value) * 1000) + 1;
  const crossing = start + duration;
  if (!Number.isFinite(new Date(crossing).getTime())) return null;
  return { reached: false, start, crossing, rate, work } as const;
}
