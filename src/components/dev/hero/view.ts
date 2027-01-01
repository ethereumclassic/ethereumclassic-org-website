import { type Free, roomFor, ruleFor, type SeatKind } from "../../landing/story/seat";
import type { Pose, Tweak } from "../../landing/story/tweaks";
import { entryLine, type HeroEntry, type Scene } from "./copy";
import type { Layout, Thing } from "./layout";
import {
  boxAt,
  type HeroCam,
  type Place,
  placeOf,
  pointsUnder,
  poseAt,
  SHARED,
  seatActs,
  seatMoves,
  shippedCam,
  shippedPose,
  spanUnder,
  tunedPose,
  tweakAt,
} from "./pose";
import type { SceneState } from "./saved";

type Box = HeroEntry["box"];

export type View = { layout: Layout; pose: Pose; place: Place; entry: HeroEntry };

export function sharedCam(points: Float32Array, stop: number, state: SceneState): HeroCam | null {
  if (!state.same) return null;
  return { ...(state.cam ?? shippedCam(points, stop, SHARED)), ...state.turn };
}

export function viewOf(
  points: Float32Array,
  stop: number,
  id: string,
  layout: Layout,
  shared: HeroCam | null,
  saved: Place | undefined,
): View | null {
  const shipped = shippedPose(points, stop, layout);
  const cam = shared ?? shipped.cam;
  const shippedSpan = spanUnder(points, shipped.cam);
  const span = shared ? spanUnder(points, cam) : shippedSpan;
  if (!span || !shippedSpan) return null;
  const { W, H } = layout;
  const place = saved ?? placeOf(shippedSpan, shipped.lens, W, H);
  const pose = !saved && !shared ? shipped : poseAt(span, cam, place, layout, stop);
  return {
    layout,
    pose,
    place,
    entry: {
      id,
      tweak: tweakAt(points, pose, layout, Boolean(saved)),
      box: boxAt(span, place, W, H),
      moved: Boolean(saved),
      seat: !saved && seatMoves(points, pose, layout),
    },
  };
}

export type Measure = {
  scene: number;
  title: string;
  screen: string;
  W: number;
  H: number;
  moved: boolean;
  same: boolean;
  pose: Pose;
  tweak: Tweak;
  line: string;
  place: Place;
  her: Box;
  fill: number;
  shown: number;
  seat: {
    kind: SeatKind;
    inForce: boolean;
    moves: boolean;
    movedShipped: boolean;
  };
  room: {
    box: Box;
    side: Free["side"];
    filled: number;
    holds: number;
  } | null;
  things: (Thing & {
    area: number;
    covered: number;
    points: number;
  })[];
};

const area = (b: Box) => Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]);
const cross = (a: Box, b: Box): Box => [
  Math.max(a[0], b[0]),
  Math.max(a[1], b[1]),
  Math.min(a[2], b[2]),
  Math.min(a[3], b[3]),
];
const CANVAS: Box = [0, 0, 1, 1];

export function measureOf(points: Float32Array, scene: Scene, view: View, same: boolean): Measure {
  const { layout, pose, place, entry } = view;
  const her = entry.box;
  const onCanvas = cross(her, CANVAS);
  const dots = pointsUnder(points, pose, layout.W, layout.H);
  const on: number[] = [];
  for (let i = 0; i < dots.length; i += 2) {
    const x = dots[i] as number;
    const y = dots[i + 1] as number;
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) on.push(x, y);
  }
  const share = (box: Box) => {
    let n = 0;
    for (let i = 0; i < on.length; i += 2) {
      const x = on[i] as number;
      const y = on[i + 1] as number;
      if (x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) n++;
    }
    return on.length ? n / (on.length / 2) : 0;
  };
  const room = layout.rooms[scene.stop];
  const beside = room ? roomFor(room, ruleFor(scene.stop)) : null;
  return {
    scene: scene.stop,
    title: scene.title,
    screen: entry.id,
    W: layout.W,
    H: layout.H,
    moved: entry.moved,
    same,
    pose,
    tweak: entry.tweak,
    line: entryLine(entry),
    place,
    her,
    fill: area(onCanvas),
    shown: area(her) ? area(onCanvas) / area(her) : 0,
    seat: {
      kind: ruleFor(scene.stop).kind,
      inForce: seatActs(points, pose, layout),
      moves: entry.seat,
      movedShipped: seatMoves(points, tunedPose(points, scene.stop, layout), layout),
    },
    room: beside && {
      box: beside.box,
      side: beside.side,
      filled: area(beside.box) ? area(cross(onCanvas, beside.box)) / area(beside.box) : 0,
      holds: area(onCanvas) ? area(cross(onCanvas, beside.box)) / area(onCanvas) : 0,
    },
    things: layout.things.map((thing) => {
      const under = area(cross(her, cross(thing.box, CANVAS)));
      const own = area(cross(thing.box, CANVAS));
      return { ...thing, area: under, covered: own ? under / own : 0, points: share(thing.box) };
    }),
  };
}
