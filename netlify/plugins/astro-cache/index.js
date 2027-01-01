// Keeps Astro's cache between Netlify builds, as a few compressed archives because a plain
// directory grew too large for Netlify to fetch. Only production builds save it, so unmerged
// code never reaches it.

import { exec, execSync } from "node:child_process";
import { existsSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { promisify } from "node:util";

const mode = process.env.NEOCLASSIC_CACHE;
const context = process.env.CONTEXT;
const sh = promisify(exec);

const has = (command) => {
  try {
    execSync(`command -v ${command}`, { stdio: "ignore", shell: "/bin/sh" });
    return true;
  } catch {
    return false;
  }
};
const zstd = has("zstd");
const ext = zstd ? "zst" : "gz";
const single = `.astro-cache.tar.${ext}`;
const pageParts = 3;
const parts = Array.from({ length: pageParts + 1 }, (_, i) => `.astro-cache-${i}.tar.${ext}`);
const mb = (bytes) => `${Math.round(bytes / 1_048_576)} MB`;
const size = (paths) => paths.reduce((n, p) => n + (existsSync(p) ? statSync(p).size : 0), 0);

const unpack = (archive, into) =>
  sh(zstd ? `zstd -dc ${archive} | tar -x -C ${into}` : `tar -xzf ${archive} -C ${into}`, {
    shell: "/bin/sh",
  });
const pack = (archive, from, list) =>
  sh(
    zstd
      ? `tar -c -C ${from} -T ${list} | zstd -q -T2 -3 -o ${archive}`
      : `tar -czf ${archive} -C ${from} -T ${list}`,
    { shell: "/bin/sh", maxBuffer: 1 << 20 },
  );

const split = ["dist", "renders"];
const partOf = (name) => {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % pageParts;
};

export const onPreBuild = async ({ inputs, utils }) => {
  if (mode === "off" || mode === "clear") {
    console.log(`Not restoring ${inputs.path} (NEOCLASSIC_CACHE=${mode})`);
    return;
  }
  await utils.cache.remove(inputs.path);
  const found = [];
  for (const archive of [...parts, single]) {
    if ((await utils.cache.restore(archive, { move: true })) && existsSync(archive)) {
      found.push(archive);
    }
  }
  if (found.length === 0) {
    console.log(`No cached ${inputs.path} yet`);
    return;
  }
  const started = Date.now();
  rmSync(inputs.path, { recursive: true, force: true });
  const into = dirname(inputs.path);
  await Promise.all(found.map((archive) => unpack(archive, into)));
  console.log(
    `Restored ${inputs.path} from ${found.length} archives (${mb(size(found))}) in ${Date.now() - started} ms`,
  );
  for (const archive of found) rmSync(archive, { force: true });
};

// Delete the folder once packed. It sits inside node_modules, which Netlify caches on its own,
// so it would travel twice and grow past what Netlify can fetch.
export const onPostBuild = async ({ inputs, utils }) => {
  if (mode === "off") {
    console.log(`Not saving ${inputs.path} (NEOCLASSIC_CACHE=off)`);
    rmSync(inputs.path, { recursive: true, force: true });
    return;
  }
  if (context !== "production") {
    console.log(`Not saving ${inputs.path} (CONTEXT=${context}, only production saves)`);
    rmSync(inputs.path, { recursive: true, force: true });
    return;
  }
  if (!existsSync(inputs.path)) {
    console.log(`Nothing to save at ${inputs.path}`);
    return;
  }
  const started = Date.now();
  const from = dirname(inputs.path);
  const name = basename(inputs.path);
  const lists = Array.from({ length: pageParts + 1 }, () => []);
  for (const entry of readdirSync(inputs.path)) {
    if (split.includes(entry)) {
      for (const file of readdirSync(join(inputs.path, entry))) {
        lists[partOf(file)].push(join(name, entry, file));
      }
    } else {
      lists[pageParts].push(join(name, entry));
    }
  }
  const listFiles = lists.map((list, i) => {
    const file = `.astro-cache-${i}.list`;
    writeFileSync(file, `${list.join("\n")}\n`);
    return file;
  });
  await Promise.all(parts.map((archive, i) => pack(archive, from, listFiles[i])));
  for (const file of listFiles) rmSync(file, { force: true });
  const total = size(parts);
  let saved = 0;
  for (const archive of parts) if (await utils.cache.save(archive, { move: true })) saved++;
  await utils.cache.remove(single);
  console.log(
    saved === parts.length
      ? `Saved ${inputs.path} as ${parts.length} archives (${mb(total)}) in ${Date.now() - started} ms`
      : `Saved ${saved} of ${parts.length} archives of ${inputs.path}`,
  );
  rmSync(inputs.path, { recursive: true, force: true });
};
