// `pnpm attachments` draws the first page of every PDF under public/ as a
// small webp beside it (x.pdf.webp) and writes src/attachments/manifest.json
// with each file's page count, size and picture. Both are committed. It needs
// pdfinfo and pdftoppm on PATH:
//
//   nix shell nixpkgs#poppler-utils nixpkgs#nodejs_22 nixpkgs#pnpm -c pnpm attachments
//
// A PDF whose entry already matches its size and has its picture is left
// alone, `--all` redraws every one.

import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";
import {
  type PdfFacts,
  pdfFacts,
  previewPathOf,
  previewWidth,
} from "../../src/attachments/manifest";

const run = promisify(execFile);

async function pdfsUnder(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"))
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)))
    .sort();
}

async function pageCount(file: string): Promise<number> {
  const { stdout } = await run("pdfinfo", [file]);
  const pages = Number(stdout.match(/^Pages:\s+(\d+)/m)?.[1]);
  if (!Number.isInteger(pages) || pages < 1) throw new Error(`${file}: pdfinfo gave no page count`);
  return pages;
}

async function drawFirstPage(
  file: string,
  out: string,
): Promise<{ width: number; height: number }> {
  const dir = await mkdtemp(join(tmpdir(), "attachment-"));
  try {
    const stem = join(dir, "page");
    await run("pdftoppm", [
      "-png",
      "-singlefile",
      "-f",
      "1",
      "-l",
      "1",
      "-scale-to-x",
      String(previewWidth * 2),
      "-scale-to-y",
      "-1",
      file,
      stem,
    ]);
    const info = await sharp(`${stem}.png`)
      .flatten({ background: "#ffffff" })
      .resize({ width: previewWidth })
      .webp({ quality: 72 })
      .toFile(out);
    return { width: info.width, height: info.height };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const all = process.argv.includes("--all");
  const root = resolve("public");
  const manifestFile = resolve("src/attachments/manifest.json");
  const out: Record<string, PdfFacts> = {};
  for (const path of await pdfsUnder(root)) {
    const site = `/${path.split("\\").join("/")}`;
    const file = join(root, path);
    const preview = previewPathOf(site);
    const picture = join(root, preview);
    const bytes = (await stat(file)).size;
    const known = pdfFacts[site];
    if (!all && known && known.bytes === bytes && existsSync(picture)) {
      out[site] = known;
      continue;
    }
    const pages = await pageCount(file);
    const { width, height } = await drawFirstPage(file, picture);
    out[site] = { pages, bytes, preview, width, height };
    console.log(`${site}: ${pages} pages, ${preview}`);
  }
  await writeFile(manifestFile, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`${Object.keys(out).length} PDFs in ${relative(process.cwd(), manifestFile)}`);
}

await main();
