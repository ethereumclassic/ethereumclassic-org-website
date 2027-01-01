// The frame page keeps the address /__hero-frame/, outside /__dev/, since scripts load it by that
// name.

import { devPaths, labPath } from "../paths";

export const HERO_PATH = labPath("hero");
export const HERO_FRAME_PATH = "/__hero-frame/";

export const heroPaths = devPaths;

export function heroFramePaths(dev: boolean): { params: { heroframe: string } }[] {
  return dev ? [{ params: { heroframe: "__hero-frame" } }] : [];
}
