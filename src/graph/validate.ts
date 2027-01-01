import { projectPath } from "../content-root";
import { mergeLocale } from "../loaders/locale-merge";
import { findWikilinks } from "../loaders/wikilink-syntax";
import { didYouMean } from "../loaders/wikilinks";
import { directiveNodes, findDirectives } from "../markdown/directive-inputs";
import { postObject } from "../schemas/blog";
import { isEntityType, type NodeKind } from "../schemas/entity-types";
import { plainImage } from "../schemas/fields";
import { registryEntry } from "../schemas/index";
import { buildGraph, type ContentGraph } from "./index";
import {
  type ContentIndex,
  type EntitySource,
  type RecordSource,
  resolveId,
  type ScanIssue,
  scanContent,
} from "./index-scan";
import {
  allowsTarget,
  fieldRelationsFor,
  nestedRelationsFor,
  type Relation,
  relationByName,
} from "./relations";
import { listed, parseQuery, select } from "./select";

export interface ValidationResult {
  errors: ScanIssue[];
  warnings: string[];
  notes: string[];
  index?: ContentIndex;
  graph?: ContentGraph;
}

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const withArticle = (word: string) => `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}`;

function listOf(types: readonly string[]): string {
  if (types.length <= 1) return types.join("");
  return `${types.slice(0, -1).join(", ")} or ${types.at(-1)}`;
}

function checkTargets(
  errors: ScanIssue[],
  index: ContentIndex,
  file: string,
  field: string,
  value: unknown,
  options: { self?: string; relation?: Relation; allowed?: readonly NodeKind[] },
): void {
  if (value === undefined || value === null) return;
  if (!Array.isArray(value)) {
    errors.push({ file, field, message: "must be a list of ids" });
    return;
  }
  const allowed = options.allowed ?? options.relation?.to;
  value.forEach((id, i) => {
    const at = `${field}[${i}]`;
    if (typeof id !== "string") {
      errors.push({ file, field: at, message: "must be an id" });
      return;
    }
    const target = resolveId(index, id)?.entry;
    if (!target) {
      errors.push({ file, field: at, message: `"${id}" is not an id.${didYouMean(id, index)}` });
      return;
    }
    if (id === options.self) {
      errors.push({ file, field: at, message: `"${id}" points at itself` });
      return;
    }
    const ok = options.relation
      ? allowsTarget(options.relation, target.type)
      : !allowed || allowed.includes(target.type);
    if (!ok) {
      errors.push({
        file,
        field: at,
        message: `"${id}" is ${withArticle(target.type)}, ${field.replace(/\[\d+\]$/, "")} takes ${listOf(
          (allowed ?? []) as string[],
        )}`,
      });
    }
  });
}

function checkRelations(
  errors: ScanIssue[],
  index: ContentIndex,
  kind: NodeKind,
  file: string,
  data: Record<string, unknown>,
  self?: string,
): void {
  const block = data.relations;
  if (block !== undefined && isEntityType(kind)) {
    if (!isPlainObject(block)) {
      errors.push({ file, field: "relations", message: "must be a mapping of relation names" });
    } else {
      const allowed = nestedRelationsFor(kind);
      for (const [name, ids] of Object.entries(block)) {
        const relation = allowed.find((r) => r.name === name);
        if (!relation) {
          const known = relationByName.get(name);
          errors.push({
            file,
            field: `relations.${name}`,
            message: !known
              ? `"${name}" is not a relation, see src/graph/relations.ts`
              : (known.from as readonly string[]).includes(kind)
                ? `${name} is the ${known.field} field, not part of relations`
                : `${withArticle(kind)} cannot set ${name}`,
          });
          continue;
        }
        checkTargets(errors, index, file, `relations.${name}`, ids, { self, relation });
      }
    }
  }
  for (const relation of fieldRelationsFor(kind)) {
    checkTargets(errors, index, file, relation.field, data[relation.field], { self, relation });
  }
}

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1]?.toLowerCase() === b[j - 1]?.toLowerCase() ? 0 : 1;
      next[j] = Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, (row[j - 1] ?? 0) + cost);
    }
    row = next;
  }
  return row[b.length] ?? 0;
}

function checkKeys(
  errors: ScanIssue[],
  file: string,
  data: Record<string, unknown>,
  fields: readonly string[],
  what: string,
): void {
  for (const key of Object.keys(data)) {
    if (fields.includes(key)) continue;
    const near = fields.filter((f) => distance(key, f) <= 2).sort();
    errors.push({
      file,
      field: key,
      message: `is not a field of ${what}.${near.length ? ` Did you mean ${near.join(" or ")}?` : ""}`,
    });
  }
}

const postFields = Object.keys(postObject(plainImage).shape);

interface Body {
  file: string;
  body: string;
  offset: number;
}

const lineCount = (text: string) => text.split("\n").length - 1;

const bodyOf = (file: { path: string; body: string; frontmatter: string }): Body => ({
  file: projectPath(file.path),
  body: file.body,
  offset: lineCount(file.frontmatter),
});

