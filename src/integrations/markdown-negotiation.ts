// Astro 7 has no astro:preview:setup hook and astro preview drops the project's Vite plugins, so
// preview gets the Markdown twins through a static adapter registered in preview only.

import type { IncomingMessage, ServerResponse } from "node:http";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { headersFor, negotiate } from "../surfaces/negotiate";

async function serveTwin(
  request: IncomingMessage,
  response: ServerResponse,
  twin: string,
): Promise<boolean> {
  const host = request.headers.host;
  if (!host) return false;
  let fetched: Response;
  try {
    fetched = await fetch(new URL(twin, `http://${host}`), {
      headers: { accept: "text/markdown", "user-agent": request.headers["user-agent"] ?? "" },
    });
  } catch {
    return false;
  }
  if (!fetched.ok) return false;
  const body = Buffer.from(await fetched.arrayBuffer());
  response.writeHead(200, {
    "Content-Length": String(body.length),
    ...headersFor({ kind: "twin", twin }, process.env.CONTEXT),
  });
  response.end(request.method === "HEAD" ? undefined : body);
  return true;
}

export default function markdownNegotiation(): AstroIntegration {
  let command: string | undefined;
  return {
    name: "neoclassic-markdown-negotiation",
    hooks: {
      "astro:config:setup": (options) => {
        command = options.command;
      },
      "astro:config:done": ({ setAdapter }) => {
        if (command !== "preview") return;
        setAdapter({
          name: "neoclassic-markdown-preview",
          // Astro resolves this with require.resolve, which takes a path, not a URL.
          previewEntrypoint: fileURLToPath(new URL("./markdown-preview.ts", import.meta.url)),
          entrypointResolution: "auto",
          adapterFeatures: { buildOutput: "static" },
          supportedAstroFeatures: { staticOutput: "stable" },
        });
      },
      "astro:server:setup": ({ server }) => {
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? "/", "http://localhost");
          const negotiation = negotiate({
            method: request.method ?? "GET",
            pathname: url.pathname,
            accept: request.headers.accept,
          });
          if (negotiation.kind === "page" && negotiation.vary) response.setHeader("Vary", "Accept");
          if (negotiation.kind !== "twin") return next();
          serveTwin(request, response, negotiation.twin).then(
            (served) => {
              if (served) return;
              response.setHeader("Vary", "Accept");
              next();
            },
            (error) => next(error),
          );
        });
      },
    },
  };
}
