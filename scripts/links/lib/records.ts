import { mkdir, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  type ArchiveRecord,
  archiveFile,
  type LoadedRecord,
  recordYaml,
} from "../../../src/links/archive";

export type Records = Map<string, LoadedRecord>;

export async function putRecord(
  contentRoot: string,
  records: Records,
  record: ArchiveRecord,
  options: { dryRun?: boolean } = {},
): Promise<boolean> {
  const existing = records.get(record.url);
  if (existing?.origin === "manual") return false;
  const path = existing ? join(contentRoot, existing.file) : archiveFile(contentRoot, record.url);
  const file = path.slice(contentRoot.length + 1);
  records.set(record.url, { ...record, file });
  if (options.dryRun) return true;
  await mkdir(dirname(path), { recursive: true });
  // Written whole and renamed into place, so a build reading the folder never sees half a file.
  await writeFile(`${path}.tmp`, recordYaml(record as unknown as Record<string, unknown>));
  await rename(`${path}.tmp`, path);
  return true;
}

export function plain(record: LoadedRecord): ArchiveRecord {
  const { file: _file, ...rest } = record;
  return rest;
}
