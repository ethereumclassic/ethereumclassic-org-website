import { type ChildProcessWithoutNullStreams, execFile, spawn } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export async function git(dir: string, args: string[]): Promise<string> {
  const { stdout } = await run("git", ["-C", dir, "-c", "core.quotePath=false", ...args], {
    maxBuffer: 256 * 1024 * 1024,
  });
  return stdout;
}

export interface CommitMeta {
  sha: string;
  parents: string[];
  name: string;
  email: string;
  date: string;
  committed: string;
  subject: string;
  body: string;
}

const metaFormat = ["%H", "%P", "%an", "%ae", "%aI", "%cI", "%s", "%b"].join("%x1f");

function parseMeta(record: string): CommitMeta {
  const fields = record.split("\x1f");
  const [sha = "", parents = "", name = "", email = "", date = "", committed = "", subject = ""] =
    fields;
  const body = fields.slice(7).join("\x1f");
  return {
    sha,
    parents: parents.split(" ").filter(Boolean),
    name,
    email,
    date: new Date(date).toISOString(),
    committed: new Date(committed).toISOString(),
    subject,
    body: body.trim(),
  };
}

export async function logMeta(dir: string, args: string[]): Promise<CommitMeta[]> {
  const text = await git(dir, ["log", `--format=%x1e${metaFormat}`, ...args]);
  return text
    .split("\x1e")
    .slice(1)
    .map((r) => parseMeta(r.replace(/\n$/, "")));
}

export class BlobReader {
  private proc: ChildProcessWithoutNullStreams;
  private buffer = Buffer.alloc(0);
  private queue: { resolve: (text: string | undefined) => void }[] = [];

  constructor(dir: string) {
    this.proc = spawn("git", ["-C", dir, "cat-file", "--batch"]);
    this.proc.stdout.on("data", (chunk: Buffer) => {
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.drain();
    });
  }

  private drain(): void {
    while (this.queue.length) {
      const nl = this.buffer.indexOf(10);
      if (nl < 0) return;
      const header = this.buffer.subarray(0, nl).toString();
      if (header.endsWith(" missing")) {
        this.buffer = this.buffer.subarray(nl + 1);
        this.queue.shift()?.resolve(undefined);
        continue;
      }
      const size = Number(header.split(" ")[2]);
      if (this.buffer.length < nl + 1 + size + 1) return;
      const body = this.buffer.subarray(nl + 1, nl + 1 + size).toString("utf8");
      this.buffer = this.buffer.subarray(nl + 1 + size + 1);
      this.queue.shift()?.resolve(body);
    }
  }

  read(blob: string): Promise<string | undefined> {
    return new Promise((resolve) => {
      this.queue.push({ resolve });
      this.proc.stdin.write(`${blob}\n`);
    });
  }

  close(): void {
    this.proc.stdin.end();
  }
}
