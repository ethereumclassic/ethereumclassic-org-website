import { cx, Glyph, type GlyphSize, type GlyphWeight } from "./primitives";

export interface IconProps {
  className?: string;
  weight?: GlyphWeight;
  size?: GlyphSize;
  flip?: boolean;
}

const mirrored = "rtl:-scale-x-100";

export function ArrowOutIcon({
  className,
  weight = "inline",
  size = "em",
  flip = true,
  fade = false,
}: IconProps & { fade?: boolean }) {
  return (
    <Glyph
      weight={weight}
      size={size}
      className={cx(flip && mirrored, fade && "opacity-mark", className)}
      data-icon="out"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Glyph>
  );
}

export function ArrowRightIcon({
  className,
  weight = "inline",
  size = "em",
  flip = true,
}: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="next">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Glyph>
  );
}

export function ArrowUpIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="up">
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </Glyph>
  );
}

export function ArrowDownIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="down">
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </Glyph>
  );
}

export function EnterIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="enter">
      <path d="M20 5v7a3 3 0 0 1-3 3H5" />
      <path d="m9 11-4 4 4 4" />
    </Glyph>
  );
}

export function ChevronRightIcon({
  className,
  weight = "inline",
  size = "em",
  flip = true,
}: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="step">
      <path d="m9 6 6 6-6 6" />
    </Glyph>
  );
}

export function ChevronDownIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="chevron">
      <path d="m6 9 6 6 6-6" />
    </Glyph>
  );
}

export function CloseIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="close">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Glyph>
  );
}

export function CheckIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="check">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Glyph>
  );
}

export function PlusIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="plus">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Glyph>
  );
}

export function InfoIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="info">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <path d="M12 7.5v.01" />
    </Glyph>
  );
}

export function MinusIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="minus">
      <path d="M5 12h14" />
    </Glyph>
  );
}

export function ResetIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="reset">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Glyph>
  );
}

export function MenuIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="menu">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Glyph>
  );
}

export function ContentsIcon({
  className,
  weight = "inline",
  size = "em",
  flip = true,
}: IconProps) {
  return (
    <Glyph
      weight={weight}
      size={size}
      className={cx(flip && mirrored, className)}
      data-icon="contents"
    >
      <path d="M3 6h18M3 12h13.5M3 18h16.5" />
    </Glyph>
  );
}

export function GlobeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="globe">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </Glyph>
  );
}

export function SunIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="sun">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </Glyph>
  );
}

export function MoonIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="moon">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </Glyph>
  );
}

export function OrderIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="order">
      <path d="M7 4v16M3 16l4 4 4-4M14 6h7M14 11h5M14 16h3" />
    </Glyph>
  );
}

export function ExplorerIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="explorer">
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="13" width="8" height="8" />
      <path d="M11 7h3a3 3 0 0 1 3 3v3" />
    </Glyph>
  );
}

export function ProtocolIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="protocol">
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 5-3 14" />
    </Glyph>
  );
}

export function BookIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="book">
      <path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3Z" />
      <path d="M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21Z" />
    </Glyph>
  );
}

export function PulseIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="pulse">
      <path d="M3 12h4l3-7 4 14 3-7h4" />
    </Glyph>
  );
}

const trendPaths = {
  up: "M12 6 20 18H4Z",
  down: "M12 18 4 6h16Z",
  flat: "M12 5l7 7-7 7-7-7Z",
};

export function TrendIcon({
  trend,
  className,
}: {
  trend: keyof typeof trendPaths;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cx("inline-block size-[0.7em] shrink-0 self-center align-[0.02em]", className)}
      data-icon={`trend-${trend}`}
    >
      <path d={trendPaths[trend]} />
    </svg>
  );
}

export function HomeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="home">
      <path d="m3 11 9-8 9 8" />
      <path d="M5.5 9.5V20h13V9.5" />
    </Glyph>
  );
}

export function WindowIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="window">
      <rect x="3" y="4" width="18" height="16" />
      <path d="M3 9h18M6.5 6.5h.01" />
    </Glyph>
  );
}

export function TreeIcon({ className, weight = "inline", size = "em", flip = true }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="tree">
      <path d="M4 5h9" />
      <path d="M6 5v13h4M6 11.5h4" />
      <path d="M14 11.5h6M14 18h6" />
    </Glyph>
  );
}

export function ServerIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="server">
      <rect x="3" y="4" width="18" height="6" />
      <rect x="3" y="14" width="18" height="6" />
      <path d="M7 7h.01M7 17h.01M12 10v4" />
    </Glyph>
  );
}

