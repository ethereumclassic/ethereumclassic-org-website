/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// Runs inside Astro's Vite config so astro/zod and content helpers resolve as in a build. Two
// workers at most, the dev box shares 8 GB.
export default getViteConfig({
  test: {
    include: ["tests/unit/**/*.test.ts"],
    setupFiles: ["tests/unit/setup.ts"],
    pool: "threads",
    maxWorkers: 2,
    testTimeout: 20_000,
    hookTimeout: 20_000,
    env: { NEOCLASSIC_REMOTE_IMAGES: "off" },
  },
});
