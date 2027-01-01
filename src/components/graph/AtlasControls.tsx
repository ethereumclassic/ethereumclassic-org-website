import type { ReactNode } from "react";
import type { Camera } from "sigma";
import { CloseIcon, MinusIcon, PlusIcon, ResetIcon } from "../ui/Icons";
import { Button, cx, frame, glass, IconButton, Kicker } from "../ui/primitives";

export function AtlasZoom({
  camera,
  labels,
}: {
  camera: () => Camera | undefined;
  labels: { zoomIn: string; zoomOut: string; reset: string };
}) {
  const buttons: { label: string; onClick: () => void; glyph: ReactNode }[] = [
    {
      label: labels.zoomIn,
      onClick: () => void camera()?.animatedZoom(1.5),
      glyph: <PlusIcon weight="tool" size="glyph" />,
    },
    {
      label: labels.zoomOut,
      onClick: () => void camera()?.animatedUnzoom(1.5),
      glyph: <MinusIcon weight="tool" size="glyph" />,
    },
    {
      label: labels.reset,
      onClick: () => void camera()?.animatedReset(),
      glyph: <ResetIcon weight="tool" size="glyph" />,
    },
  ];
  return (
    <div data-atlas-zoom className="absolute end-2 top-2 flex flex-col gap-v-1.5">
      {buttons.map((b) => (
        <IconButton key={b.label} size="md" glass label={b.label} onClick={b.onClick}>
          {b.glyph}
        </IconButton>
      ))}
    </div>
  );
}

export function AtlasCard({
  kind,
  title,
  url,
  open,
  dismiss,
  onDismiss,
}: {
  kind: string;
  title: string;
  url: string;
  open: string;
  dismiss: string;
  onDismiss: () => void;
}) {
  return (
    <div
      data-atlas-card
      className={cx(
        "absolute inset-x-2 bottom-2 flex items-center gap-3 px-3 py-v-2 md:inset-x-auto md:start-2 md:max-w-md",
        frame,
        glass,
      )}
    >
      <div className="min-w-0 flex-1">
        <Kicker tone="dim" className="m-0">
          {kind}
        </Kicker>
        <p className="m-0 truncate text-ui text-head">{title}</p>
      </div>
      <Button as="a" variant="primary" size="sm" href={url} className="shrink-0">
        {open}
      </Button>
      <IconButton size="sm" label={dismiss} onClick={onDismiss}>
        <CloseIcon />
      </IconButton>
    </div>
  );
}
