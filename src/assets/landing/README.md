# Landing Page Assets

`lady-justice.glb` is the statue the landing page draws. It derives from [SR_STUDIO's Lady Justice with Scales and Sword](https://sketchfab.com/3d-models/lady-justice-with-scales-and-sword-3845e08853de4572960763b59f37890f), CC BY 4.0, credited on the legal page.

The sword, the scales and the plinth are rebuilt, and the ETC logo is a cut in the plinth's front. The figure is the sculpt's, cut down from 282 to 29 thousand triangles, so the credit has to stay.

`statue/` holds the pictures `pnpm landing:placeholder` renders from the page's own scene (see [scripts/landing/placeholder.ts](../../../scripts/landing/placeholder.ts)).

- `placeholder.svg` is the hero picture's first intro frame, 27 by 50 cells with one path per theme. The page inlines it and fills it from `--statue-dot`, and the scene's first frame draws the same cells over it.
- `hero-dark.webp` and `hero-light.webp` are the same picture finished, 756 by 1400. They fill the same box without JS, and with JS when WebGL or the model fails or under Save-Data.
- `stop<n>-wide-<theme>.webp` (1440 by 900) and `stop<n>-tall-<theme>.webp` (780 by 1688) are stops 1 to 5 as the page frames them, for the scroll story without JS.
