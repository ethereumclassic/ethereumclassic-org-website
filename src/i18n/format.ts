import { intlLocale } from "./locales";

const isoLocales = new Set(["en"]);

const at = (day: string) => new Date(`${day}T00:00:00Z`);

export function formatDay(day: string, locale: string): string {
  if (isoLocales.has(locale) || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return day;
  return new Intl.DateTimeFormat(intlLocale(locale), {
    year: "numeric",
    month: "long",
    day: "numeric",
    calendar: "gregory",
    timeZone: "UTC",
  }).format(at(day));
}

export function formatMonth(month: string, locale: string): string {
  if (isoLocales.has(locale) || !/^\d{4}-\d{2}$/.test(month)) return month;
  return new Intl.DateTimeFormat(intlLocale(locale), {
    year: "numeric",
    month: "long",
    calendar: "gregory",
    timeZone: "UTC",
  }).format(at(`${month}-01`));
}

export function formatDayTime(iso: string, locale: string): string {
  return `${formatDay(iso.slice(0, 10), locale)} ${iso.slice(11, 16)} UTC`;
}

export function listSeparator(locale: string): string {
  if (locale === "ja" || locale === "zh" || locale === "zh-yue") return "、";
  if (locale === "ar") return "، ";
  return ", ";
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (all, key: string) =>
    key in values ? String(values[key]) : all,
  );
}

export function fillOrEmpty(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

export function formatCount(n: number, locale: string): string {
  return n.toLocaleString(locale === "en" ? "en-US" : intlLocale(locale));
}

export const formatQuarter = (quarter: string): string => quarter.split("-").reverse().join(" ");
