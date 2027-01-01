# Content

Every page is an entity with an id, and posts, videos, news links and resources are records that point at entities. Backlinks, hub listings and timelines are computed from that.

## Ids and Links

An id is unique across every type and never reused. The address comes from the id alone, so a page can change type or folder and keep its URL. A renamed page keeps its id and gains an alias.

One scan of `content/` ([index-scan.ts](../src/graph/index-scan.ts)) runs before any loader, because Astro runs the loaders in parallel and none of them can see another type's ids. Each entry's digest includes the titles it links to and the query results it draws, so renaming a page renders the pages that mention it again.

Relations are a closed list ([relations.ts](../src/graph/relations.ts)). Each is stored on one side, and the build works out the other.

## One File Per Record

No file holds a list that two people would both add to, so two pull requests that add two things never conflict. Members name their parent, and the parent never lists its members. The exception is a hub's `featured` list, which is an editorial ranking.

People write `index.md`, and bots write the sidecars beside it (`credits.yaml`, `data.yaml`). A folder marked `managed:` is written whole by its feed, so fix it at the source.

## Projects

Every listing is a `project`, and its `categories` say what it is. A wallet with swaps is `[wallet, exchange]`.

Two fields look alike. `lifecycle` says whether the thing itself is active or retired. `status` says how finished our page about it is (`stub`, `draft` or `stable`). Queries leave out retired projects unless they ask for them.

## Search Keywords

`keywords` on a page or a post lists the searches it is the right first answer to, such as `the dao` on the Genesis essay. A search equal to one lifts the page to the top, wherever its text ranks. Case, punctuation and a leading "the" don't count. Keep them few, whole queries and not topics, with no more than three pages to a keyword. They are English in every language and are not translated.

## News in Other Languages

A news link with a `language` (a locale code) is an article in that language, and only that locale's news, feeds, search and entity pages list it. Leave the field out for an English article, which every locale lists. A year page builds in every locale when any language has links from that year.

## FAQ Pages

A FAQ is one page per audience, and each top-level heading is a question. The `{#id}` on the heading shares the global id namespace, so `[[how-many-confirmations]]` works and `/how-many-confirmations/` redirects to the heading. Translations keep the id.

## Schemas

The registry in [src/schemas/index.ts](../src/schemas/index.ts) generates the collections, the `pnpm new` templates and the JSON Schema files. Schemas are strict, so a misspelled key fails the build.

Shape is checked as each file loads. Relation targets, duplicate ids and reserved ids are checked afterwards over the whole graph.

Schemas have no versions. A new required field or a rename changes every affected file in the same pull request.

## Queries

Lists on hubs and pages, and the `::list` and `::timeline` directives, are queries over the graph, so none of them keeps data of its own.

A section with its own look is a component that reads only its props, an adapter that builds them from the graph, and a config with the display choices. The [circuit](../src/components/landing/circuit) is the one to copy.

## Names of People

People are shown under the name they go by now. If someone works under a handle, their legal name appears nowhere, in aliases, redirects, old posts and other people's pages included. The import printed no old byline with a dropped name. Before you merge a handle and a legal name into one page, check that the person has linked the two in public.
