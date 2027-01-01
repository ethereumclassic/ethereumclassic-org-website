import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Loader, LoaderContext } from "astro/loaders";
import { contentRoot, projectPath } from "../content-root";
import { type ContentIndex, getIndex } from "../graph/index-scan";
import { answeredLocales, defaultLocale } from "../i18n/locales";
import { videoStill } from "../images/remote";
import { directiveDigestInputs, findDirectives } from "../markdown/directive-inputs";
import { englishHeadingIdsKey } from "../markdown/heading-anchors";
import { computedKeys } from "../schemas/base";
import type { LocaleField } from "../schemas/fields";
import { type CodeFingerprints, codeFingerprints } from "./code-fingerprint";
import { mapLimit } from "./concurrency";
import { entryKey } from "./entry-key";
import { listRecordFolders, type RecordFolder, readRecordFolder, type SourceFile } from "./folder";
import { mergeLocale } from "./locale-merge";
import { localisePlainLinks } from "./plain-links";
import { type RenderCache, renderCache } from "./render-cache";
import { serialised } from "./serial";
import { reloadOnContentChange } from "./watch";
import { rewriteWikilinks } from "./wikilinks";

export interface MarkdownFolderOptions {
  name: string;
  dir: string;
  idPattern: RegExp;
  idHint: string;
  translatable: readonly string[];
  botOwned: readonly string[];
  allowsManaged?: boolean;
  localeFields?: Readonly<Record<string, LocaleField>>;
  derived?: (folder: RecordFolder) => Record<string, unknown>;
}

interface Variant {
  key: string;
  locale: string;
  source: SourceFile;
  data: Record<string, unknown>;
  translated: string[];
  bodySource: SourceFile;
  bodyLocale: string;
}

function checkOwnership(folder: RecordFolder, options: MarkdownFolderOptions): void {
  const fm = folder.index.data;
  const file = projectPath(folder.index.path);
  if ("credits" in fm) throw new Error(`${file}: credits live in credits.yaml`);
  for (const key of computedKeys) {
    if (key in fm) throw new Error(`${file}: "${key}" is set by the loader, remove it`);
    if (folder.sidecar && key in folder.sidecar.data) {
      throw new Error(`${projectPath(folder.sidecar.path)}: "${key}" is set by the loader`);
    }
  }
  const managed =
    options.allowsManaged === true && typeof fm.managed === "string" && fm.managed.length > 0;
  if (!managed) {
    for (const key of options.botOwned) {
      if (key in fm) {
        throw new Error(`${file}: "${key}" is written by a bot, it belongs in data.yaml`);
      }
    }
  }
  for (const [key, value] of Object.entries(options.derived?.(folder) ?? {})) {
    if ((key === "id" || key === "type") && key in fm && fm[key] !== value) {
      throw new Error(
        `${file}: ${key} "${String(fm[key])}" does not match the folder, expected "${value}"`,
      );
    }
  }
}

function variants(folder: RecordFolder, options: MarkdownFolderOptions): Variant[] {
  checkOwnership(folder, options);
  const english: Record<string, unknown> = {
    ...folder.index.data,
    ...(folder.sidecar?.data ?? {}),
    ...(options.derived?.(folder) ?? {}),
    credits: folder.credits?.data ?? [],
  };
  const out: Variant[] = [
    {
      key: folder.id,
      locale: defaultLocale,
      source: folder.index,
      data: english,
      translated: [],
      bodySource: folder.index,
      bodyLocale: defaultLocale,
    },
  ];
  for (const [locale, file] of folder.translations) {
    const merged = mergeLocale(
      english,
      file.data,
      options.translatable,
      projectPath(file.path),
      options.localeFields,
    );
    const hasBody = file.body.trim().length > 0;
    out.push({
      key: entryKey(folder.id, locale),
      locale,
      source: file,
      data: merged.data,
      translated: merged.translated,
      bodySource: hasBody ? file : folder.index,
      bodyLocale: hasBody ? locale : defaultLocale,
    });
  }
  return out;
}

