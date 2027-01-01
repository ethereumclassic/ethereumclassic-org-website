// Joins commit identities into contributors. Emails are used here only and must never leave this
// module. Weak joins by name never merge two GitHub logins unless a person lists both.

import type { Filters } from "./filters";
import { isBot, isSharedName } from "./filters";

export interface Person {
  id: string;
  title: string;
  aliases: string[];
  github: string[];
  names: string[];
}

export type CreditTarget = { person: string } | { github: string } | { name: string };

export function targetKey(t: CreditTarget): string {
  if ("person" in t) return `person:${t.person}`;
  if ("github" in t) return `github:${t.github.toLowerCase()}`;
  return `name:${t.name}`;
}

export function noreplyLogin(email: string): string | undefined {
  const m = email.toLowerCase().match(/^(?:\d+\+)?([a-z0-9-]+)@users\.noreply\.github\.com$/);
  return m?.[1];
}

const landedKey = (name: string) => `landed:${name}`;

const loginPattern = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;

export function normalizeName(name: string): string {
  return name
    .replace(/\s*[([][^)\]]*[)\]]\s*$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function distinctiveName(name: string): boolean {
  const n = name.trim();
  if (/\s/.test(n)) return true;
  return /[0-9]|[a-z][A-Z]|[-_]/.test(n);
}

export interface Report {
  conflicts: Set<string>;
  unresolved: Set<string>;
}

class UnionFind {
  parent = new Map<string, string>();
  logins = new Map<string, Set<string>>();

  add(key: string): void {
    if (this.parent.has(key)) return;
    this.parent.set(key, key);
    this.logins.set(key, new Set(key.startsWith("l:") ? [key.slice(2)] : []));
  }

  find(key: string): string {
    let root = key;
    while (this.parent.get(root) !== root) root = this.parent.get(root) as string;
    let k = key;
    while (k !== root) {
      const next = this.parent.get(k) as string;
      this.parent.set(k, root);
      k = next;
    }
    return root;
  }

  union(a: string, b: string, allow?: (x: Set<string>, y: Set<string>) => boolean): boolean {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return true;
    const la = this.logins.get(ra) as Set<string>;
    const lb = this.logins.get(rb) as Set<string>;
    if (allow && !allow(la, lb)) return false;
    const [big, small] = la.size >= lb.size ? [ra, rb] : [rb, ra];
    this.parent.set(small, big);
    const merged = new Set([...(this.logins.get(big) ?? []), ...(this.logins.get(small) ?? [])]);
    this.logins.set(big, merged);
    this.logins.delete(small);
    return true;
  }
}

interface Seen {
  name: string;
  email: string;
  count: number;
  samples: { sha: string; repo: string }[];
  /**
   * Every commit of this identity. A cached login for any of them applies, so a scoped run joins
   * the same way as a full one.
   */
  shas: Set<string>;
  used: boolean;
}

export class Identities {
  private uf = new UnionFind();
  private seen = new Map<string, Seen>();
  private loginSpelling = new Map<string, Map<string, number>>();
  private resolved = new Map<string, CreditTarget | null>();
  readonly report: Report = { conflicts: new Set(), unresolved: new Set() };
  private logins = new Set<string>();
  private personByLogin = new Map<string, Person[]>();
  private personByName = new Map<string, Person[]>();

  constructor(
    private persons: Person[],
    private filters: Filters,
    private commitLogins: Map<string, string | null>,
  ) {
    for (const p of persons) {
      for (const login of p.github) push(this.personByLogin, login.toLowerCase(), p);
      for (const name of [p.title, ...p.aliases, ...p.names, ...p.github]) {
        push(this.personByName, normalizeName(name), p);
      }
    }
  }

  private spell(login: string, weight = 1): void {
    const lc = login.toLowerCase();
    let m = this.loginSpelling.get(lc);
    if (!m) {
      m = new Map();
      this.loginSpelling.set(lc, m);
    }
    m.set(login, (m.get(login) ?? 0) + weight);
  }

  isBot(name: string, email: string): boolean {
    return isBot(this.filters, name, email);
  }

  add(name: string, email: string, sample?: { sha: string; repo: string }, used = true): boolean {
    if (this.isBot(name, email)) return false;
    const key = `i:${name}\u0000${email.toLowerCase()}`;
    let s = this.seen.get(key);
    if (!s) {
      s = { name, email, count: 0, samples: [], shas: new Set(), used };
      this.seen.set(key, s);
    }
    s.count++;
    s.used ||= used;
    if (sample) {
      s.shas.add(sample.sha);
      if (s.samples.length < 3 && !s.samples.some((x) => x.sha === sample.sha)) {
        s.samples.push(sample);
      }
    }
    this.joined = false;
    return true;
  }

  addTarget(target: CreditTarget): void {
    if ("github" in target) this.logins.add(target.github);
    else if ("name" in target) this.add(target.name, landedKey(target.name), undefined, false);
    this.joined = false;
  }

  lookupCandidates(): { sha: string; repo: string }[] {
    this.join();
    const byRoot = new Map<string, Seen[]>();
    for (const [key, s] of this.seen) push(byRoot, this.uf.find(key), s);
    const out: { sha: string; repo: string }[] = [];
    for (const [root, members] of byRoot) {
      if (!members.some((m) => m.used)) continue;
      if ((this.uf.logins.get(root)?.size ?? 0) > 0) continue;
      if (this.personFor(root, members)) continue;
      if (members.some((m) => [...m.shas].some((sha) => this.commitLogins.has(sha)))) continue;
      const first = members.flatMap((m) => m.samples)[0];
      if (first) out.push(first);
    }
    return out;
  }

