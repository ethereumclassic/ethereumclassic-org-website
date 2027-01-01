import { isAbsolute, relative, resolve } from "node:path";

export function contentRoot(): string {
  const configured = process.env.NEOCLASSIC_CONTENT ?? "content";
  return isAbsolute(configured) ? configured : resolve(process.cwd(), configured);
}

/** Astro wants `filePath` relative to the project root. */
export function projectPath(path: string): string {
  return relative(process.cwd(), path).split("\\").join("/");
}