const loadedLocales = new Set(answeredLocales.map((locale) => locale.code));

type AssetStore = LoaderContext["store"] & {
  addAssetImports(assets: string[], filePath?: string): void;
};

type HeadingIdStatus = "english" | "mismatch" | undefined;

async function storeVariant(
  ctx: LoaderContext,
  index: ContentIndex,
  folder: RecordFolder,
  variant: Variant,
  code: CodeFingerprints,
  renders: RenderCache,
): Promise<HeadingIdStatus> {
  const { store, parseData, renderMarkdown, generateDigest } = ctx;
  const body = variant.bodySource;
  // The English entry must be stored first: translations take its rendered heading ids so an
  // English #anchor works in every locale.
  const english =
    variant.bodyLocale === defaultLocale
      ? undefined
      : renderedHeadingIds(store.get(folder.id)?.rendered);
  const rewritten = rewriteWikilinks(body.body, {
    index,
    locale: variant.bodyLocale,
    file: projectPath(body.path),
  });
  const plain = localisePlainLinks(rewritten.markdown, { index, locale: variant.bodyLocale });
  const drawn = directiveDigestInputs(body.body, index, variant.bodyLocale);
  // Asked for on every load, since the prune deletes stills no build has touched for 30 days.
  const stills = await Promise.all(
    findDirectives(body.body)
      .filter((d) => d.name === "video")
      .map(async (d) => (await videoStill(d.attributes))?.src ?? ""),
  );
  const renderCode = Object.keys(drawn).length ? code.directives : code.render;
  const digest = generateDigest({
    source: variant.source.raw,
    english: variant.locale === defaultLocale ? "" : folder.index.raw,
    sidecar: folder.sidecar?.raw ?? "",
    credits: folder.credits?.raw ?? "",
    assets: folder.assets,
    links: rewritten.links.map((id) => index.entries.get(id)?.linkHash ?? ""),
    plainLinks: plain.targets,
    directives: drawn,
    stills,
    englishHeadingIds: english ?? [],
    code: [code.entry, renderCode],
  });
  const input = withFrontmatter(
    body.frontmatter,
    plain.markdown,
    english?.length ? { [englishHeadingIdsKey]: english } : {},
  );
  const renderKey = renders.key({
    input,
    file: body.path,
    assets: folder.assets,
    directives: drawn,
    stills,
    code: renderCode,
  });
  const existing = store.get(variant.key);
  if (existing?.digest === digest) {
    if (existing.rendered) renders.keep(renderKey, existing.rendered);
    // A cached entry still needs its images in this build's asset map, or its icon and body images
    // stay unresolved paths.
    if (existing.assetImports?.length) {
      (store as AssetStore).addAssetImports(existing.assetImports, existing.filePath);
    }
    const status = headingIdStatus(english, renderedHeadingIds(existing.rendered)?.length ?? 0);
    if (status === "mismatch") reportMismatch(ctx, variant, english, existing.rendered);
    return status;
  }

  const filePath = projectPath(variant.source.path);
  const data = await parseData({
    id: variant.key,
    filePath,
    data: {
      ...variant.data,
      locale: variant.locale,
      translated: variant.translated,
      bodyLocale: variant.bodyLocale,
      inlineLinks: rewritten.links,
    },
  });
  const render = (ids?: readonly string[]) =>
    renderMarkdown(
      withFrontmatter(body.frontmatter, plain.markdown, ids ? { [englishHeadingIdsKey]: ids } : {}),
      { fileURL: pathToFileURL(body.path) },
    );
  const cached = renders.get(renderKey);
  let rendered = cached ?? (await render(english?.length ? english : undefined));
  const status = headingIdStatus(english, renderedHeadingIds(rendered)?.length ?? 0);
  if (status === "mismatch") {
    if (english?.length && !cached) rendered = await render();
    reportMismatch(ctx, variant, english, rendered);
  }
  renders.keep(renderKey, rendered);
  store.set({
    id: variant.key,
    data,
    body: body.body,
    filePath,
    digest,
    rendered,
    assetImports: rendered.metadata?.imagePaths,
  });
  return status;
}

