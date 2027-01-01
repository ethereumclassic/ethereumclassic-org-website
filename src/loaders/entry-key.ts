// Kept apart from markdown-folder.ts so page code reads the key without pulling in the loader and
// its build machinery.

import { defaultLocale } from "../i18n/locales";

export function entryKey(id: string, locale: string): string {
  return locale === defaultLocale ? id : `${locale}/${id}`;
}
