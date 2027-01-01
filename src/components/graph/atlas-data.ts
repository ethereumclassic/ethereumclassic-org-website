import type GraphType from "graphology";
import type { AtlasJson } from "../../surfaces/atlas";
import { dotSize } from "./atlas-colours";

export interface NodeAttributes {
  label: string;
  kind: string;
  url: string;
  x: number;
  y: number;
  size: number;
  stub: boolean;
}

export type Phase =
  | { at: "fetch"; got: number; total: number }
  | { at: "draw" }
  | { at: "ready" }
  | { at: "error" };

type Libraries = [typeof import("graphology"), typeof import("sigma")];

let libraries: Promise<Libraries> | null = null;

/** Sigma needs WebGL globals the server render lacks, so never import it at the top. */
export const loadLibraries = (): Promise<Libraries> => {
  libraries ??= Promise.all([import("graphology"), import("sigma")]);
  libraries.catch(() => {
    libraries = null;
  });
  return libraries;
};

export async function fetchAtlas(
  src: string,
  signal: AbortSignal,
  progress: (got: number, total: number) => void,
): Promise<AtlasJson> {
  const r = await fetch(src, { signal });
  if (!r.ok) throw new Error(String(r.status));
  // A compressed response's content-length is the compressed size, which the bytes read overrun.
  const total = r.headers.get("content-encoding")
    ? 0
    : Number(r.headers.get("content-length")) || 0;
  if (!r.body) return (await r.json()) as AtlasJson;
  const reader = r.body.getReader();
  const chunks: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    progress(got, total);
  }
  return JSON.parse(await new Blob(chunks as BlobPart[]).text()) as AtlasJson;
}

export function buildGraph(
  Graph: typeof import("graphology").default,
  data: AtlasJson,
  fit: number,
): GraphType<NodeAttributes> {
  const g: GraphType<NodeAttributes> = new Graph<NodeAttributes>({ type: "undirected" });
  const degree = new Array<number>(data.nodes.length).fill(0);
  for (const [a, b] of data.edges) {
    degree[a]++;
    degree[b]++;
  }
  data.nodes.forEach((n, i) => {
    g.addNode(n.key, {
      label: n.title,
      kind: n.kind,
      url: n.url,
      // The build lays out with y down and sigma draws y up.
      x: n.x,
      y: -n.y,
      size: fit * Math.min(dotSize.max, dotSize.base + dotSize.scale * Math.sqrt(degree[i])),
      stub: n.stub === true,
    });
  });
  for (const [a, b] of data.edges) {
    const s = data.nodes[a].key;
    const t = data.nodes[b].key;
    if (!g.hasEdge(s, t)) g.addEdge(s, t);
  }
  return g;
}