export function headingIdStatus(
  english: readonly string[] | undefined,
  count: number,
): HeadingIdStatus {
  if (!english) return undefined;
  if (count !== english.length) return "mismatch";
  return count > 0 ? "english" : undefined;
}

function reportMismatch(
  ctx: LoaderContext,
  variant: Variant,
  english: readonly string[] | undefined,
  rendered: Parameters<typeof renderedHeadingIds>[0],
): void {
  const own = renderedHeadingIds(rendered)?.length ?? 0;
  ctx.logger.warn(
    `${projectPath(variant.bodySource.path)}: ${own} headings against ${english?.length ?? 0} in English, its headings keep ids from their own text and English #anchors miss them`,
  );
}

export function markdownFolderLoader(options: MarkdownFolderOptions): Loader {
  return {
    name: options.name,
    async load(ctx) {
      const root = contentRoot();
      const renders = renderCache(ctx, options.name);
      const run = async () => {
        const index = await getIndex(root);
        const code = codeFingerprints();
        const dir = join(root, options.dir);
        const found = await listRecordFolders(dir);
        const folders = new Map<string, string>();
        for (const { id, dir: folderDir } of found) {
          const existing = folders.get(id);
          if (existing) {
            throw new Error(
              `${projectPath(folderDir)}: id "${id}" is already used by ${projectPath(existing)}`,
            );
          }
          folders.set(id, folderDir);
          if (!options.idPattern.test(id)) {
            throw new Error(
              `${projectPath(folderDir)}: "${id}" is not a valid id, ${options.idHint}`,
            );
          }
        }
        const seen = new Set<string>();
        const tally = { english: 0, mismatch: 0 };
        await mapLimit(found, 8, async ({ id, dir: folderDir }) => {
          const folder = await readRecordFolder(folderDir, id, loadedLocales);
          for (const variant of variants(folder, options)) {
            seen.add(variant.key);
            const status = await storeVariant(ctx, index, folder, variant, code, renders);
            if (status) tally[status]++;
          }
        });
        for (const key of ctx.store.keys()) {
          if (!seen.has(key)) ctx.store.delete(key);
        }
        renders.save();
        if (tally.mismatch) {
          ctx.logger.info(
            `${tally.english} translated bodies carry the English heading ids, ${tally.mismatch} keep their own for a heading count mismatch`,
          );
        }
      };
      const queue = () => serialised(`${options.name}:${root}`, run);
      await queue();
      reloadOnContentChange(ctx.watcher, root, ctx.logger, queue);
    },
  };
}

/**
 * Astro cuts the frontmatter but keeps one newline, so blank lines are added to keep body line
 * numbers matching the file in directive errors.
 */
export function withFrontmatter(
  frontmatter: string,
  body: string,
  extra: Readonly<Record<string, unknown>> = {},
): string {
  const added = Object.entries(extra)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}\n`)
    .join("");
  if (!frontmatter) return added ? `---\n${added}---\n${body}` : body;
  const newlines = frontmatter.split("\n").length - 1;
  const kept = frontmatter.endsWith("\n") ? 1 : 0;
  const open = frontmatter.indexOf("\n") + 1;
  const block = added
    ? `${frontmatter.slice(0, open)}${added}${frontmatter.slice(open)}`
    : frontmatter;
  return `${block}${"\n".repeat(Math.max(0, newlines - kept))}${body}`;
}

export function renderedHeadingIds(
  rendered: { metadata?: { headings?: readonly { slug: string }[] } } | undefined,
): string[] | undefined {
  return rendered?.metadata?.headings?.map((h) => h.slug);
}
