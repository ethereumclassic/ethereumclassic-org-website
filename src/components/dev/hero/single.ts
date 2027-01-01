import statueUrl from "../../../assets/landing/lady-justice.glb?url";
import { themeNow } from "../../landing/story/look";
import { storySteps } from "../../landing/story/text-offset";
import { readViewAsked } from "./address";
import { type HeroFrameWindow, LAYOUT_EVENT, measureLayout } from "./layout";
import { createHeroRenderer } from "./renderer";
import { BLANK } from "./saved";
import { sizeId } from "./sizes";
import { type Measure, measureOf, sharedCam, viewOf } from "./view";

export type HeroViewWindow = Window & { __heroView?: { measure(): Measure | null } };

function nest(size: { w: number; h: number }): void {
  const inner = new URL(location.href);
  inner.searchParams.set("nested", "1");
  const frame = document.createElement("iframe");
  frame.src = inner.href;
  frame.title = document.title;
  frame.width = String(size.w);
  frame.height = String(size.h);
  frame.style.cssText = "display:block;border:0";
  document.documentElement.style.cssText = "height:auto;overflow:auto";
  document.body.style.cssText = `margin:0;width:${size.w}px;height:${size.h}px;overflow:visible`;
  document.body.replaceChildren(frame);
  (window as HeroViewWindow).__heroView = {
    measure: () => (frame.contentWindow as HeroViewWindow | null)?.__heroView?.measure() ?? null,
  };
}

export function startView(): void {
  const asked = readViewAsked(location.search);
  const { nested } = asked;
  if (asked.size && !nested && (innerWidth !== asked.size.w || innerHeight !== asked.size.h)) {
    nest(asked.size);
    return;
  }
  if (asked.theme) document.documentElement.dataset.theme = asked.theme;
  const steps = storySteps();
  const stop = Math.min(asked.scene, Math.max(0, steps.length - 1));
  const title = steps[stop]?.querySelector("h1, h2")?.textContent?.trim() ?? "";
  const canvas = document.querySelector<HTMLCanvasElement>("canvas[data-statue-canvas]");
  if (!canvas) return;
  (window as HeroFrameWindow).heroFrame?.show(stop);

  let measure: Measure | null = null;
  (window as HeroViewWindow).__heroView = { measure: () => measure };
  // Scripts wait on this mark ("ready", or starting "failed"), which the window framing this one
  // carries too.
  const mark = (state: string) => {
    document.documentElement.dataset.heroView = state;
    if (nested && parent !== window) parent.document.documentElement.dataset.heroView = state;
  };
  let fonts = false;
  let frame = 0;
  void createHeroRenderer(statueUrl).then(
    (renderer) => {
      const { points } = renderer;
      const draw = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const layout = measureLayout();
          if (!layout || layout.stop !== stop) return;
          const id = sizeId({ w: Math.round(layout.W), h: Math.round(layout.H) });
          const shared = sharedCam(points, stop, { ...BLANK, same: asked.same, turn: asked.turn });
          const shipped = viewOf(points, stop, id, layout, shared, undefined);
          const view =
            shipped && Object.keys(asked.place).length
              ? viewOf(points, stop, id, layout, shared, { ...shipped.place, ...asked.place })
              : shipped;
          if (!view) {
            measure = null;
            mark("failed: none of her is in front of the camera");
            return;
          }
          renderer.draw(view.pose, layout.W, layout.H, themeNow(), canvas);
          measure = measureOf(points, { stop, title }, view, asked.same);
          if (fonts) mark("ready");
        });
      };
      addEventListener(LAYOUT_EVENT, draw);
      new MutationObserver(draw).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      void document.fonts.ready.then(() => {
        fonts = true;
        draw();
      });
      draw();
    },
    (e) => mark(`failed: ${e instanceof Error ? e.message : e}`),
  );
}
