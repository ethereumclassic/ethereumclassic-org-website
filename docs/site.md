# Site

A static Astro build with React components and no server rendering. Components ship no JavaScript unless they are islands.

## Addresses

Entities live at the root, so an id can collide with a route. A new top-level route or a new file in `public/` has to be added to [reserved-ids.ts](../src/schemas/reserved-ids.ts) by hand.

Redirects come from two places. [public/_redirects](../public/_redirects) holds the old site's addresses, written once by the import. The build adds the site's own moves from [moves.ts](../src/legacy/moves.ts), which includes every `redirectFrom`.

Servers never see a `#fragment`, so old addresses that were only anchors are redirected by a script in the page.

## Incremental Builds

Astro skips a page whose cache key, code and content all match the last build, and it does not notice what a page reads from the graph. The key in [cache-key.ts](../src/layouts/cache-key.ts) covers that. If a component shows new data, add it there or the page goes stale.

The first build of each UTC day renders everything. It also publishes posts whose date has come, so a dated post waits until something triggers a build.

## Languages

The languages and which of them are on are in [locales.ts](../src/i18n/locales.ts). One that is off keeps its files and sends its addresses to English with a 302. After a change there, update that language's rules in [public/_redirects](../public/_redirects). The build fails when a redirect leads nowhere.

A page with no translated body shows the English text with a notice and a canonical to the English page. The files in [i18n/](../i18n) hold a hash of the English behind each translation, which is how the translation jobs know what is out of date.

## Search

Pagefind indexes the built pages, one index per language. News links and resources have no page, so they are added as records that point at their source. Without JavaScript the `search` function runs the same index and returns the results in the built page.

Retired pages are left out of the index. The hub that names the query comes first, then the pages that have it as a title, an alias or a keyword ([content.md](content.md#search-keywords)). The rest follow by Pagefind's score, weighed by type in `rankHits` ([search-model.ts](../src/components/search/search-model.ts)). `pnpm search:check` runs a list of searches against the last build and says which open on the wrong page. `pnpm search:check the dao` prints the results for one.

## The Statue

The page paints an SVG of the statue's first frame, and the three.js scene draws the same cells in the same box before it moves, so nothing jumps when it loads. After a change to the cameras or the box, run `pnpm landing:placeholder` to render the SVG and the stills again. The model's source and license are in [src/assets/landing/README.md](../src/assets/landing/README.md).