  private joined = false;

  learn(found: Map<string, string | null>): void {
    for (const [sha, login] of found) this.commitLogins.set(sha, login);
    this.joined = false;
  }

  private join(): void {
    if (this.joined) return;
    this.uf = new UnionFind();
    this.resolved.clear();
    this.loginSpelling.clear();
    const uf = this.uf;
    for (const login of this.logins) {
      uf.add(`l:${login.toLowerCase()}`);
      this.spell(login, 0.5);
    }
    for (const key of this.seen.keys()) uf.add(key);
    for (const [key, s] of this.seen) {
      uf.add(`e:${s.email.toLowerCase()}`);
      uf.union(key, `e:${s.email.toLowerCase()}`);
      const login = noreplyLogin(s.email);
      if (login) {
        uf.add(`l:${login}`);
        uf.union(key, `l:${login}`);
        const spelled = s.email.match(/^(?:\d+\+)?([^@]+)@/)?.[1];
        if (spelled) this.spell(spelled, s.count);
      }
      for (const sha of s.shas) {
        const known = this.commitLogins.get(sha);
        if (known) {
          uf.add(`l:${known.toLowerCase()}`);
          uf.union(key, `l:${known.toLowerCase()}`);
          this.spell(known, s.count);
        }
      }
    }
    const allow = (a: Set<string>, b: Set<string>) =>
      a.size === 0 || b.size === 0 || [...a].some((x) => b.has(x)) || this.samePerson(a, b);
    for (const [key, s] of this.seen) {
      if (isSharedName(this.filters, s.name)) continue;
      const n = normalizeName(s.name);
      if (!n) continue;
      uf.add(`n:${n}`);
      uf.union(key, `n:${n}`, allow);
      if (loginPattern.test(n) && uf.parent.has(`l:${n}`)) uf.union(`n:${n}`, `l:${n}`, allow);
    }
    this.joined = true;
  }

  private samePerson(a: Set<string>, b: Set<string>): boolean {
    for (const x of a) {
      for (const p of this.personByLogin.get(x) ?? []) {
        if (p.github.some((g) => b.has(g.toLowerCase()))) return true;
      }
    }
    return false;
  }

  private personFor(root: string, members: Seen[]): Person | undefined {
    const logins = [...(this.uf.logins.get(root) ?? [])].sort();
    const byLogin = uniq(logins.flatMap((l) => this.personByLogin.get(l) ?? []));
    const byLoginName = uniq(logins.flatMap((l) => this.personByName.get(l) ?? []));
    const byName = uniq(
      members
        .filter((m) => !isSharedName(this.filters, m.name) && distinctiveName(m.name))
        .flatMap((m) => this.personByName.get(normalizeName(m.name)) ?? []),
    );
    for (const [list, how] of [
      [byLogin, "login"],
      [byLoginName, "login spelled as a name"],
      [byName, "name"],
    ] as const) {
      if (list.length === 0) continue;
      if (list.length > 1) {
        this.report.conflicts.add(
          `one contributor matches ${list.map((p) => p.id).join(" and ")} by ${how}, credited to ${list[0]?.id}`,
        );
      }
      const other = [byLogin, byLoginName, byName].flat().find((p) => p.id !== list[0]?.id);
      if (other && list === byLogin) {
        this.report.conflicts.add(
          `${list[0]?.id} (by GitHub login) is also named like ${other.id}, two pages may be one person`,
        );
      }
      return list[0];
    }
    return undefined;
  }

  private resolveRoot(root: string): CreditTarget | null {
    if (this.resolved.has(root)) return this.resolved.get(root) ?? null;
    const members = [...this.seen.entries()]
      .filter(([k]) => this.uf.find(k) === root)
      .map(([, s]) => s);
    let target: CreditTarget | null = null;
    const person = this.personFor(root, members);
    if (person) target = { person: person.id };
    else {
      const logins = [...(this.uf.logins.get(root) ?? [])].sort();
      if (logins.length) {
        if (logins.length > 1) {
          this.report.conflicts.add(`one contributor holds logins ${logins.join(", ")}`);
        }
        target = { github: this.spelling(logins[0] as string) };
      } else {
        const names = members
          .filter((m) => !isSharedName(this.filters, m.name))
          .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
        const best = names[0]?.name.replace(/\s*[([][^)\]]*[)\]]\s*$/, "").trim();
        if (best) target = { name: best };
        else this.report.unresolved.add("a contributor known only by a shared name");
      }
    }
    this.resolved.set(root, target);
    return target;
  }

  private spelling(login: string): string {
    const m = this.loginSpelling.get(login.toLowerCase());
    if (!m) return login;
    return (
      [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? login
    );
  }

  target(name: string, email: string): CreditTarget | null {
    if (this.isBot(name, email)) return null;
    this.join();
    const key = `i:${name}\u0000${email.toLowerCase()}`;
    if (!this.seen.has(key)) {
      throw new Error("credits: an identity was resolved before it was added");
    }
    return this.resolveRoot(this.uf.find(key));
  }

  targetOfLanded(target: CreditTarget): CreditTarget | null {
    if ("person" in target) return target;
    if ("name" in target) return this.target(target.name, landedKey(target.name));
    this.join();
    return this.resolveRoot(this.uf.find(`l:${target.github.toLowerCase()}`));
  }

  avatarLogins(): { person: string; login: string }[] {
    return this.persons
      .filter((p) => p.github.length > 0)
      .map((p) => ({ person: p.id, login: p.github[0] as string }));
  }
}

function push<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

function uniq<T>(items: T[]): T[] {
  return [...new Set(items)];
}
