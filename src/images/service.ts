// Sharp can turn an animated GIF into a larger WebP, so GIFs stay GIFs unless a format is asked
// for, and the source ships when the output is no smaller.

import type { ImageTransform, LocalImageService } from "astro";
import sharpService from "astro/assets/services/sharp";

const sourceFormat = (src: ImageTransform["src"]): string | undefined =>
  typeof src === "string" ? src.split(/[?#]/)[0]?.split(".").pop()?.toLowerCase() : src.format;

const service: LocalImageService = {
  ...sharpService,
  validateOptions(options, config, logger) {
    const asked =
      !options.format && sourceFormat(options.src) === "gif"
        ? { ...options, format: "gif" as const }
        : options;
    return sharpService.validateOptions?.(asked, config, logger) ?? asked;
  },
  async transform(inputBuffer, transform, config, logger) {
    const out = await sharpService.transform(inputBuffer, transform, config, logger);
    if (out.format === "gif" && out.data.length >= inputBuffer.length) {
      return { data: inputBuffer, format: "gif" };
    }
    return out;
  },
};

export default service;
