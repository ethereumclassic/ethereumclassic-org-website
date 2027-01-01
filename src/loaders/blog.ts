// Slugs keep the old repo's folder names, case included, so old URLs need no redirect.

import type { Loader } from "astro/loaders";
import { postObject } from "../schemas/blog";
import { blogSlugPattern } from "../schemas/entity-types";
import { botKeys, plainImage, translatableKeys } from "../schemas/fields";
import { markdownFolderLoader } from "./markdown-folder";

export { blogSlugPattern };

export function blogLoader(): Loader {
  const object = postObject(plainImage);
  return markdownFolderLoader({
    name: "neoclassic-blog",
    dir: "blog",
    idPattern: blogSlugPattern,
    idHint: "use letters, digits, dots, hyphens and underscores",
    translatable: translatableKeys(object),
    botOwned: botKeys(object),
  });
}
