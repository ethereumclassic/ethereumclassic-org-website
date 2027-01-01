import { cx, focusRing, headingLook, linkClaim } from "../ui/primitives";

export const factClass =
  "fact mt-2.5 text-ui/normal text-copy md:text-essay/normal text-balance md:max-w-[60ch] short-wide:mt-1.5 short-wide:text-small/normal";

/** The `claim` class stays because tests find the links by it. */
export const claimClass = cx("claim", linkClaim, focusRing);

export const bandHeadingClass = cx(
  "mb-7",
  headingLook.display,
  "max-sm:text-[clamp(2.5rem,12vw,3rem)]",
);
