import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { squarePx } from "../components/ui/primitives";
import type { CreditProps } from "../components/wiki/items";
import { contentRoot } from "../content-root";
import { getGraph } from "../graph/index";
import { fileAvatar, githubAvatar, type RemoteImage } from "../images/remote";
import { linkFor } from "./entity-data";

export interface CreditInput {
  person?: string;
  github?: string;
  name?: string;
  role: string;
  from?: string;
  to?: string;
  edits?: number;
}

const creditAvatarPx = squarePx.glyph;

const avatarCache = new Map<string, Promise<RemoteImage | undefined>>();

function creditAvatar(c: CreditInput): Promise<RemoteImage | undefined> {
  const id = c.person ? `person:${c.person}` : c.github ? `github:${c.github.toLowerCase()}` : "";
  if (!id || import.meta.env?.DEV) return findAvatar(c);
  let found = avatarCache.get(id);
  if (!found) {
    found = findAvatar(c);
    avatarCache.set(id, found);
  }
  return found;
}

async function avatarFile(c: Pick<CreditInput, "person" | "github">): Promise<string | undefined> {
  if (c.person) {
    const node = (await getGraph()).node(c.person);
    const file = node ? resolve(dirname(node.file), "avatar.webp") : undefined;
    return file && existsSync(file) ? file : undefined;
  }
  if (!c.github) return undefined;
  const saved = resolve(contentRoot(), "data/avatars", `${c.github.toLowerCase()}.webp`);
  return existsSync(saved) ? saved : undefined;
}

export async function savedAvatar(
  c: Pick<CreditInput, "person" | "github">,
  px: number,
): Promise<RemoteImage | undefined> {
  const file = await avatarFile(c);
  return file ? fileAvatar(file, px) : undefined;
}

async function findAvatar(c: CreditInput): Promise<RemoteImage | undefined> {
  const file = await avatarFile(c);
  if (file) return fileAvatar(file, creditAvatarPx);
  return c.github && !c.person ? githubAvatar(c.github, creditAvatarPx) : undefined;
}

export async function creditProps(
  credits: unknown,
  locale: string,
  options: { avatars?: boolean } = {},
): Promise<CreditProps[]> {
  if (!Array.isArray(credits)) return [];
  const input = credits as CreditInput[];
  const avatars = options.avatars
    ? await Promise.all(input.map(creditAvatar))
    : input.map(() => undefined);
  const out: CreditProps[] = [];
  for (const [i, c] of input.entries()) {
    const avatar = avatars[i];
    const base = {
      role: c.role,
      from: c.from,
      to: c.to,
      edits: c.edits,
      ...(avatar ? { avatar } : {}),
    };
    if (c.person) {
      const link = await linkFor(c.person, locale);
      out.push({ ...base, name: link?.title ?? c.person, url: link?.url });
    } else if (c.github) {
      out.push({ ...base, name: c.github, url: `https://github.com/${c.github}` });
    } else {
      out.push({ ...base, name: c.name ?? "" });
    }
  }
  return out;
}
