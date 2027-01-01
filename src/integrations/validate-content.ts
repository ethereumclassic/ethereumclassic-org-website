import type { AstroIntegration } from "astro";
import { contentRoot } from "../content-root";
import { formatIssue, primeIndex } from "../graph/index-scan";
import { validateContent } from "../graph/validate";

export class ContentValidationError extends Error {
  override name = "ContentValidationError";
}

export default function validateContentIntegration(): AstroIntegration {
  return {
    name: "neoclassic-validate-content",
    hooks: {
      "astro:config:setup": async ({ command, logger }) => {
        if (command === "preview") return;
        const result = await validateContent(contentRoot());
        for (const note of result.notes) logger.info(note);
        for (const warning of result.warnings) logger.warn(warning);
        if (result.errors.length) {
          const lines = result.errors.map(formatIssue);
          const heading = `${lines.length} content ${lines.length === 1 ? "error" : "errors"}`;
          if (command === "dev") {
            logger.error(`${heading}\n${lines.join("\n")}`);
            return;
          }
          throw new ContentValidationError(`${heading}\n${lines.join("\n")}`);
        }
        if (result.index) primeIndex(result.index);
      },
    },
  };
}
