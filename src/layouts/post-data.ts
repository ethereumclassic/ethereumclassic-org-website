const wordsPerMinute = 230;
const charsPerMinute = 500;
const unspaced = new Set(["ja", "zh", "zh-yue", "th"]);

function readable(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^::\w+.*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]|-]/g, " ");
}

export function readingMinutes(body: string, locale: string): number {
  const text = readable(body);
  const minutes = unspaced.has(locale)
    ? text.replace(/\s+/g, "").length / charsPerMinute
    : text.split(/\s+/).filter(Boolean).length / wordsPerMinute;
  return Math.max(1, Math.round(minutes));
}

function sourceNames(src: string): string[] {
  const file = decodeURIComponent(src.split("?")[0]?.split("/").at(-1) ?? "");
  const parts = file.split(".");
  if (parts.length < 2) return [];
  const ext = parts.at(-1);
  const names = [`${parts.slice(0, -1).join(".")}.${ext}`];
  if (parts.length > 2) names.push(`${parts.slice(0, -2).join(".")}.${ext}`);
  return names;
}

export function showsImage(body: string, src: string): boolean {
  return sourceNames(src).some((name) =>
    new RegExp(`(\\]\\(|src=["'])(\\./)?${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(body),
  );
}

export function opensWithVideo(body: string): boolean {
  const first = body
    .split("\n")
    .map((line) => line.trim())
    .find(
      (line) => line !== "" && !/^([-*_])\1{2,}$/.test(line) && !/^(\*\*|__|\*|_).*\1$/.test(line),
    );
  return first?.startsWith("::video") ?? false;
}
