import { pathOf } from "./routes";

export const redirectsFile = "public/_redirects";
export const fragmentMapFile = "public/legacy-fragments.json";

export interface RedirectRule {
  from: string;
  to: string;
  status: number;
}

export const isNotFoundRule = (rule: RedirectRule): boolean => rule.status === 404;

export type FragmentMap = Record<string, Record<string, string>>;

export function formatRedirects(rules: readonly RedirectRule[], header: readonly string[]): string {
  const lines = header.map((line) => `# ${line}`);
  for (const rule of rules) lines.push(`${rule.from} ${rule.to} ${rule.status}`);
  return `${lines.join("\n")}\n`;
}

export function parseRedirects(text: string): Map<string, RedirectRule> {
  const out = new Map<string, RedirectRule>();
  text.split("\n").forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) return;
    const [from, to, status] = line.split(/\s+/);
    if (!from || !to) throw new Error(`_redirects line ${i + 1}: needs a source and a target`);
    if (out.has(from)) throw new Error(`_redirects line ${i + 1}: ${from} has two rules`);
    out.set(from, { from, to, status: Number(status ?? 301) });
  });
  return out;
}

export function fragmentKey(fragment: string): string {
  try {
    return encodeURI(decodeURI(fragment));
  } catch {
    return fragment;
  }
}

export function matchRedirect(
  rules: ReadonlyMap<string, RedirectRule>,
  splats: readonly RedirectRule[],
  path: string,
): RedirectRule | undefined {
  const bare = pathOf(path);
  const exact = rules.get(path) ?? rules.get(bare) ?? rules.get(`${bare}/`);
  if (exact) return exact;
  for (const rule of splats) {
    const prefix = rule.from.slice(0, -1);
    if (path.startsWith(prefix) || `${bare}/` === prefix) {
      const splat = path.startsWith(prefix) ? path.slice(prefix.length) : "";
      return rule.to.includes(":splat") ? { ...rule, to: rule.to.replace(":splat", splat) } : rule;
    }
  }
  return undefined;
}

export function redirectMatcher(
  rules: ReadonlyMap<string, RedirectRule>,
): (path: string) => RedirectRule | undefined {
  const exact = new Map<string, RedirectRule>();
  const splats: RedirectRule[] = [];
  for (const rule of rules.values()) {
    if (rule.from.endsWith("/*")) splats.push(rule);
    else exact.set(rule.from, rule);
  }
  splats.sort((a, b) => b.from.length - a.from.length);
  return (path) => matchRedirect(exact, splats, path);
}
