import type { APIRoute } from "astro";
import { textResponse } from "../surfaces/respond";
import { robotsTxt } from "../surfaces/robots";

export const GET: APIRoute = ({ site }) =>
  textResponse(robotsTxt(String(site), process.env.CONTEXT));
