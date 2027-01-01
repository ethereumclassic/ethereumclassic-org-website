export const repoUrl = "https://github.com/ethereumclassic/ethereumclassic-org-website";
export const repoBranch = "main";

const escapePath = (path: string): string =>
  path
    .replace(/^\.?\//, "")
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");

export function editUrl(path: string): string {
  return `${repoUrl}/edit/${repoBranch}/${escapePath(path)}`;
}

export function fileUrl(path: string): string {
  return `${repoUrl}/blob/${repoBranch}/${escapePath(path)}`;
}

/** A commit only exists on the repository it was pushed to, so use the clone's remote. */
function repoOf(remote: string): string {
  const repo = remote.match(/github\.com[/:]([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/)?.[1];
  return repo ? `https://github.com/${repo}` : repoUrl;
}

export function commitUrl(hash: string, remote = ""): string {
  return `${repoOf(remote)}/commit/${hash}`;
}

export function commitsUrl(remote = ""): string {
  return `${repoOf(remote)}/commits`;
}

export function reportUrl(page: { title: string; url: string; source?: string }): string {
  const lines = [`Page: ${page.url}`];
  if (page.source) lines.push(`Source: ${fileUrl(page.source)}`);
  lines.push("", "What is wrong or missing:", "");
  const query = new URLSearchParams({ title: page.title, body: lines.join("\n") });
  return `${repoUrl}/issues/new?${query.toString()}`;
}

export type SubmitKind = "link" | "post" | "video" | "app";

export function submitUrl(form: {
  title: string;
  fields: readonly string[];
  rules: { label: string; url: string };
}): string {
  const lines = form.fields.flatMap((field) => [`${field}:`, ""]);
  lines.push(`${form.rules.label}: ${form.rules.url}`);
  const query = new URLSearchParams({ title: form.title, body: lines.join("\n") });
  return `${repoUrl}/issues/new?${query.toString()}`;
}
