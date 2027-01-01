import type { ComponentType } from "react";
import {
  ChipIcon,
  DiamondIcon,
  GaugeIcon,
  GlobeIcon,
  LayersIcon,
  PickaxeIcon,
  PieIcon,
  PulseIcon,
  RowsIcon,
  ServerIcon,
  SwapIcon,
  TrendLineIcon,
  WindowIcon,
} from "../ui/Icons";

export type StatGlyph = ComponentType<{ className?: string }>;

export const statGlyphs: Record<string, StatGlyph> = {
  market: TrendLineIcon,
  mining: PickaxeIcon,
  blocks: LayersIcon,
  fees: SwapIcon,
  issuance: DiamondIcon,
  activity: PulseIcon,
  "node-counts": ServerIcon,
  live: GaugeIcon,
  nodes: GlobeIcon,
  pools: PieIcon,
  daily: RowsIcon,
  network: ChipIcon,
  charts: TrendLineIcon,
  website: WindowIcon,
  content: RowsIcon,
  traffic: PulseIcon,
};
