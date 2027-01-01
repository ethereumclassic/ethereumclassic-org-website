import type { AstroIntegration } from "astro";

export default function testDump(): AstroIntegration {
  return {
    name: "neoclassic-test-dump",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        if (process.env.NEOCLASSIC_TEST_DUMP !== "1") return;
        injectRoute({
          pattern: "/__test/entries.json",
          entrypoint: new URL("./test-dump-route.ts", import.meta.url),
          prerender: true,
        });
        injectRoute({
          pattern: "/__test/queries.json",
          entrypoint: new URL("./test-dump-queries.ts", import.meta.url),
          prerender: true,
        });
      },
    },
  };
}
