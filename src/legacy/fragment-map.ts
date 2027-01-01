import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { unlocalizePath } from "../i18n/paths";
import { type FragmentMap, fragmentMapFile } from "./redirects";
import { pathOf } from "./routes";

let cached: FragmentMap | undefined;

export function fragmentMap(): FragmentMap {
  if (!cached) {
    const file = join(process.cwd(), fragmentMapFile);
    cached = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as FragmentMap) : {};
  }
  return cached;
}

export function fragmentsFor(path: string): Record<string, string> | undefined {
  return fragmentMap()[pathOf(unlocalizePath(path))];
}
