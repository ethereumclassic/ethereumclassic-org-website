// The second network. Some sites block the network the audit runs on, so a
// link that looks dead from here is asked again from a server
// elsewhere before anything calls it down. The server only runs curl, read only.
// A site that answers there with 2xx or 3xx is not down.

import { execFile } from "node:child_process";

export interface RemoteCheck {
  network: string;
  url: string;
  at: string;
  /** The final HTTP status after redirects, 0 when nothing answered. */
  status: number;
  finalUrl?: string;
  error?: string;
  /** The server could not be asked, so this says nothing about the site. */
  failed?: boolean;
}

export type RemoteProbe = (url: string) => Promise<RemoteCheck>;

/**
 * Whether the site answered there. curl reports the last status it got, so
 * a redirect to a host that then fails TLS still shows 301, with an error.
 */
export const remoteAnswers = (r: RemoteCheck | undefined) =>
  r !== undefined && !r.error && r.status >= 200 && r.status < 400;

/** What curl's `-w "%{http_code} %{url_effective}"` and stderr say. */
export function parseCurl(
  stdout: string,
  stderr: string,
): Pick<RemoteCheck, "status" | "finalUrl" | "error"> {
  const [code, ...rest] = stdout.trim().split(/\s+/);
  const status = /^\d{3}$/.test(code ?? "") ? Number(code) : 0;
  const finalUrl = rest.join(" ") || undefined;
  // curl's own line is `curl: (60) …`, the advice lines after it say nothing.
  const lines = stderr.split("\n").map((l) => l.trim());
  const error = (lines.find((l) => l.startsWith("curl: ")) ?? lines.find(Boolean))?.replace(
    /^curl: /,
    "",
  );
  return { status, ...(finalUrl ? { finalUrl } : {}), ...(error ? { error } : {}) };
}

/** A shell-safe single-quoted argument. */
const quote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export interface SshOptions {
  host: string;
  /** The private key file, ssh's default keys when left out. */
  identity?: string;
  /** The name the history and the review use for this network. */
  network: string;
  timeoutS?: number;
}

/** Runs curl on the server over ssh, one URL at a time per call. */
export function sshCurl(options: SshOptions): RemoteProbe {
  const timeout = options.timeoutS ?? 20;
  return (url) =>
    new Promise((resolve) => {
      const at = new Date().toISOString();
      const remote = `curl -sS -o /dev/null -m ${timeout} -w ${quote("%{http_code} %{url_effective}")} -L ${quote(url)}`;
      execFile(
        "ssh",
        [
          // No system config. Under `nix shell` its systemd include looks
          // badly owned and ssh refuses to start.
          "-F",
          "/dev/null",
          ...(options.identity ? ["-i", options.identity] : []),
          "-o",
          "BatchMode=yes",
          "-o",
          "ConnectTimeout=15",
          options.host,
          remote,
        ],
        { timeout: (timeout + 25) * 1000 },
        (error, stdout, stderr) => {
          const parsed = parseCurl(String(stdout), String(stderr));
          // ssh itself failing (exit 255) or a hung session says nothing about the site.
          const e = error as { code?: number; killed?: boolean } | null;
          const sshFailed = e?.code === 255 || e?.killed === true;
          resolve({
            network: options.network,
            url,
            at,
            ...parsed,
            ...(sshFailed
              ? { status: 0, failed: true, error: `ssh failed, ${String(stderr).trim()}` }
              : {}),
          });
        },
      );
    });
}

/** The name the audit and the history give the second network. */
export const remoteNetwork = "a second network";

/**
 * The server from the environment, undefined when none is set.
 * NEOCLASSIC_PROBE_HOST is its ssh address (user@host), NEOCLASSIC_PROBE_KEY
 * the private key file, or ssh's own default keys when unset.
 */
export function remoteFromEnv(env: NodeJS.ProcessEnv = process.env): SshOptions | undefined {
  const host = env.NEOCLASSIC_PROBE_HOST;
  if (!host) return undefined;
  const identity = env.NEOCLASSIC_PROBE_KEY;
  return { host, network: remoteNetwork, ...(identity ? { identity } : {}) };
}
