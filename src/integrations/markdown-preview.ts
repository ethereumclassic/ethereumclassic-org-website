// Astro imports this with plain Node, which does not resolve the project's extensionless imports,
// so the server module loads through tsx.

import type { Server } from "node:http";
import { fileURLToPath } from "node:url";
import type { PreviewServerParams } from "astro";
import { tsImport } from "tsx/esm/api";

export default async function preview({ outDir, host, port, logger }: PreviewServerParams) {
  const { distServer } = (await tsImport("./dist-server.ts", import.meta.url)) as {
    distServer: (dir: string) => Promise<Server>;
  };
  const server = await distServer(fileURLToPath(outDir));
  const closed = new Promise<void>((resolve, reject) => {
    server.on("close", () => resolve());
    server.on("error", reject);
  });
  await new Promise<void>((resolve) => server.listen(port, host, resolve));
  const address = server.address();
  const bound = address && typeof address === "object" ? address.port : port;
  logger.info(`Serving dist/ at http://${host ?? "localhost"}:${bound}/ with Markdown negotiation`);
  return {
    host,
    port: bound,
    closed: () => closed,
    stop: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}
