import type { LocaleField } from "../schemas/fields";

export interface LocaleMerge {
  data: Record<string, unknown>;
  translated: string[];
}

const localeMetaKeys = ["translation"];

export function mergeLocale(
  english: Record<string, unknown>,
  translation: Record<string, unknown>,
  translatable: readonly string[],
  file: string,
  localeFields: Readonly<Record<string, LocaleField>> = {},
): LocaleMerge {
  for (const key of Object.keys(translation)) {
    if (!translatable.includes(key) && !localeMetaKeys.includes(key)) {
      throw new Error(
        `${file}: "${key}" is not translatable. Locale files carry only ${[...translatable, ...localeMetaKeys].join(", ")}`,
      );
    }
  }
  const present = (key: string) => translation[key] !== undefined && translation[key] !== null;
  const translated = translatable.filter(present);
  const data: Record<string, unknown> = { ...english };
  for (const key of translated) {
    const field = localeFields[key];
    data[key] = field ? field.merge(english[key], translation[key], file) : translation[key];
  }
  for (const key of localeMetaKeys) if (present(key)) data[key] = translation[key];
  return { data, translated };
}

export function translatesPage(englishBody: string, localeBody: string): boolean {
  return localeBody.trim().length > 0 || englishBody.trim().length === 0;
}