export function FlaskIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="flask">
      <path d="M9 3h6" />
      <path d="M10 3v6L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9V3" />
      <path d="M7.5 15h9" />
    </Glyph>
  );
}

export function PeopleIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="people">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.2a6.5 6.5 0 0 1 3 5.8" />
    </Glyph>
  );
}

export function TeamIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="team">
      <rect x="9" y="3" width="6" height="5" />
      <rect x="3" y="16" width="6" height="5" />
      <rect x="15" y="16" width="6" height="5" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </Glyph>
  );
}

export function ChatIcon({ className, weight = "inline", size = "em", flip = true }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="chat">
      <path d="M4 4h16v12H10l-5 4v-4H4Z" />
    </Glyph>
  );
}

export function CapIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="cap">
      <path d="M2 9.5 12 5l10 4.5L12 14Z" />
      <path d="M6 11.5V16c1.5 1.5 3.5 2.2 6 2.2s4.5-.7 6-2.2v-4.5" />
      <path d="M22 9.5V15" />
    </Glyph>
  );
}

export function PickaxeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="pickaxe">
      <path d="M4 20 16.1 7.9" />
      <path d="M6 3.5A15 15 0 0 1 20.5 18" />
    </Glyph>
  );
}

export function ChipIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="chip">
      <rect x="7" y="7" width="10" height="10" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </Glyph>
  );
}

export function PieIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="pie">
      <path d="M11 5a8 8 0 1 0 8 8h-8Z" />
      <path d="M14.5 3a6.5 6.5 0 0 1 6.5 6.5h-6.5Z" />
    </Glyph>
  );
}

export function PlugIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="plug">
      <path d="M9 3v5M15 3v5" />
      <path d="M6 8h12v3a6 6 0 0 1-12 0Z" />
      <path d="M12 17v4" />
    </Glyph>
  );
}

export function GaugeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="gauge">
      <path d="M4.2 18a9 9 0 1 1 15.6 0" />
      <path d="m12 14 4-5" />
    </Glyph>
  );
}

export function ArchiveIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="archive">
      <rect x="3" y="4" width="18" height="5" />
      <path d="M5 9v11h14V9" />
      <path d="M10 13h4" />
    </Glyph>
  );
}

export function BriefcaseIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="briefcase">
      <rect x="3" y="7" width="18" height="13" />
      <path d="M9 7V4h6v3" />
      <path d="M3 13h18" />
    </Glyph>
  );
}

export function WalletIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="wallet">
      <path d="M18 8V5H5.5a2 2 0 0 0 0 4H20v11H5.5a2 2 0 0 1-2-2V7" />
      <path d="M16 14.5h.01" />
    </Glyph>
  );
}

export function SwapIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="swap">
      <path d="M4 8h15" />
      <path d="m15 4 4 4-4 4" />
      <path d="M20 16H5" />
      <path d="m9 12-4 4 4 4" />
    </Glyph>
  );
}

export function LayersIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="layers">
      <path d="m12 3-9 5 9 5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </Glyph>
  );
}

export function ShopIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="shop">
      <path d="M3 10 5 4h14l2 6Z" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </Glyph>
  );
}

export function SpannerIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="spanner">
      <path d="M15.5 3.5a5 5 0 0 0-4.6 6.9L3.5 17.8l2.7 2.7 7.4-7.4a5 5 0 0 0 6.9-4.6l-3 3-3-1-1-3Z" />
    </Glyph>
  );
}

export function TerminalIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="terminal">
      <rect x="3" y="4" width="18" height="16" />
      <path d="m7 9 3 3-3 3" />
      <path d="M13 15h4" />
    </Glyph>
  );
}

export function DiamondIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="diamond">
      <path d="m12 2-7 10 7 10 7-10Z" />
      <path d="m5 12 7 3.5 7-3.5" />
    </Glyph>
  );
}

export function ScalesIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="scales">
      <path d="M12 4v16M8 20h8M5 7h14" />
      <path d="M5 7 2.5 13.5a2.6 2.6 0 0 0 5 0Z" />
      <path d="m19 7-2.5 6.5a2.6 2.6 0 0 0 5 0Z" />
    </Glyph>
  );
}

export function SunriseIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="sunrise">
      <path d="M2.5 18h19M6.5 18a5.5 5.5 0 0 1 11 0" />
      <path d="M12 5v3M4.6 9.6l2.1 2.1M19.4 9.6l-2.1 2.1" />
    </Glyph>
  );
}

