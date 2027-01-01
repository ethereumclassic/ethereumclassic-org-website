import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/types";
import { STORE_NAME, serve } from "../../src/live/serve";

export default async (_request: Request, context: Context) =>
  serve(getStore(STORE_NAME), {
    write: context.deploy.context === "production",
    waitUntil: (promise) => context.waitUntil(promise),
  });

export const config = {
  path: "/live.json",
};
