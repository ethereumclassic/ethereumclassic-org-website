import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { onePass } from "../../src/integrations/one-pass-react";

const server = readFileSync("node_modules/@astrojs/react/dist/server.js", "utf8");

it("edits the installed @astrojs/react", () => {
  const code = onePass(server);
  expect(code).toContain("\treturn true;\n\tlet isReactComponent = false;");
  expect(code).toContain("html = ReactDOM.renderToString(vnode, renderOptions);");
});

it("stops the build when the package has changed", () => {
  expect(() => onePass(server.replace("let isReactComponent", "let isReact"))).toThrow(
    "@astrojs/react has changed",
  );
});
