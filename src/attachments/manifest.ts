import manifest from "./manifest.json";

export interface PdfFacts {
  pages: number;
  bytes: number;
  preview: string;
  width: number;
  height: number;
}

export const pdfFacts: Readonly<Record<string, PdfFacts>> = manifest;

export const previewPathOf = (file: string): string => `${file}.webp`;

export const previewWidth = 320;
