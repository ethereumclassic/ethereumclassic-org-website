import { lstatSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { satteri } from "@astrojs/markdown-satteri";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { defaultLocale, enabledLocales } from "./src/i18n/locales";
import { devFontCache } from "./src/integrations/dev-font-cache";
import devLive from "./src/integrations/dev-live";
import devSection from "./src/integrations/dev-section";
import legacyUrls from "./src/integrations/legacy-urls";
import linkCheck from "./src/integrations/link-check";
import markdownNegotiation from "./src/integrations/markdown-negotiation";
import netlifyHeaders from "./src/integrations/netlify-headers";
import { onePassReact } from "./src/integrations/one-pass-react";
import pagefindIndex from "./src/integrations/pagefind";
import remoteImages from "./src/integrations/remote-images";
import searchServer from "./src/integrations/search-server";
import testDump from "./src/integrations/test-dump";
import validateContent from "./src/integrations/validate-content";
import { buildFormat } from "./src/legacy/routes";
import { codeTheme } from "./src/markdown/code-theme";
import { directives } from "./src/markdown/directives";
import { figures } from "./src/markdown/figures";
import { flags } from "./src/markdown/flags";
import { headingAnchors } from "./src/markdown/heading-anchors";
import { headingOutline } from "./src/markdown/heading-outline";
import { bodyFace, fontsourceVariants, textOf } from "./src/styles/fonts";
import { type ScriptFace, scriptFaces } from "./src/styles/script-fonts";
import { sitemapOptions } from "./src/surfaces/sitemap";

const landingText = (locale: string) =>
  textOf(
    [`src/i18n/landing-${locale}.ts`, `src/i18n/ui-${locale}.ts`],
    ["content/wiki/forks", "content/wiki/events"],
    locale,
  );

const renderWorkers = Number(process.env.NEOCLASSIC_RENDER_WORKERS ?? 1);

const scriptFamilies = scriptFaces.map((face: ScriptFace) => ({
  provider: fontProviders.local(),
  name: face.name,
  cssVariable: face.cssVariable,
  fallbacks: [],
  options: {
    variants: fontsourceVariants(face.stylesheet, {
      from: face.from,
      subsets: face.subsets,
      chars: face.sliced ? face.locales.map(landingText).join("\n") : undefined,
    }),
  },
}));

// A symlinked node_modules (worktree) lives outside this root, which Vite refuses to serve, and
// two dev servers would share one dependency cache. So allow the linked folder and cache in
// .cache/.
const linkedModules = lstatSync("node_modules", { throwIfNoEntry: false })?.isSymbolicLink()
  ? realpathSync("node_modules")
  : undefined;

const dev = process.argv.includes("dev");

export default defineConfig({
  site: "https://ethereumclassic.org",
  output: "static",
  ...(dev ? { logger: { entrypoint: "./src/integrations/dev-log.ts" } } : {}),
  devToolbar: { enabled: false },
  build: { format: buildFormat },
  trailingSlash: "ignore",
  // Build tests run against fixture content with their own cache, so they never touch the real
  // content cache in node_modules/.astro.
  ...(process.env.NEOCLASSIC_CACHE_DIR ? { cacheDir: process.env.NEOCLASSIC_CACHE_DIR } : {}),
  i18n: {
    defaultLocale,
    locales: enabledLocales.map((locale) => locale.code),
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    shikiConfig: { theme: codeTheme },
    processor: satteri({
      features: { directive: true, headingAttributes: true },
      mdastPlugins: [directives, headingOutline],
      hastPlugins: [headingAnchors, flags, figures({ placeholders: !dev })],
    }),
  },
  // AVIF effort 2 encodes about ten times faster than the default 4 for files about 15 percent
  // larger, which keeps the build inside its time.
  image: {
    service: { entrypoint: "./src/images/service.ts", config: { avif: { effort: 2 } } },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      fallbacks: ["Georgia", "serif"],
      options: { variants: fontsourceVariants("@fontsource-variable/newsreader/wght.css") },
    },
    {
      provider: fontProviders.local(),
      name: "Red Hat Text",
      cssVariable: bodyFace.cssVariable,
      fallbacks: ["system-ui", "sans-serif"],
      options: { variants: fontsourceVariants(bodyFace.stylesheet) },
    },
    {
      provider: fontProviders.local(),
      name: "Poppins",
      cssVariable: "--font-poppins",
      fallbacks: ["sans-serif"],
      options: { variants: fontsourceVariants("@fontsource/poppins/300.css") },
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      fallbacks: ["ui-monospace", "monospace"],
      options: { variants: fontsourceVariants("@fontsource-variable/jetbrains-mono/index.css") },
    },
    ...scriptFamilies,
  ],
  experimental: {
    // Item pages key on everything they draw (src/layouts/cache-key.ts), and scripts/build.ts
    // forces a full build once a day.
    incrementalBuild: true,
    ...(renderWorkers > 1 ? { parallelPrerender: { workers: renderWorkers } } : {}),
  },
  integrations: [
    validateContent(),
    // Must come before legacyUrls, whose dist/ check expects the sitemap files.
    sitemap(sitemapOptions()),
    legacyUrls(),
    react(),
    netlifyHeaders(),
    remoteImages(),
    markdownNegotiation(),
    searchServer(),
    devLive(),
    devSection(),
    testDump(),
    linkCheck(),
    // Must come after the link check, which lists the pages it indexes.
    pagefindIndex(),
  ],
  vite: {
    plugins: [onePassReact(), tailwindcss(), devFontCache()],
    build: { chunkSizeWarningLimit: 700 },
    ...(linkedModules ? { cacheDir: ".cache/vite" } : {}),
    server: {
      ...(linkedModules ? { fs: { allow: [".", linkedModules] } } : {}),
      watch: {
        ignored: [
          "**/.claude/worktrees/**",
          "**/.cache/**",
          "**/.lookbook/**",
          `${resolve("dist")}/**`,
        ],
      },
      warmup: {
        ssrFiles: ["./src/pages/[...locale]/index.astro", "./src/pages/[...locale]/[id].astro"],
      },
    },
  },
});
