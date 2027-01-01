// Files that bots and the credits job write beside a page. A commit touching only these did not
// edit the page.

export const sidecarFiles: readonly string[] = ["credits.yaml", "data.yaml", "avatar.webp"];

export const isSidecar = (name: string): boolean => sidecarFiles.includes(name);
