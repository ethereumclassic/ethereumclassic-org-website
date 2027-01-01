import { useEffect, useRef } from "react";
import type { HeroFrameWindow, Layout } from "./layout";
import { SIZES, sizeId } from "./sizes";

export function Sweep({
  src,
  onSwept,
}: {
  src: string;
  onSwept: (layouts: Record<string, Layout>) => void;
}) {
  const iframe = useRef<HTMLIFrameElement>(null);
  const load = useRef(0);
  useEffect(
    () => () => {
      load.current++;
    },
    [],
  );
  const onLoad = async () => {
    const mine = ++load.current;
    const el = iframe.current;
    const win = el?.contentWindow as HeroFrameWindow | null | undefined;
    if (!el || !win) return;
    await win.document.fonts.ready;
    const refresh = () => new Promise((done) => win.requestAnimationFrame(done));
    const found: Record<string, Layout> = {};
    for (const size of SIZES) {
      el.style.width = `${size.w}px`;
      el.style.height = `${size.h}px`;
      await refresh();
      await refresh();
      if (load.current !== mine) return;
      const layout = win.heroFrame?.measure();
      if (layout) found[sizeId(size)] = layout;
    }
    onSwept(found);
  };
  return (
    <div
      className="pointer-events-none fixed top-0 left-0 size-0 overflow-hidden"
      aria-hidden
      inert
    >
      <iframe
        ref={iframe}
        src={src}
        title="Every screen's layout"
        tabIndex={-1}
        className="max-w-none border-0"
        onLoad={() => void onLoad()}
      />
    </div>
  );
}
