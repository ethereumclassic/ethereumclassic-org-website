const fold = (text: string): string => text.toLocaleLowerCase().replace(/\s+/g, " ").trim();

export function stripLeadingTitle(summary: string, title: string): string {
  const s = summary.trim();
  const t = title.trim();
  if (!t || fold(s.slice(0, t.length)) !== fold(t)) return s;
  const rest = s
    .slice(t.length)
    .replace(/^[\s:,.;|·-]+/u, "")
    .trim();
  if (!rest) return s;
  return rest.charAt(0).toLocaleUpperCase() + rest.slice(1);
}