export function MeshIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="mesh">
      <circle cx="12" cy="4.5" r="2" />
      <circle cx="4.5" cy="17.5" r="2" />
      <circle cx="19.5" cy="17.5" r="2" />
      <path d="M11 6.2 5.5 15.8M13 6.2l5.5 9.6M6.5 17.5h11" />
    </Glyph>
  );
}

export function GemCoinIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="gem-coin">
      <circle cx="12" cy="12" r="9.5" />
      <path fill="currentColor" d="m12 7-3.2 5 3.2 5 3.2-5Z" />
    </Glyph>
  );
}

export function CoinsIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="coins">
      <path d="M5 6.5c0-1.66 3.13-3 7-3s7 1.34 7 3-3.13 3-7 3-7-1.34-7-3Z" />
      <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" />
      <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" />
    </Glyph>
  );
}

export function HammerIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="hammer">
      <path d="m13.5 3 7.5 7.5-3 3L10.5 6Z" />
      <path d="M13 8.5 3.5 18 6 20.5 15.5 11" />
    </Glyph>
  );
}

export function OrbitIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="orbit">
      <path d="M4.93 4.93a10 4 45 0 1 14.14 14.14 10 4 45 0 1-14.14-14.14Z" />
      <path d="M19.07 4.93a10 4 -45 0 1-14.14 14.14 10 4 -45 0 1 14.14-14.14Z" />
      <path d="M12 12h.01" />
    </Glyph>
  );
}

export function TrendLineIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="trend-line">
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </Glyph>
  );
}

export function FolderIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="folder">
      <path d="M3 5h6l2 3h10v11H3Z" />
    </Glyph>
  );
}

export function DownloadIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="download">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </Glyph>
  );
}

export function RowsIcon({ className, weight = "inline", size = "em", flip = true }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="rows">
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
    </Glyph>
  );
}

export function BarsIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="bars">
      <path d="M3 20h18" />
      <path d="M7 20v-7M12 20V5M17 20v-10" />
    </Glyph>
  );
}

export function SignpostIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="signpost">
      <path d="M12 3v18" />
      <path d="M12 5h6l2 2-2 2h-6" />
      <path d="M12 12H6l-2 2 2 2h6" />
    </Glyph>
  );
}

export function GridIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="grid">
      <path d="M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z" />
    </Glyph>
  );
}

export function DoorIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="door">
      <path d="M3 21h18" />
      <path d="M5 21V3h14v18" />
      <path d="M5 3l8 2.5V21" />
      <path d="M10.5 13h.01" />
    </Glyph>
  );
}

export function ShieldIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="shield">
      <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6Z" />
      <path d="m9 12 2 2 4-4" />
    </Glyph>
  );
}

export function DivergeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="diverge">
      <path d="M12 21v-9L5 5M12 12l7-7" />
      <path d="M5 10V5h5M19 10V5h-5" />
    </Glyph>
  );
}

export function StarIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="star">
      <path
        fill="currentColor"
        d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.8Z"
      />
    </Glyph>
  );
}

export function NorthStarIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="north-star">
      <path d="M12 3 13.8 10.2 21 12 13.8 13.8 12 21 10.2 13.8 3 12 10.2 10.2Z" />
    </Glyph>
  );
}

export function AnchorIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="anchor">
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v14M8 10.5h8" />
      <path d="M4.5 13a7.5 7.5 0 0 0 15 0" />
    </Glyph>
  );
}

export function MapIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="map">
      <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
      <path d="M9 3v15M15 6v15" />
    </Glyph>
  );
}

export function EyeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="eye">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </Glyph>
  );
}

export function BanknoteIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="banknote">
      <path d="M2 6h20v12H2Z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </Glyph>
  );
}

export function SafeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="safe">
      <path d="M3 4h18v15H3Z" />
      <path d="M6 19v2M18 19v2" />
      <circle cx="11" cy="11.5" r="3" />
      <path d="M17 9.5v4" />
    </Glyph>
  );
}

export function IngotsIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="ingots">
      <path d="M2.5 20l2-5.5h15l2 5.5Z" />
      <path d="M7 11l1.5-5.5h7L17 11Z" />
    </Glyph>
  );
}

export function BankIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="bank">
      <path d="M3 9h18L12 4Z" />
      <path d="M6 12v6M10 12v6M14 12v6M18 12v6" />
      <path d="M3 21h18" />
    </Glyph>
  );
}

export function ReportIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="report">
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <path d="M9 17v-3M12 17v-6M15 17v-4" />
    </Glyph>
  );
}