function checkBodies(errors: ScanIssue[], index: ContentIndex, bodies: readonly Body[]): void {
  for (const { file, body, offset } of bodies) {
    for (const link of findWikilinks(body)) {
      if (resolveId(index, link.id)) continue;
      errors.push({
        file: `${file}:${link.line + offset}`,
        field: "body",
        message: `[[${link.id}]] links to an unknown id.${didYouMean(link.id, index)}`,
      });
    }
  }
}

function checkCredits(
  errors: ScanIssue[],
  index: ContentIndex,
  credits: { file: string; data: unknown } | undefined,
): void {
  if (!credits || !Array.isArray(credits.data)) return;
  credits.data.forEach((entry, i) => {
    if (!isPlainObject(entry) || typeof entry.person !== "string") return;
    const field = `[${i}].person`;
    const target = index.entries.get(entry.person);
    if (!target) {
      const hint = didYouMean(entry.person, index);
      errors.push({ file: credits.file, field, message: `"${entry.person}" is not an id.${hint}` });
    } else if (target.type !== "person") {
      const message = `"${entry.person}" is ${withArticle(target.type)}, a credit names a person`;
      errors.push({ file: credits.file, field, message });
    }
  });
}

function checkEntity(errors: ScanIssue[], index: ContentIndex, source: EntitySource): void {
  const { entry, folder } = source;
  const fm = folder.index.data;
  const file = entry.file;
  const data = { ...fm, ...(folder.sidecar?.data ?? {}) };
  const reg = registryEntry(entry.type);

  checkKeys(errors, file, fm, reg.fields, withArticle(entry.type));
  if (folder.sidecar) {
    checkKeys(
      errors,
      projectPath(folder.sidecar.path),
      folder.sidecar.data,
      reg.fields,
      withArticle(entry.type),
    );
  }
  for (const translation of folder.translations.values()) {
    try {
      mergeLocale(
        data,
        translation.data,
        reg.translatable,
        projectPath(translation.path),
        reg.localeFields,
      );
    } catch (error) {
      const text = error instanceof Error ? error.message : String(error);
      const at = text.indexOf(": ");
      errors.push({ file: text.slice(0, at), message: text.slice(at + 2) });
    }
  }

  const managed = reg.allowsManaged && typeof fm.managed === "string" && fm.managed.length > 0;
  if (!managed) {
    for (const key of reg.botOwned) {
      if (key in fm) {
        errors.push({ file, field: key, message: "is written by a bot, it belongs in data.yaml" });
      }
    }
  }

  checkRelations(errors, index, entry.type, file, data, entry.id);
  checkCredits(
    errors,
    index,
    folder.credits && { file: projectPath(folder.credits.path), data: folder.credits.data },
  );

  if (entry.type === "disambiguation") {
    checkTargets(errors, index, file, "targets", data.targets, { self: entry.id });
  }
  if (entry.type === "hub") {
    const featured = data.featured;
    const isRecord = (v: unknown) => typeof v === "string" && v.includes("/");
    checkTargets(
      errors,
      index,
      file,
      "featured",
      Array.isArray(featured) ? featured.filter((v) => !isRecord(v)) : featured,
      { self: entry.id },
    );
    if (Array.isArray(featured)) {
      featured.forEach((key, i) => {
        if (isRecord(key) && !index.records.has(key as string)) {
          errors.push({ file, field: `featured[${i}]`, message: `"${key}" is not a record.` });
        }
      });
    }
    if (Array.isArray(data.sections)) {
      data.sections.forEach((section, i) => {
        if (!isPlainObject(section) || !isPlainObject(section.query)) return;
        const { query, error } = parseQuery(section.query);
        const field = `sections[${i}].query`;
        if (error) errors.push({ file, field, message: error });
        else if (query?.id && !index.entries.has(query.id)) {
          errors.push({
            file,
            field: `${field}.id`,
            message: `"${query.id}" is not an id.${didYouMean(query.id, index)}`,
          });
        }
      });
    }
  }
  if (entry.type === "project" && isPlainObject(data.rpc) && Array.isArray(data.rpc.endpoints)) {
    data.rpc.endpoints.forEach((endpoint, i) => {
      if (!isPlainObject(endpoint) || endpoint.network === undefined) return;
      checkTargets(errors, index, file, `rpc.endpoints[${i}].network`, [endpoint.network], {
        allowed: ["network"],
      });
    });
  }

  const seen = new Set<string>();
  const aliases = Array.isArray(data.aliases) ? data.aliases : [];
  for (const alias of aliases) {
    if (typeof alias !== "string") continue;
    const name = alias.trim().toLowerCase();
    if (seen.has(name))
      errors.push({ file, field: "aliases", message: `"${alias}" appears twice` });
    seen.add(name);
  }

  checkBodies(errors, index, [folder.index, ...folder.translations.values()].map(bodyOf));
}

