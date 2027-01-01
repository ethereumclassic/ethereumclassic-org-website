import { markdownToHtml } from "satteri";
import { expect, test } from "vitest";
import { flags } from "../../src/markdown/flags";
import { headingAnchors } from "../../src/markdown/heading-anchors";

const render = (markdown: string) =>
  markdownToHtml(markdown, { hastPlugins: [headingAnchors, flags] }).html;
const whole = (flag: string) => `<span class="whitespace-nowrap">${flag}</span>`;

test("each flag in inline code stays whole, wherever it stands", () => {
  expect(render("Run `--gcmode archive` now")).toContain(
    `<code>${whole("--gcmode")} archive</code>`,
  );
  expect(render("`geth --classic removedb`")).toContain(
    `<code>geth ${whole("--classic")} removedb</code>`,
  );
  const heading = render("## The `--classic` Flag");
  expect(heading).toContain(`<code>${whole("--classic")}</code>`);
  expect(heading).toContain('id="the---classic-flag"');
});

test("long flags, plain code and code blocks are left alone", () => {
  for (const markdown of [
    "`--override.ecbp1100-deactivate`",
    "`core-geth`",
    "`a - b`",
    "```sh\ngeth --classic\n```",
  ])
    expect(render(markdown)).not.toContain("whitespace-nowrap");
});
