import type { ContentScan } from "../../../src/graph/index-scan";
import type { CallLink } from "./parse";

export interface Speaker {
  displayName?: string;
  aliases?: string[];
  github?: string;
}

const norm = (name: string) => name.trim().toLowerCase().replace(/\s+/g, " ");

const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];

const record = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

export interface SpeakerMatch {
  ids: string[];
  unmatched: string[];
}

export class SpeakerMap {
  readonly #byName = new Map<string, Set<string>>();
  readonly #byGithub = new Map<string, string>();
  readonly #handles = new Map<string, string>();
  readonly #speakers: Record<string, Speaker>;

  constructor(scan: ContentScan, speakers: Record<string, Speaker>) {
    this.#speakers = speakers;
    for (const { entry, folder } of scan.entities) {
      if (entry.type !== "person" && entry.type !== "org") continue;
      const data = folder.index.data;
      const identities = record(data.identities);
      const names = [
        ...Object.values(entry.titles),
        ...Object.values(entry.aliases).flat(),
        ...strings(identities.names),
      ];
      for (const name of names) this.#add(name, entry.id);
      for (const login of strings(identities.github)) this.#byGithub.set(norm(login), entry.id);
    }
    for (const [handle, speaker] of Object.entries(speakers)) {
      for (const name of [handle, speaker.displayName ?? "", ...(speaker.aliases ?? [])]) {
        if (name.trim()) this.#handles.set(norm(name), handle);
      }
    }
  }

  #add(name: string, id: string): void {
    const key = norm(name);
    if (!key) return;
    const set = this.#byName.get(key) ?? new Set<string>();
    set.add(id);
    this.#byName.set(key, set);
  }

  resolve(name: string): string | undefined {
    const found = new Set(this.#byName.get(norm(name)) ?? []);
    const handle = this.#handles.get(norm(name));
    const speaker = handle ? this.#speakers[handle] : undefined;
    if (speaker) {
      for (const other of [speaker.displayName ?? "", ...(speaker.aliases ?? [])]) {
        for (const id of this.#byName.get(norm(other)) ?? []) found.add(id);
      }
      const byLogin = speaker.github ? this.#byGithub.get(norm(speaker.github)) : undefined;
      if (byLogin) return byLogin;
    }
    return found.size === 1 ? [...found][0] : undefined;
  }

  match(names: readonly string[]): SpeakerMatch {
    const ids: string[] = [];
    const unmatched: string[] = [];
    for (const name of names) {
      const id = this.resolve(name);
      if (!id) unmatched.push(name);
      else if (!ids.includes(id)) ids.push(id);
    }
    return { ids, unmatched };
  }
}

const sharedHosts = new Set([
  "github.com",
  "gitlab.com",
  "x.com",
  "twitter.com",
  "youtube.com",
  "youtu.be",
  "medium.com",
  "reddit.com",
  "t.me",
  "discord.gg",
  "discord.com",
  "google.com",
  "docs.google.com",
  "linktr.ee",
  "play.google.com",
  "apps.apple.com",
  "chrome.google.com",
  "ethereumclassic.org",
  "cc.ethereumclassic.org",
]);

interface Address {
  host: string;
  path: string;
}

function address(url: string): Address | undefined {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return undefined;
    return {
      host: u.hostname.toLowerCase().replace(/^www\./, ""),
      path: decodeURIComponent(u.pathname).replace(/\/+$/, "").toLowerCase(),
    };
  } catch {
    return undefined;
  }
}

export function githubRepo(url: string): string | undefined {
  const a = address(url);
  if (a?.host !== "github.com") return undefined;
  const [owner, repo] = a.path.split("/").filter(Boolean);
  return owner && repo ? `${owner}/${repo.replace(/\.git$/, "")}` : undefined;
}

export interface MappedLinks {
  entities: string[];
  posts: string[];
}

export class LinkMap {
  readonly #repos = new Map<string, Set<string>>();
  readonly #homes: { host: string; path: string; id: string }[] = [];
  readonly #entities: Set<string>;
  readonly #posts: Map<string, string>;

  constructor(scan: ContentScan) {
    this.#entities = new Set(scan.index.entries.keys());
    this.#posts = new Map(
      scan.records
        .filter((r) => r.entry.kind === "post" && r.entry.status !== "scheduled")
        .map((r) => [r.entry.id.toLowerCase(), r.entry.id]),
    );
    const homes = new Map<string, Set<string>>();
    for (const { entry, folder } of scan.entities) {
      if (entry.type !== "project" && entry.type !== "org") continue;
      const data = folder.index.data;
      const links = Array.isArray(data.links) ? data.links.map(record) : [];
      const repos = links.map((l) => (typeof l.url === "string" ? githubRepo(l.url) : undefined));
      const open = record(record(data.trust).openSource);
      if (typeof open.repo === "string") repos.push(githubRepo(open.repo));
      for (const repo of repos) {
        if (!repo) continue;
        const set = this.#repos.get(repo) ?? new Set<string>();
        set.add(entry.id);
        this.#repos.set(repo, set);
      }
      for (const link of links) {
        if (link.kind !== "homepage" || typeof link.url !== "string") continue;
        const a = address(link.url);
        if (!a || sharedHosts.has(a.host)) continue;
        const key = `${a.host}${a.path}`;
        const set = homes.get(key) ?? new Set<string>();
        set.add(entry.id);
        homes.set(key, set);
      }
    }
    for (const [key, ids] of homes) {
      if (ids.size !== 1) continue;
      const slash = key.indexOf("/");
      const host = slash < 0 ? key : key.slice(0, slash);
      const path = slash < 0 ? "" : key.slice(slash);
      this.#homes.push({ host, path, id: [...ids][0] as string });
    }
    this.#homes.sort((a, b) => b.path.length - a.path.length);
  }

  resolve(url: string): { entity?: string; post?: string } {
    const a = address(url);
    if (!a) return {};
    if (a.host === "ethereumclassic.org") {
      const slug = a.path.match(/^(?:\/[a-z]{2}(?:-[a-z]+)?)?\/blog\/([^/]+)$/)?.[1];
      const post = slug ? this.#posts.get(slug) : undefined;
      if (post) return { post };
    }
    const ecip = a.path.match(/(?:^|\/)ecip-(\d{3,4})(?:\.md)?$/)?.[1];
    if (
      ecip &&
      (a.host === "ecips.ethereumclassic.org" || githubRepo(url) === "ethereumclassic/ecips")
    ) {
      const id = `ecip-${ecip}`;
      if (this.#entities.has(id)) return { entity: id };
    }
    const repo = githubRepo(url);
    if (repo) {
      const ids = this.#repos.get(repo);
      return ids?.size === 1 ? { entity: [...ids][0] } : {};
    }
    for (const home of this.#homes) {
      if (a.host !== home.host) continue;
      if (home.path === "" || a.path === home.path || a.path.startsWith(`${home.path}/`)) {
        return { entity: home.id };
      }
    }
    return {};
  }

  map(links: readonly CallLink[]): MappedLinks {
    const entities: string[] = [];
    const posts: string[] = [];
    for (const link of links) {
      const { entity, post } = this.resolve(link.url);
      if (entity && !entities.includes(entity)) entities.push(entity);
      if (post && !posts.includes(post)) posts.push(post);
    }
    return { entities, posts };
  }
}
