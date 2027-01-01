import { expect, test } from "vitest";
import { ogTags } from "../../src/components/dev/og";

test("the lab reads a page's Open Graph tags, each image with its own size", () => {
  const html = `<meta name="description" content="no"><meta property="og:title" content="A &amp; B > C">
    <meta property="og:image" content="https://ethereumclassic.org/_image?href=a&#38;w=1200">
    <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
    <meta property="og:image" content="https://ethereumclassic.org/og/site-square.png">
    <meta property="og:image:width" content="1200"><meta property="og:image:height" content="1200">`;
  expect(ogTags(html)).toEqual({
    title: "A & B > C",
    description: "",
    images: [
      { src: "/_image?href=a&w=1200", width: "1200", height: "630" },
      { src: "/og/site-square.png", width: "1200", height: "1200" },
    ],
  });
  expect(ogTags("<title>None</title>")).toBeUndefined();
});
