// @astrojs/react renders every island twice. One renderToString is safe with no Suspense and
// halves render time. experimentalDisableStreaming drops identifierPrefix, repeating useId ids.
const edits = [
  ["\tlet isReactComponent = false;\n", "\treturn true;\n\tlet isReactComponent = false;\n"],
  [
    "html = await renderToReadableStreamAsync(vnode, renderOptions);",
    "html = ReactDOM.renderToString(vnode, renderOptions);",
  ],
] as const;

export function onePass(code: string): string {
  return edits.reduce((out, [from, to]) => {
    if (out.split(from).length !== 2) {
      throw new Error(
        `one-pass-react: @astrojs/react has changed, expected one match for ${from.trim()}`,
      );
    }
    return out.replace(from, () => to);
  }, code);
}

export function onePassReact() {
  return {
    name: "one-pass-react",
    apply: "build" as const,
    enforce: "pre" as const,
    transform(code: string, id: string) {
      if (!/@astrojs\/react\/dist\/server\.js$/.test(id.split("?")[0] ?? "")) return;
      return { code: onePass(code), map: null };
    },
  };
}
