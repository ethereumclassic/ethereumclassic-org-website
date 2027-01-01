export const whiteGround: ReadonlySet<string> = new Set([
  "blog/2016-08-16-nature-inspired-dynamics/LevyFlight.png",
  "blog/2016-12-01-ipfs/0be00dd8a3.png",
  "blog/2017-03-30-accounts-and-states/be7de5aa92.png",
  "blog/2017-12-20-dexaran/0S4o61tqy6dzM-ntU.png",
  "blog/2018-01-31-difficulty/15E7COYLIHDF04peIBUgxiA.png",
  "wiki/essays/why-genesis/dao.png",
  "wiki/essays/why-genesis/pakua.png",
]);

export function onWhite(file: string): boolean {
  const at = file.replaceAll("\\", "/").lastIndexOf("/content/");
  return at >= 0 && whiteGround.has(file.slice(at + "/content/".length));
}
