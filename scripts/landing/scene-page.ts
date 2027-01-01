import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Page } from "@playwright/test";
import ts from "typescript";

export const ORIGIN = "http://scene.local";

const story = resolve("src/components/landing/story");
const three = resolve("node_modules/three");
const statue = resolve("src/assets/landing/lady-justice.glb");

export type Theme = "dark" | "light";
export type Colours = { dot: string; bg: string };

export async function statueColours(): Promise<Record<Theme, Colours>> {
  const css = await readFile(resolve("src/styles/tokens.css"), "utf8");
  const light = css.slice(css.indexOf(':root[data-theme="light"] {'));
  const read = (from: string, name: string) => {
    const picked = new RegExp(`--statue-${name}:\\s*var\\(--([\\w-]+)\\);`).exec(from)?.[1];
    const value = picked && new RegExp(`--${picked}:\\s*(#[0-9a-f]{6});`, "i").exec(css)?.[1];
    if (!value) throw new Error(`no --statue-${name} in tokens.css`);
    return value;
  };
  return {
    dark: { dot: read(css, "dot"), bg: read(css, "bg") },
    light: { dot: read(light, "dot"), bg: read(light, "bg") },
  };
}

const page = `<!doctype html>
<html><head><meta charset="utf-8">
<style>html, body { margin: 0 } canvas { display: block }</style>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/examples/jsm/":"/three/examples/jsm/"}}</script>
</head><body><canvas></canvas></body></html>`;

export async function openScene(p: Page, model = statue): Promise<void> {
  await p.route(`${ORIGIN}/**`, async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({ contentType: "text/html", body: page });
    if (path === "/model.glb") {
      return route.fulfill({ contentType: "model/gltf-binary", body: await readFile(model) });
    }
    if (path.startsWith("/three/")) {
      const file = resolve(three, path.slice("/three/".length));
      if (!file.startsWith(three)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ contentType: "text/javascript", body: await readFile(file) });
    }
    if (path.startsWith("/story/")) {
      const name = path.slice("/story/".length).replace(/\.ts$/, "");
      if (!/^[a-z-]+$/.test(name)) return route.fulfill({ status: 404, body: "" });
      const source = await readFile(resolve(story, `${name}.ts`), "utf8");
      const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
      });
      return route.fulfill({ contentType: "text/javascript", body: outputText });
    }
    return route.fulfill({ status: 404, body: "" });
  });
  // tsx keeps function names with a __name helper the page does not have.
  await p.addInitScript("globalThis.__name = (f) => f");
  await p.goto(`${ORIGIN}/`);
}

export async function drawPicture(
  p: Page,
  theme: Theme,
  colours: Colours,
  width: number,
  height: number,
  intro: number,
): Promise<void> {
  await p.evaluate(
    async ({ theme, width, height, intro, colours }) => {
      const root = document.documentElement.style;
      root.setProperty("--statue-dot", colours.dot);
      root.setProperty("--statue-bg", colours.bg);
      document.body.style.background = colours.bg;
      const old = document.querySelector("canvas") as HTMLCanvasElement;
      const canvas = document.createElement("canvas");
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      old.replaceWith(canvas);
      const { createEngine } = await import(`${location.origin}/story/engine.ts`);
      const held = globalThis as unknown as { engine?: { dispose(): void } };
      held.engine?.dispose();
      held.engine = await createEngine(canvas, {
        model: "/model.glb",
        reduced: true,
        theme,
        avoid: () => [],
        frame: () => ({ x: 0, y: 0, w: width, h: height }),
        intro,
        tweaks: [],
      });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    },
    { theme, width, height, intro, colours },
  );
}