export function StepsIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="steps">
      <path d="M3 5h4v4h4v4h4v4h6" />
    </Glyph>
  );
}

export function RocketIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="rocket">
      <path d="M12 3c2.7 2.2 4 5.7 4 10.5V17H8v-3.5C8 8.7 9.3 5.2 12 3Z" />
      <path d="M8 13.5 5 16.5V20l3-3M16 13.5l3 3V20l-3-3" />
      <path d="M12 9.5h.01M12 20v1.5" />
    </Glyph>
  );
}

export function ShareIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="share">
      <path d="M12 15V3" />
      <path d="m7.5 7.5 4.5-4.5 4.5 4.5" />
      <path d="M5 11v9h14v-9" />
    </Glyph>
  );
}

export function LinkIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="link">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L11.8 5.2" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </Glyph>
  );
}

export function MarkdownIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="markdown">
      <path d="M2.5 5.5h19v13h-19Z" />
      <path d="M6 15V9l2.5 3L11 9v6" />
      <path d="M16.5 9v6" />
      <path d="m14 12.5 2.5 2.5 2.5-2.5" />
    </Glyph>
  );
}

export function EditIcon({ className, weight = "inline", size = "em", flip = true }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="edit">
      <path d="M4 20h4L19.5 8.5l-4-4L4 16Z" />
      <path d="m13 7 4 4" />
    </Glyph>
  );
}

export function AlertIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="alert">
      <path d="M12 4 2.5 20h19Z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </Glyph>
  );
}

export function PinIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="pin">
      <path d="M12 21.5s7-6.5 7-11.5a7 7 0 0 0-14 0c0 5 7 11.5 7 11.5Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Glyph>
  );
}

export function CalendarIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="calendar">
      <path d="M4 5h16v16H4z" />
      <path d="M4 10h16" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </Glyph>
  );
}

export function FlagIcon({ className, weight = "inline", size = "em", flip = true }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={cx(flip && mirrored, className)} data-icon="flag">
      <path d="M5 21V4" />
      <path d="M5 4h13l-3 4.5 3 4.5H5" />
    </Glyph>
  );
}

export function FeedIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="feed">
      <path d="M5 11a8 8 0 0 1 8 8" />
      <path d="M5 5a14 14 0 0 1 14 14" />
      <circle cx="6" cy="18" r="1" />
    </Glyph>
  );
}

export function CopyIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="copy">
      <rect x="9" y="9" width="11" height="11" />
      <path d="M15 9V4H4v11h5" />
    </Glyph>
  );
}

export function CodeIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="code">
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
    </Glyph>
  );
}

// The two marks below are logos from Simple Icons (CC0, https://simpleicons.org).

export function NixIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="nix">
      <path
        fill="currentColor"
        stroke="none"
        d="M7.352 1.592l-1.364.002L5.32 2.75l1.557 2.713-3.137-.008-1.32 2.34H14.11l-1.353-2.332-3.192-.006-2.214-3.865zm6.175 0l-2.687.025 5.846 10.127 1.341-2.34-1.59-2.765 2.24-3.85-.683-1.182h-1.336l-1.57 2.705-1.56-2.72zm6.887 4.195l-5.846 10.125 2.696-.008 1.601-2.76 4.453.016.682-1.183-.666-1.157-3.13-.008L21.778 8.1l-1.365-2.313zM9.432 8.086l-2.696.008-1.601 2.76-4.453-.016L0 12.02l.666 1.157 3.13.008-1.575 2.71 1.365 2.315L9.432 8.086zM7.33 12.25l-.006.01-.002-.004-1.342 2.34 1.59 2.765-2.24 3.85.684 1.182H7.35l.004-.006h.001l1.567-2.698 1.558 2.72 2.688-.026-.004-.006h.01L7.33 12.25zm2.55 3.93l1.354 2.332 3.192.006 2.215 3.865 1.363-.002.668-1.156-1.557-2.713 3.137.008 1.32-2.34H9.881Z"
      />
    </Glyph>
  );
}

export function DockerIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="docker">
      <path
        fill="currentColor"
        stroke="none"
        d="M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z"
      />
    </Glyph>
  );
}

export function MailIcon({ className, weight = "inline", size = "em" }: IconProps) {
  return (
    <Glyph weight={weight} size={size} className={className} data-icon="mail">
      <rect x="3" y="6" width="18" height="13" />
      <path d="m3.5 7 8.5 7 8.5-7" />
    </Glyph>
  );
}
