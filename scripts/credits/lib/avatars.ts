import { existsSync, readdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { parse } from "yaml";
import { politeFetch } from "./github";
import { listPages } from "./pages";

export const avatarSize = 256;

export const loginAvatarSize = 128;

export const loginAvatarDir = "content/data/avatars";

interface Options {
  dryRun?: boolean;
  log?: (line: string) => void;
}

async function fetchWebp(login: string, size: number): Promise<Buffer> {
  const res = await politeFetch(`https://github.com/${encodeURIComponent(login)}.png?size=${size}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());
  return sharp(input).resize(size, size, { fit: "cover" }).webp({ quality: 80 }).toBuffer();
}

export async function fetchAvatars(
  root: string,
  people: { person: string; login: string }[],
  options: Options = {},
): Promise<{ fetched: string[]; failed: string[] }> {
  const fetched: string[] = [];
  const failed: string[] = [];
  for (const { person, login } of people) {
    const dir = join(root, "content/wiki/people", person);
    const has = ["avatar.webp", "avatar.png", "avatar.jpg"].some((f) => existsSync(join(dir, f)));
    if (has || !existsSync(dir)) continue;
    if (options.dryRun) {
      options.log?.(`would fetch the avatar of ${login} for ${person}`);
      continue;
    }
    try {
      await writeFile(join(dir, "avatar.webp"), await fetchWebp(login, avatarSize));
      fetched.push(person);
    } catch (error) {
      failed.push(`${person} (${login}): ${(error as Error).message}`);
    }
  }
  return { fetched, failed };
}

export function creditedLogins(root: string): string[] {
  const out = new Set<string>();
  for (const page of listPages(root)) {
    const file = join(root, page, "credits.yaml");
    if (!existsSync(file)) continue;
    const entries = parse(readFileSync(file, "utf8")) as
      | { github?: string; person?: string }[]
      | null;
    for (const e of entries ?? []) if (e.github && !e.person) out.add(e.github.toLowerCase());
  }
  return [...out].sort();
}

export async function fetchLoginAvatars(
  root: string,
  logins: string[],
  options: Options = {},
): Promise<{ fetched: string[]; failed: string[] }> {
  const fetched: string[] = [];
  const failed: string[] = [];
  const dir = join(root, loginAvatarDir);
  const have = new Set(existsSync(dir) ? readdirSync(dir) : []);
  for (const login of logins) {
    const name = `${login.toLowerCase()}.webp`;
    if (have.has(name)) continue;
    if (options.dryRun) {
      options.log?.(`would fetch the avatar of ${login}`);
      continue;
    }
    try {
      const webp = await fetchWebp(login, loginAvatarSize);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, name), webp);
      fetched.push(login);
    } catch (error) {
      failed.push(`${login}: ${(error as Error).message}`);
    }
  }
  return { fetched, failed };
}
