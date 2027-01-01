import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/types";
import { recordsPath } from "../../src/links/not-found.ts";
import { NOT_FOUND_STORE, recordNotFound } from "../../src/traffic/not-found.ts";

export default async (request: Request, context: Context) => {
  const response = await context.next();
  if (response.status !== 404 || request.method !== "GET") return response;
  const path = new URL(request.url).pathname;
  if (!recordsPath(path)) return response;
  context.waitUntil(recordNotFound(getStore(NOT_FOUND_STORE), path).catch(() => undefined));
  return response;
};

export const config = {
  path: "/*",
  excludedPath: [
    "/_astro/*",
    "/pagefind/*",
    "/*.css",
    "/*.js",
    "/*.json",
    "/*.png",
    "/*.webp",
    "/*.svg",
    "/*.ico",
    "/*.xml",
    "/*.txt",
  ],
};
