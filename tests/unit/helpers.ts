import { cp, mkdir, mkdtemp, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

export const fixtureRoot = resolve("tests/fixtures/content");

/**
 * Temp files stay inside the project, never the system temp dir, which on the dev box is a small
 * tmpfs.
 */
export const testTmpRoot = resolve(process.env.NEOCLASSIC_TEST_TMP ?? ".cache/test-tmp");

const created: string[] = [];

export async function workDir(prefix = "neoclassic-work-"): Promise<string> {
  await mkdir(testTmpRoot, { recursive: true });
  const dir = await mkdtemp(join(testTmpRoot, prefix));
  created.push(dir);
  return dir;
}

export async function removeWorkDirs(): Promise<void> {
  const dirs = created.splice(0);
  await Promise.all(dirs.map((dir) => rm(dir, { recursive: true, force: true })));
}

export async function copyFixture(): Promise<string> {
  const dir = await workDir("neoclassic-");
  const root = join(dir, "content");
  await cp(fixtureRoot, root, { recursive: true });
  return root;
}

export const brokenRoot = resolve("tests/fixtures/broken");
