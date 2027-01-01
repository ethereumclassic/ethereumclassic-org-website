import { getGraph } from "../graph/index";
import { fill } from "../i18n/format";
import { intlLocale } from "../i18n/locales";
import { ui } from "../i18n/ui";
import type { Attachment } from "../schemas/attachments";
import { pdfFacts } from "./manifest";

export interface AttachmentProps {
  href: string;
  title: string;
  lang?: string;
  language?: string;
  pages: string;
  size: string;
  preview: { src: string; width: number; height: number };
  page?: { url: string; label: string };
}

export function fileSize(bytes: number, locale: string): string {
  const mega = bytes >= 1_000_000;
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "unit",
    unit: mega ? "megabyte" : "kilobyte",
    maximumFractionDigits: mega ? 1 : 0,
  }).format(bytes / (mega ? 1_000_000 : 1_000));
}

export function languageName(tag: string): string {
  try {
    return new Intl.DisplayNames([tag], { type: "language" }).of(tag) ?? tag;
  } catch {
    return tag;
  }
}

export interface AttachmentContext {
  locale: string;
  title: string;
  id: string;
  file: string;
}

export async function attachmentProps(
  list: readonly Attachment[],
  ctx: AttachmentContext,
): Promise<AttachmentProps[]> {
  if (list.length === 0) return [];
  const t = ui(ctx.locale).post.attachments;
  const graph = await getGraph();
  return list.map((attachment) => {
    const facts = pdfFacts[attachment.file];
    if (!facts) {
      throw new Error(
        `${ctx.file}: attachment ${attachment.file} has no preview, run pnpm attachments`,
      );
    }
    const link =
      attachment.page && attachment.page !== ctx.id
        ? graph.link(`post/${attachment.page}`, ctx.locale)
        : undefined;
    if (attachment.page && attachment.page !== ctx.id && !link) {
      throw new Error(`${ctx.file}: attachment page "${attachment.page}" is not a page`);
    }
    return {
      href: attachment.file,
      title: attachment.title ?? ctx.title,
      ...(attachment.lang
        ? { lang: attachment.lang, language: languageName(attachment.lang) }
        : {}),
      pages: facts.pages === 1 ? t.onePage : fill(t.pages, { n: facts.pages }),
      size: fileSize(facts.bytes, ctx.locale),
      preview: { src: facts.preview, width: facts.width, height: facts.height },
      ...(link ? { page: { url: link.url, label: t.read } } : {}),
    };
  });
}
