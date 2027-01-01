// This module imports nothing, so index.astro can inline sceneOrStill.

/**
 * True when the scene runs. localStorage `etc-statue-software` = 1 allows software rendering,
 * which the Playwright tests and landing scripts need.
 */
export function sceneOrStill(): boolean {
  const stage = document.querySelector<HTMLElement>("[data-story-stage]");
  if (!stage) return false;
  if (stage.dataset.scene) return stage.dataset.scene === "on";
  let on = false;
  try {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    let software = false;
    try {
      software = localStorage.getItem("etc-statue-software") === "1";
    } catch {}
    const gl = saveData
      ? null
      : document
          .createElement("canvas")
          .getContext("webgl2", { failIfMajorPerformanceCaveat: !software });
    // Chrome's software renderer passes the caveat flag, so the renderer's name is checked too.
    const names = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer = gl
      ? String(gl.getParameter(names ? names.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
      : "";
    on =
      Boolean(gl) &&
      (software || !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {}
  stage.dataset.scene = on ? "on" : "off";
  if (!on) {
    const light = document.documentElement.dataset.theme === "light";
    for (const source of document.querySelectorAll<HTMLSourceElement>("[data-still-light]")) {
      source.media = light ? (source.dataset.stillLight ?? "all") : "not all";
    }
    stage.setAttribute("data-still", "");
    const still = stage.querySelector<HTMLImageElement>(".statue-still");
    if (still) still.loading = "eager";
  }
  return on;
}
