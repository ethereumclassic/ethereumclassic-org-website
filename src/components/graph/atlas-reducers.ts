import type GraphType from "graphology";
import type { EdgeDisplayData, NodeDisplayData } from "sigma/types";
import { type Colours, edgeLook, forcedLabels } from "./atlas-colours";
import type { NodeAttributes } from "./atlas-data";
import { clip } from "./draw";

export interface ReducerState {
  hidden: Set<string>;
  hideStubs: boolean;
  matches: Set<string> | null;
  selected: string | null;
}

export function makeReducers(
  g: GraphType<NodeAttributes>,
  getColours: () => Colours,
  state: { readonly current: ReducerState },
  hovered: { readonly current: string | null },
) {
  let focus: string | null = null;
  let near = new Set<string>();
  const refocus = () => {
    const next = hovered.current ?? state.current.selected;
    if (next === focus) return;
    focus = next;
    near = new Set(focus && g.hasNode(focus) ? g.neighbors(focus) : []);
  };

  const nodeReducer = (key: string, attrs: NodeAttributes): Partial<NodeDisplayData> => {
    const colours = getColours();
    const { hidden: off, hideStubs, matches: found } = state.current;
    if (off.has(attrs.kind) || (hideStubs && attrs.stub)) return { ...attrs, hidden: true };
    const out: Partial<NodeDisplayData> = {
      ...attrs,
      label: clip(attrs.label, 40),
      color: (attrs.stub ? colours.stub : colours.kind).get(attrs.kind),
      zIndex: 1,
    };
    const lit = (count: number) => ({
      ...out,
      color: colours.kind.get(attrs.kind),
      forceLabel: count <= forcedLabels,
      zIndex: 3,
    });
    const faded = {
      ...out,
      color: colours.faded.get(attrs.kind),
      label: null,
      forceLabel: false,
      zIndex: 0,
    };
    if (focus) {
      if (key === focus) {
        return {
          ...out,
          label: clip(attrs.label, 90),
          color: colours.ink,
          highlighted: true,
          forceLabel: true,
          zIndex: 4,
        };
      }
      if (near.has(key)) return lit(near.size);
      if (found?.has(key)) return lit(Number.POSITIVE_INFINITY);
      return faded;
    }
    if (found) return found.has(key) ? lit(found.size) : faded;
    return out;
  };

  const edgeReducer = (key: string): Partial<EdgeDisplayData> => {
    const colours = getColours();
    const { hidden: off, hideStubs, matches: found } = state.current;
    const [s, t] = g.extremities(key);
    const gone = (n: string) =>
      off.has(g.getNodeAttribute(n, "kind")) || (hideStubs && g.getNodeAttribute(n, "stub"));
    if (gone(s) || gone(t)) {
      return { hidden: true };
    }
    if (focus) {
      return s === focus || t === focus
        ? { color: colours.edgeLit, size: edgeLook.lit, zIndex: 1 }
        : { color: colours.edgeFaded, size: 0.5, zIndex: 0 };
    }
    if (found) return { color: colours.edgeFaded, size: 0.5 };
    return { color: colours.edge, size: edgeLook.size };
  };

  return { nodeReducer, edgeReducer, refocus };
}
