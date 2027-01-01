import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineHastPlugin, type HastNode } from "satteri";
import sharp, { type Sharp } from "sharp";
import { cacheMode } from "../build-cache";
import { bodySizes, bodyWidths, fallbackWidth } from "../images/body";
import { onWhite } from "./grounds";

type Element = Extract<HastNode, { type: "element" }>;
type ElementContent = Element["children"][number];

const minWidth = 240;

const junkAlt =
  /^(?:image|img|imgur|picture|photo|screenshot|enter image description here|https?|www|https?:\/\/\S*|www\.\S*)$/i;

export function captionOf(alt: unknown, title: unknown): string | undefined {
  for (const text of [title, alt]) {
    if (typeof text !== "string") continue;
    const t = text.trim();
    if (!t || junkAlt.test(t) || /^[\w.-]+\.(?:png|jpe?g|gif|webp|svg|avif)$/i.test(t)) continue;
    return t;
  }
  return undefined;
}

const isElement = (n: ElementContent | undefined, tag?: string): n is Element =>
  n?.type === "element" && (tag === undefined || n.tagName === tag);

const isSame = (n: ElementContent | undefined, el: Element): boolean =>
  isElement(n, el.tagName) &&
  n.properties?.src === el.properties?.src &&
  n.properties?.href === el.properties?.href;

const blank = (n: ElementContent) => n.type === "text" && !n.value.trim();

function only(node: { children: readonly ElementContent[] }): ElementContent | undefined {
  const kids = node.children.filter((n) => !blank(n));
  return kids.length === 1 ? kids[0] : undefined;
}

interface Facts {
  width: number;
  avif: boolean;
  placeholder?: string;
}

const facts = new Map<string, Promise<Facts | undefined>>();

/** Raise this when factsFrom or placeholderOf would answer differently for the same image. */
const factsVersion = 1;

async function keptFacts(
  bytes: Buffer,
  ext: string,
  make: () => Promise<Facts | undefined>,
): Promise<Facts | undefined> {
  if (cacheMode() === "off") return make();
  const dir = resolve(process.env.NEOCLASSIC_CACHE_DIR ?? "node_modules/.astro", "figure-facts");
  const name = createHash("sha256").update(`${factsVersion}${ext}\0`).update(bytes).digest("hex");
  const file = join(dir, `${name.slice(0, 32)}.json`);
  try {
    return JSON.parse(await readFile(file, "utf8")) as Facts;
  } catch {
    // Not seen before.
  }
  const made = await make();
  if (made) {
    const temp = `${file}.${process.pid}`;
    await mkdir(dir, { recursive: true })
      .then(() => writeFile(temp, JSON.stringify(made)))
      .then(() => rename(temp, file))
      .catch(() => {});
  }
  return made;
}

async function placeholderOf(image: Sharp, width: number, height: number): Promise<string> {
  const tiny = await image
    .clone()
    .resize(16, 16, { fit: "inside" })
    .webp({ quality: 50 })
    .toBuffer();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'><filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='20'/><feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter><image preserveAspectRatio='none' filter='url(%23b)' x='0' y='0' width='100%' height='100%' href='data:image/webp;base64,${tiny.toString("base64")}'/></svg>`;
  return `background-image:url("data:image/svg+xml;charset=utf-8,${svg.replace(/</g, "%3C").replace(/>/g, "%3E")}");background-size:cover;background-repeat:no-repeat`;
}

async function factsFrom(
  input: Buffer | string,
  ext: string,
  placeholders: boolean,
): Promise<Facts | undefined> {
  const image = sharp(input, { failOn: "none" });
  const meta = await image.metadata();
  if (!meta.width || !meta.height) return undefined;
  const still = ext !== ".gif" && (meta.pages ?? 1) === 1 && meta.width >= minWidth;
  const found: Facts = { width: meta.width, avif: still };
  if (placeholders && still && (!meta.hasAlpha || (await image.stats()).isOpaque)) {
    found.placeholder = await placeholderOf(image, meta.width, meta.height);
  }
  return found;
}

