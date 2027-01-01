import type { Loader } from "astro/loaders";
import { type EntityType, entityFolders, idPattern, titleFromId } from "../schemas/entity-types";
import { registryEntry } from "../schemas/index";
import type { RecordFolder } from "./folder";
import { markdownFolderLoader } from "./markdown-folder";

const iconFiles = ["icon.svg", "icon.png", "icon.webp"];
const avatarFiles = ["avatar.webp", "avatar.png", "avatar.jpg"];

export function derivedFields(type: EntityType, folder: RecordFolder): Record<string, unknown> {
  const out: Record<string, unknown> = { id: folder.id, type };
  const fm = folder.index.data;
  if (fm.status === "stub" && fm.title === undefined) out.title = titleFromId(folder.id);
  if ((type === "project" || type === "org") && fm.icon === undefined) {
    const icon = iconFiles.find((name) => folder.assets.includes(name));
    if (icon) out.icon = `./${icon}`;
  }
  if (type === "person" && fm.avatar === undefined) {
    const avatar = avatarFiles.find((name) => folder.assets.includes(name));
    if (avatar) out.avatar = `./${avatar}`;
  }
  if (type === "fork" && fm.symbolImage === undefined && folder.assets.includes("symbol.svg")) {
    out.symbolImage = "./symbol.svg";
  }
  return out;
}

export function wikiLoader(type: EntityType): Loader {
  const entry = registryEntry(type);
  return markdownFolderLoader({
    name: `neoclassic-wiki-${type}`,
    dir: `wiki/${entityFolders[type]}`,
    idPattern,
    idHint: "use lowercase kebab-case ASCII",
    translatable: entry.translatable,
    botOwned: entry.botOwned,
    allowsManaged: entry.allowsManaged,
    localeFields: entry.localeFields,
    derived: (folder) => derivedFields(type, folder),
  });
}
