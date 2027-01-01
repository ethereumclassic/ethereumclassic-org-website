// Astro removes listeners added through its watcher wrapper before each full sync, then calls
// load() again, so every load() must add them afresh.

import type { AstroIntegrationLogger } from "astro";
import type { LoaderContext } from "astro/loaders";
import { projectPath } from "../content-root";
import { invalidateIndex } from "../graph/index-scan";

type FSWatcher = NonNullable<LoaderContext["watcher"]>;

export function reloadOnContentChange(
  watcher: FSWatcher | undefined,
  root: string,
  logger: AstroIntegrationLogger,
  reload: () => Promise<void>,
): void {
  if (!watcher) return;
  const inRoot = (path: string) => path === root || path.startsWith(`${root}/`);
  // Vite watches the project already, and adding a folder inside it walks the folder again for
  // each loader.
  if (projectPath(root).startsWith("..")) watcher.add(root);
  let timer: ReturnType<typeof setTimeout> | undefined;
  watcher.on("all", (_event: string, path: string) => {
    if (!inRoot(path)) return;
    invalidateIndex(root);
    clearTimeout(timer);
    timer = setTimeout(() => {
      reload().catch((error: Error) => logger.error(error.message));
    }, 100);
  });
}