function checkRecord(errors: ScanIssue[], index: ContentIndex, source: RecordSource): void {
  const { entry, data, bodies } = source;
  if (entry.kind === "post") checkKeys(errors, entry.file, data, postFields, "a post");
  checkRelations(errors, index, entry.kind, entry.file, data);
  checkCredits(errors, index, source.credits);
  checkBodies(errors, index, bodies);
}

function checkSeries(errors: ScanIssue[], index: ContentIndex): void {
  for (const series of index.series.values()) {
    if (series.page && !index.entries.has(series.page)) {
      errors.push({
        file: series.file,
        field: "page",
        message: `"${series.page}" is not an entity id`,
      });
    }
  }
  const taken = new Map<string, string>();
  for (const record of index.records.values()) {
    if (record.kind !== "post" || !record.series) continue;
    if (!index.series.has(record.series)) {
      errors.push({
        file: record.file,
        field: "series",
        message: `no series "${record.series}", add content/data/series/${record.series}.yaml`,
      });
      continue;
    }
    const slot = `${record.series}#${record.part}`;
    const holder = taken.get(slot);
    if (holder) {
      errors.push({
        file: record.file,
        field: "part",
        message: `part ${record.part} of "${record.series}" is already ${holder}`,
      });
    } else taken.set(slot, record.file);
  }
}

function checkNames(
  errors: ScanIssue[],
  index: ContentIndex,
  disambiguationTargets: ReadonlyMap<string, readonly string[]>,
): void {
  const isDisambiguation = (id: string) => index.entries.get(id)?.type === "disambiguation";
  for (const [name, ids] of index.names) {
    const claimants = ids.filter((id) => !isDisambiguation(id));
    if (claimants.length < 2) continue;
    const pages = ids.filter(isDisambiguation);
    const first = index.entries.get(claimants[0] as string);
    const file = first?.file ?? "content/wiki";
    if (!pages.length) {
      errors.push({
        file,
        field: "aliases",
        message: `"${name}" is claimed by ${claimants.join(", ")}. Rename one, or add a disambiguation page with that title or alias`,
      });
      continue;
    }
    for (const page of pages) {
      const targets = disambiguationTargets.get(page) ?? [];
      const missing = claimants.filter((id) => !targets.includes(id));
      if (missing.length) {
        errors.push({
          file: index.entries.get(page)?.file ?? file,
          field: "targets",
          message: `the name "${name}" is also claimed by ${missing.join(", ")}, list it here`,
        });
      }
    }
  }
}

function summary(label: string, ids: readonly string[]): string {
  const shown = ids.slice(0, 20).join(", ");
  const more = ids.length > 20 ? ` and ${ids.length - 20} more` : "";
  return `${ids.length} ${label}: ${shown}${more}`;
}

export async function validateContent(root?: string): Promise<ValidationResult> {
  const scan = await scanContent(root);
  const errors: ScanIssue[] = [...scan.issues];
  const { index } = scan;

  const disambiguationTargets = new Map(
    scan.entities
      .filter((s) => s.entry.type === "disambiguation")
      .map((s) => {
        const targets = s.folder.index.data.targets;
        return [s.entry.id, Array.isArray(targets) ? targets.map(String) : []];
      }),
  );

  for (const source of scan.entities) checkEntity(errors, index, source);
  for (const source of scan.records) checkRecord(errors, index, source);
  checkNames(errors, index, disambiguationTargets);
  checkSeries(errors, index);

  for (const source of scan.feedSources) {
    checkTargets(errors, index, source.file, "about", source.data.about, {});
  }

  const graph = buildGraph(index);
  const warnings: string[] = [];
  const notes: string[] = [];
  const stubs = [...index.entries.values()].filter((e) => e.status === "stub").length;
  if (stubs) notes.push(`${stubs} ${stubs === 1 ? "stub" : "stubs"}, listed at /explore/stubs/`);

  const listedByHubs = new Set<string>();
  for (const source of scan.entities) {
    if (source.entry.type !== "hub") continue;
    for (const directive of findDirectives(source.folder.index.body)) {
      if (directive.name !== "timeline" && directive.name !== "fork-timeline") continue;
      for (const node of directiveNodes(directive, graph, "en").nodes) listedByHubs.add(node.key);
    }
    const sections = source.folder.index.data.sections;
    if (Array.isArray(sections)) {
      for (const section of sections) {
        const { query } = parseQuery(isPlainObject(section) ? section.query : undefined);
        if (query) for (const node of select(graph, query, "en")) listedByHubs.add(node.key);
      }
    }
  }
  const orphans = graph
    .orphans()
    .filter((node) => node.kind !== "person" || !listed(node))
    .map((n) => n.id)
    .filter((id) => !listedByHubs.has(id));
  if (orphans.length) {
    warnings.push(
      summary(
        orphans.length === 1 ? "orphan, nothing links to it" : "orphans, nothing links to them",
        orphans,
      ),
    );
  }

  return {
    errors,
    warnings,
    notes,
    ...(scan.issues.length ? {} : { index, graph }),
  };
}