function factsOf(file: string, placeholders: boolean): Promise<Facts | undefined> {
  let found = facts.get(file);
  if (!found) {
    found = (async () => {
      const ext = extname(file).toLowerCase();
      if (![".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)) return undefined;
      if (!placeholders) return await factsFrom(file, ext, false);
      const bytes = await readFile(file);
      return await keptFacts(bytes, ext, () => factsFrom(bytes, ext, true));
    })().catch(() => undefined);
    facts.set(file, found);
  }
  return found;
}

interface AstroData {
  astro?: { localImagePaths?: Set<string> };
}

function localFile(img: Element, fileURL: URL | undefined, data: AstroData): string | undefined {
  const src = img.properties?.src;
  if (typeof src !== "string" || !fileURL) return undefined;
  const decoded = decodeURI(src);
  if (!data.astro?.localImagePaths?.has(decoded)) return undefined;
  return resolve(dirname(fileURLToPath(fileURL)), decoded);
}

/**
 * Astro's image marker would drop the widths list, so the img gets __ASTRO_IMAGE_ here and loses
 * src. The source counts down from -1 so the two never share a key.
 */
export function responsive(img: Element, f: Facts, index: number): Element {
  const sizes = bodySizes(f.width);
  const src = decodeURI(String(img.properties?.src));
  const marker = (props: Record<string, unknown>) => JSON.stringify({ ...props, src, index });
  const kept = Object.fromEntries(
    Object.entries(img.properties ?? {}).filter(
      ([key, value]) => key !== "src" && typeof value === "string",
    ),
  );
  const out: Element = {
    ...img,
    properties: {
      __ASTRO_IMAGE_: marker({
        width: fallbackWidth(f.width),
        ...kept,
        widths: bodyWidths,
        sizes,
        ...(f.placeholder ? { style: f.placeholder } : {}),
      }),
    },
  };
  if (!f.avif) return out;
  const source: Element = {
    type: "element",
    tagName: "source",
    properties: {
      type: "image/avif",
      __ASTRO_IMAGE_: JSON.stringify({
        format: "avif",
        width: fallbackWidth(f.width),
        widths: bodyWidths,
        sizes,
        src,
        index: -1 - index,
      }),
    },
    children: [],
  };
  return { type: "element", tagName: "picture", properties: {}, children: [source, out] };
}

export const figures = (options: { placeholders: boolean }) => () => {
  const uses = new Map<string, number>();
  return defineHastPlugin({
    name: "neoclassic-figures",
    element: {
      filter: ["img"],
      async visit(node, ctx) {
        const img = node as Element;
        const file = localFile(img, ctx.fileURL, ctx.data as AstroData);
        const f = file ? await factsOf(file, options.placeholders) : undefined;
        const index = uses.get(String(img.properties?.src)) ?? 0;
        if (f) uses.set(String(img.properties?.src), index + 1);
        const drawn = f ? responsive(img, f, index) : img;

        const parent = ctx.parent(img) as Element | undefined;
        const link = isElement(parent, "a") && isSame(only(parent), img) ? parent : undefined;
        const para = link ? (ctx.parent(link) as Element | undefined) : parent;
        const caption = captionOf(img.properties?.alt, img.properties?.title);
        if (isElement(para, "p") && isSame(only(para), link ?? img)) {
          const body: Element = link ? { ...link, children: [drawn] } : drawn;
          const figure: Element = {
            type: "element",
            tagName: "figure",
            properties: {
              dataFigure: "",
              ...(file && onWhite(file) ? { dataGround: "white" } : {}),
            },
            children: caption
              ? [
                  body,
                  {
                    type: "element",
                    tagName: "figcaption",
                    properties: {},
                    children: [{ type: "text", value: caption }],
                  },
                ]
              : [body],
          };
          ctx.replaceNode(para, figure);
          return;
        }
        return f ? drawn : undefined;
      },
    },
  });
};
