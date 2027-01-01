// Load only on demand from StoryScene, so three.js never delays the hero text.

import {
  AmbientLight,
  Color,
  DirectionalLight,
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  MeshStandardMaterial,
  NearestFilter,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { Box } from "./avoid";
import {
  CAMS,
  type Cam,
  eyeFloor,
  FOV,
  lowestPitch,
  placeCamera,
  restingPitch,
  SWAY_PITCH,
} from "./cams";
import { buildFrames, rotY, samplePoints, solveAll } from "./frame";
import { logoMaterial, readLogo } from "./logo";
import { LOOKS, type Look, lampPosition, type Theme } from "./look";
import { type Band, partsMaterial, readParts } from "./parts";
import {
  COARSEST,
  FINEST,
  type Frame,
  GRID_COLS,
  GRID_ROWS,
  HERO_CAM,
  type Lens,
  lensFor,
  PICTURE_LENS,
  stageSize,
} from "./picture";
import { TWEAKS } from "./poses";
import { bandRest, type Room, roomFor, ruleFor, SEAT, seat } from "./seat";
import { fragmentShader, vertexShader } from "./shader";
import { readSolid, solidMaterial } from "./solid";
import { BASE_STOP, subjectOf } from "./subjects";
import { createTurn, turnRange } from "./turn";
import { applyTweak, type Pose, poseFor, type Tweak, tweakFor } from "./tweaks";

export interface Engine {
  setProgress(p: number): void;
  setRunning(on: boolean): void;
  setTheme(theme: Theme): void;
  reframe(): void;
  rest(stop: number): number | null;
  bounds(): [number, number, number, number] | null;
  turnBy(dx: number, dy: number): void;
  turnHome(): void;
  setHighlight(bands: Band[]): void;
  dispose(): void;
  tune(): TuneHandle;
}

export interface TuneHandle {
  stop(): number;
  go(stop: number): void;
  pose(): Pose;
  computed(stop: number): Pose;
  base(stop: number): Pose;
  hold(pose: Pose | null): void;
  view(): {
    position: [number, number, number];
    up: [number, number, number];
    W: number;
    H: number;
    dpr: number;
    bufferW: number;
    bufferH: number;
  };
}

export interface EngineOptions {
  model: string;
  reduced: boolean;
  theme: Theme;
  avoid: () => Box[][];
  rooms?: () => Room[];
  /** Rooms are read again after this, since it moves the texts. */
  place?: (rest: (stop: number) => number | null) => void;
  frame: () => Frame | null;
  picture?: () => Frame | null;
  frameElement?: Element | null;
  progress?: number;
  intro?: number;
  highlight?: string;
  tweaks?: readonly Tweak[];
}

const ENTRANCE = 1.4;
const SETTLE = 3;
const NEAR = 0.02;
const FAR = 30;

export function setLens(cam: PerspectiveCamera, l: Lens) {
  cam.projectionMatrix.makePerspective(
    NEAR * (l.cx - l.sx),
    NEAR * (l.cx + l.sx),
    NEAR * (l.cy + l.sy),
    NEAR * (l.cy - l.sy),
    NEAR,
    FAR,
  );
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

const seatCam = new PerspectiveCamera(FOV, 1, NEAR, FAR);
const seen = new Vector3();

function project(points: Float32Array, p: Pose, W: number, H: number): Float64Array {
  placeCamera(seatCam, p.cam);
  if (p.cam.roll) {
    seatCam.rotateZ(p.cam.roll);
    seatCam.updateMatrixWorld();
  }
  const pts = rotY(points, p.cam.spin);
  const { cx, cy, sy } = p.lens;
  const sx = (sy * W) / H;
  const out = new Float64Array((pts.length / 3) * 2);
  for (let i = 0, k = 0; i < pts.length; i += 3, k += 2) {
    seen
      .set(pts[i] as number, pts[i + 1] as number, pts[i + 2] as number)
      .applyMatrix4(seatCam.matrixWorldInverse);
    const front = seen.z <= -NEAR;
    out[k] = front ? (seen.x / -seen.z - (cx - sx)) / (2 * sx) : Number.NaN;
    out[k + 1] = front ? (cy + sy - seen.y / -seen.z) / (2 * sy) : Number.NaN;
  }
  return out;
}

function boundsOf(xy: Float64Array, pick: Int32Array | null, onScreen: boolean): Box | null {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const n = pick ? pick.length : xy.length / 2;
  for (let j = 0; j < n; j++) {
    const k = pick ? ((pick[j] as number) / 3) * 2 : j * 2;
    const fx = xy[k] as number;
    const fy = xy[k + 1] as number;
    if (Number.isNaN(fx) || (onScreen && (fy < 0 || fy > 1))) continue;
    if (fx < x0) x0 = fx;
    if (fx > x1) x1 = fx;
    if (fy < y0) y0 = fy;
    if (fy > y1) y1 = fy;
  }
  return x1 > x0 ? [x0, y0, x1, y1] : null;
}

export function poseBounds(
  points: Float32Array,
  p: Pose,
  W: number,
  H: number,
  onScreen: boolean,
): Box | null {
  return boundsOf(project(points, p, W, H), null, onScreen);
}

const subjects = new WeakMap<Float32Array, Map<number, Int32Array | null>>();
function subjectFor(points: Float32Array, stop: number): Int32Array | null {
  let own = subjects.get(points);
  if (!own) {
    own = new Map();
    subjects.set(points, own);
  }
  if (!own.has(stop)) own.set(stop, subjectOf(points, stop));
  return own.get(stop) ?? null;
}

export function seatPose(
  points: Float32Array,
  p: Pose,
  room: Room | undefined,
  W: number,
  H: number,
): Pose {
  if (!room) return p;
  const rule = ruleFor(p.stop);
  const xy = project(points, p, W, H);
  const her = boundsOf(xy, null, false);
  const pick = rule.kind === "part" ? subjectFor(points, p.stop) : null;
  const subject = pick && boundsOf(xy, pick, false);
  let at = her && seat(rule, her, subject, room);
  const b = at?.of === "subject" ? subject : her;
  if (!b || !at || !her) return p;
  const bx = (b[0] + b[2]) / 2;
  const by = (b[1] + b[3]) / 2;
  const free = roomFor(room, rule);
  const text = room.text;
  const beside = text && free && (free.side === "left" || free.side === "right") ? free.side : null;
  const lines: Box[] =
    text && beside ? [[text[0], text[1] - SEAT.margin, text[2], text[3] + SEAT.margin]] : [];
  const keepOff = beside ? [...lines, ...(room.clear ?? [])] : [];
  const part = at.of === "subject" ? b : null;
  type Seated = { k: number; x: number; y: number };
  const near = (a: Seated): [number, number] => {
    let left = Infinity;
    let right = Infinity;
    for (const o of keepOff) {
      const onLeft = (o[0] + o[2]) / 2 < a.x;
      for (let k = 0; k < xy.length; k += 2) {
        const fy = a.y + ((xy[k + 1] as number) - by) * a.k;
        if (Number.isNaN(fy) || fy < o[1] || fy > o[3]) continue;
        const fx = a.x + ((xy[k] as number) - bx) * a.k;
        if (onLeft) left = Math.min(left, fx - o[2]);
        else right = Math.min(right, o[0] - fx);
      }
    }
    if (part) {
      const half = ((part[2] - part[0]) / 2) * a.k;
      if (beside === "right") right = Math.min(right, 1 - SEAT.edge - (a.x + half) + SEAT.gap);
      if (beside === "left") left = Math.min(left, a.x - half - SEAT.edge + SEAT.gap);
    }
    return [left, right];
  };
  const fits = (a: Seated) => {
    const [left, right] = near(a);
    return left + right >= 2 * SEAT.gap;
  };
  const first = at;
  const sized = (k: number) => seat(rule, her, subject, room, k) ?? first;
  const largest = (from: number, to: number) => {
    let lo = from;
    let hi = to;
    if (fits(sized(hi))) lo = hi;
    for (let i = 0; i < 16 && hi - lo > 1e-4 * lo; i++) {
      const mid = (lo + hi) / 2;
      if (fits(sized(mid))) lo = mid;
      else hi = mid;
    }
    return sized(lo);
  };
  if (!fits(at)) {
    if (fits(sized(at.k / 4))) at = largest(at.k / 4, at.k);
  } else if (at.most > at.k) {
    at = largest(at.k, at.most);
  }
  let to = at.x;
  const [left, right] = near(at);
  const off = (side: "left" | "right") =>
    side === "left" ? Math.max(0, SEAT.gap - left) : -Math.max(0, SEAT.gap - right);
  if (beside)
    to += off(beside === "right" ? "right" : "left") + off(beside === "right" ? "left" : "right");
  if (beside === "right" && left < SEAT.gap && right < SEAT.gap) to = at.x + (SEAT.gap - left);
  if (beside === "left" && left < SEAT.gap && right < SEAT.gap) to = at.x - (SEAT.gap - right);
  const sy = p.lens.sy / at.k;
  const sx = (sy * W) / H;
  const x = 0.5 + (bx - 0.5) * at.k;
  const y = 0.5 + (by - 0.5) * at.k;
  return {
    ...p,
    lens: { cx: p.lens.cx - (to - x) * 2 * sx, cy: p.lens.cy + (at.y - y) * 2 * sy, sy },
  };
}

export function restFor(
  points: Float32Array,
  p: Pose,
  room: Room | undefined,
  W: number,
  H: number,
): number | null {
  const rule = ruleFor(p.stop);
  if (rule.rest !== "base" || !room?.band) return null;
  const base = boundsOf(project(points, p, W, H), subjectFor(points, BASE_STOP), false);
  return base && bandRest(rule, room, base[1]);
}

export function seatHeld(
  points: Float32Array,
  p: Pose,
  room: Room | undefined,
  W: number,
  H: number,
  held: number,
): Pose {
  if (held >= 1) return p;
  const to = seatPose(points, p, room, W, H);
  if (held <= 0 || to === p) return to;
  const mix = (a: number, b: number) => a + (b - a) * held;
  return {
    ...p,
    lens: {
      cx: mix(to.lens.cx, p.lens.cx),
      cy: mix(to.lens.cy, p.lens.cy),
      sy: Math.exp(mix(Math.log(to.lens.sy), Math.log(p.lens.sy))),
    },
  };
}

export async function createEngine(
  canvas: HTMLCanvasElement,
  opts: EngineOptions,
): Promise<Engine> {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  const cam = new PerspectiveCamera(FOV, 1, NEAR, FAR);
  const pictureCam = new PerspectiveCamera(FOV, 1, NEAR, FAR);
  placeCamera(pictureCam, HERO_CAM);
  setLens(pictureCam, PICTURE_LENS);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(opts.model);
  const scene = new Scene();
  const root = gltf.scene;
  const mat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 });
  let logo: ReturnType<typeof readLogo> = null;
  let regions: ReturnType<typeof readParts> = null;
  let whole: ReturnType<typeof readSolid> = null;
  root.traverse((o) => {
    const m = o as Mesh;
    if (!m.isMesh) return;
    m.material = mat;
    logo ??= readLogo(m.userData);
    if (m.geometry.getAttribute("_highlight")) regions ??= readParts(m.userData);
    whole ??= readSolid(m.userData);
    if (!m.geometry.getAttribute("normal")) m.geometry.computeVertexNormals();
  });
  const mark = logo as ReturnType<typeof readLogo>;
  const marked = mark ? logoMaterial(mat) : null;
  marked?.show(mark);
  const named = regions as ReturnType<typeof readParts>;
  const parted = opts.highlight && named ? partsMaterial(mat, named) : null;
  const drawnWhole = whole as ReturnType<typeof readSolid>;
  const solid = drawnWhole ? solidMaterial(mat, drawnWhole) : null;
  root.scale.x = -1;
  scene.add(root);
  const key = new DirectionalLight(0xffffff, 0);
  scene.add(new AmbientLight(0xffffff, 0), key);

  const points = samplePoints(root);
  const floor = eyeFloor(points);
  const frames = buildFrames(points, CAMS);
  let solved: Cam[] = CAMS.landscape;
  let shaped: Cam[] = CAMS.landscape;

  const target = new WebGLRenderTarget(4, 4, {
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    depthBuffer: true,
  });
  const cells = new WebGLRenderTarget(GRID_COLS, GRID_ROWS, {
    minFilter: NearestFilter,
    magFilter: NearestFilter,
    depthBuffer: true,
  });
  const uniforms = {
    tScene: { value: target.texture },
    uRes: { value: new Vector2(1, 1) },
    uDpr: { value: 1 },
    uSize: { value: FINEST },
    uBoxed: { value: 0 },
    uBox: { value: new Vector4(0, 0, 1, 1) },
    uGrid: { value: new Vector2(GRID_COLS, GRID_ROWS) },
    cInk: { value: new Color() },
    cBg: { value: new Color() },
    uExposure: { value: 1 },
    uGamma: { value: 0.5 },
    uBlack: { value: 0 },
    uWhite: { value: 1 },
    uInvert: { value: 0 },
    uClean: { value: 0 },
    uLogo: { value: mark ? 1 : 0 },
    uLogoFloor: { value: mark?.carve?.floor ?? 0 },
    uTint: { value: parted ? 1 : 0 },
    uBase: { value: 0 },
    cInk2: { value: new Color() },
  };
  const quadScene = new Scene();
  const quadCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quadScene.add(
    new Mesh(
      new PlaneGeometry(2, 2),
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        depthTest: false,
        depthWrite: false,
      }),
    ),
  );

  let look: Look = LOOKS[opts.theme];
  let lamp: [number, number, number] = [0, 0, 1];
  const applyLook = (theme: Theme) => {
    look = LOOKS[theme];
    key.intensity = look.key.i;
    lamp = lampPosition(look.key);
    key.position.set(...lamp);
    mat.roughness = look.roughness;
    mat.metalness = look.metalness;
    uniforms.uExposure.value = look.exposure;
    uniforms.uGamma.value = look.gamma;
    uniforms.uBlack.value = look.black;
    uniforms.uWhite.value = Math.max(look.black + 0.01, look.white);
    uniforms.uInvert.value = look.invert;
    solid?.look(look.invert > 0.5, look);
    uniforms.uClean.value = look.clean;
    // Both colours go in unconverted, so the canvas matches the page's background and the
    // placeholder's dots with no seam.
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--statue-dot").trim() || "#95e5c2";
    const bg = css.getPropertyValue("--statue-bg").trim() || "#0d1210";
    uniforms.cInk.value.setStyle(ink, LinearSRGBColorSpace);
    uniforms.cBg.value.setStyle(bg, LinearSRGBColorSpace);
    if (parted && opts.highlight) {
      // A token may be in any colour space, so a canvas turns it into sRGB bytes.
      const dab = document.createElement("canvas").getContext("2d");
      if (dab) {
        dab.canvas.width = 1;
        dab.canvas.height = 1;
        dab.fillStyle = css.getPropertyValue(opts.highlight).trim() || ink;
        dab.fillRect(0, 0, 1, 1);
        const [r, g, b] = dab.getImageData(0, 0, 1, 1).data;
        uniforms.cInk2.value.setRGB(
          (r as number) / 255,
          (g as number) / 255,
          (b as number) / 255,
          LinearSRGBColorSpace,
        );
      }
    }
    renderer.setClearColor(uniforms.cBg.value, 1);
    dirty = true;
  };

  let W = 1;
  let H = 1;
  let dirty = true;
  let heroLens: Lens | null = null;
  let box: Frame | null = null;
  let firstCell = COARSEST;
  let firstLens: Lens | null = null;
  const plainLens = (): Lens => {
    const sy = Math.tan((FOV * Math.PI) / 360);
    return { cx: 0, cy: 0, sx: (sy * W) / H, sy };
  };
  let rooms: Room[] = [];
  const goals = new Map<number, number[]>();
  const solve = () => {
    solved = solveAll(points, frames, CAMS, W, H, opts.avoid());
    shaped = solveAll(points, frames, CAMS, W, H);
    rooms = opts.rooms?.() ?? [];
    goals.clear();
    if (opts.place) {
      opts.place(restOf);
      rooms = opts.rooms?.() ?? [];
      goals.clear();
    }
    dirty = true;
  };
  // Draw at once on resize, in the same frame: setSize clears the canvas, and a spring would show
  // the old framing squeezed.
  let live = false;
  let sized = "";
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextBox = opts.frame();
    const placed = opts.picture?.() ?? nextBox;
    const key = JSON.stringify([r.width, r.height, dpr, nextBox, placed]);
    if (key === sized) return;
    sized = key;
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    target.setSize(Math.max(4, Math.floor((W * dpr) / 2)), Math.max(4, Math.floor((H * dpr) / 2)));
    uniforms.uDpr.value = dpr;
    uniforms.uRes.value.set(W * dpr, H * dpr);
    box = nextBox;
    heroLens = box && box.w > 0 && box.h > 0 ? lensFor(box, W, H) : null;
    firstLens = placed && placed.w > 0 && placed.h > 0 ? lensFor(placed, W, H) : heroLens;
    if (placed) {
      uniforms.uBox.value.set(placed.x * dpr, placed.y * dpr, placed.w * dpr, placed.h * dpr);
      if (placed.h > 0) firstCell = placed.h / GRID_ROWS;
    }
    solve();
    x = null;
    v.fill(0);
    if (live) {
      dirty = false;
      render(performance.now());
    }
  };

  const N = 11;
  const toVec = (p: Pose) => [
    p.cam.t[0],
    p.cam.t[1],
    p.cam.t[2],
    Math.log(p.cam.d),
    p.cam.yaw,
    p.cam.pitch,
    p.cam.spin,
    p.lens.cx,
    p.lens.cy,
    Math.log(p.lens.sy),
    p.cam.roll,
  ];
  const fromVec = (stop: number, p: number[]): Pose => ({
    stop,
    aspect: W / H,
    cam: {
      t: [p[0] as number, p[1] as number, p[2] as number],
      d: Math.exp(p[3] as number),
      yaw: p[4] as number,
      pitch: p[5] as number,
      spin: p[6] as number,
      roll: p[10] as number,
    },
    lens: { cx: p[7] as number, cy: p[8] as number, sy: Math.exp(p[9] as number) },
  });
  const poseOf = (i: number, list: Cam[]): Pose => {
    const c = (i === 0 ? HERO_CAM : list[i]) as Cam;
    const l = (i === 0 && heroLens) || plainLens();
    return poseFor(c, l, i, W / H);
  };
  // Tweaks build on the framing that does not step round the text, which jumps between sides as
  // text size changes and would move a tweak.
  const basePose = (i: number) => poseOf(i, shaped);
  const tweakOn = (i: number) => tweakFor(i, W / H, opts.tweaks ?? TWEAKS, { w: W, h: H });
  const computedPose = (i: number): Pose => {
    const found = tweakOn(i);
    const framed = found ? applyTweak(basePose(i), found.tweak, found.weight) : poseOf(i, solved);
    if (i === BASE_STOP) framed.cam.pitch = Math.max(framed.cam.pitch, 0.34);
    framed.cam.pitch = restingPitch(framed.cam, floor);
    return framed;
  };
  const boundsUnder = (p: Pose, onScreen: boolean) => poseBounds(points, p, W, H, onScreen);
  const seated = (p: Pose) =>
    p.stop === 0 && heroLens
      ? basePose(0)
      : seatHeld(points, p, rooms[p.stop], W, H, tweakOn(p.stop)?.held ?? 0);
  const restOf = (i: number) => restFor(points, seated(computedPose(i)), rooms[i], W, H);
  const goalOf = (i: number) => {
    let goal = goals.get(i);
    if (!goal) {
      goal = toVec(seated(computedPose(i)));
      goals.set(i, goal);
    }
    return goal;
  };
  let manual: number[] | null = null;
  let held = 0;
  let booted = false;
  let x: number[] | null = null;
  const v: number[] = new Array(N).fill(0);
  let last = 0;
  const OMEGA = 2.4;
  const ZETA = 0.78;
  let progress = opts.progress ?? 0;
  const turn = createTurn(opts.reduced);
  let running = true;
  let raf = 0;
  let enteredAt = performance.now();
  const startsOnHero = Math.round(progress) === 0;

  const pose = (now: number) => {
    const want = Math.max(0, Math.min(solved.length - 1, Math.round(progress)));
    const goal = manual ?? goalOf(want);
    const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
    last = now;
    if (!x && !booted && startsOnHero && !opts.reduced && !manual && firstLens) {
      x = toVec(poseFor(HERO_CAM, firstLens, 0, W / H));
      v.fill(0);
    } else if (!x || opts.reduced || manual) {
      x = goal.slice();
      v.fill(0);
    } else {
      for (let k = 0; k < N; k++) {
        const xk = x[k] as number;
        v[k] += (OMEGA * OMEGA * ((goal[k] as number) - xk) - 2 * ZETA * OMEGA * v[k]) * dt;
        x[k] = xk + v[k] * dt;
      }
    }
    booted = true;
    const p = x as number[];
    const since = Math.max(0, (now - enteredAt) / 1000);
    const ease = Math.min(1, since / SETTLE);
    const drift = opts.reduced || manual ? 0 : look.orbit * ease * ease * (3 - 2 * ease);
    const w = since * ((2 * Math.PI) / Math.max(1, look.period));
    const turned = manual ? { yaw: 0, tilt: 0 } : turn.at(now);
    if (turn.moving()) dirty = true;
    root.rotation.y = (p[6] as number) + turned.yaw + Math.sin(w * 0.63 + 0.8) * 0.045 * drift;
    const seen: Cam = {
      t: [p[0] as number, p[1] as number, p[2] as number],
      d: Math.exp(p[3] as number),
      yaw: (p[4] as number) + Math.sin(w) * 0.07 * drift,
      pitch: (p[5] as number) + Math.cos(w) * SWAY_PITCH * drift + turned.tilt,
    };
    seen.pitch = Math.max(seen.pitch, lowestPitch(seen, floor));
    placeCamera(cam, seen);
    if (p[10]) {
      cam.rotateZ(p[10] as number);
      cam.updateMatrixWorld();
    }
    const sy = Math.exp(p[9] as number);
    setLens(cam, { cx: p[7] as number, cy: p[8] as number, sx: (sy * W) / H, sy });
  };

  const focus = [
    new Vector3(0, -0.94, 0.2),
    new Vector3(-0.409, -0.14, -0.095),
    new Vector3(0.3, 0.4, 0.25),
    new Vector3(-0.09, 0.735, 0.09),
  ];
  const projected = new Vector3();
  const up = new Vector3(0, 1, 0);
  let requested: Band[] = [];
  const shown: Band[] = Array.from({ length: focus.length + 1 }, () => [0, -1, 2]);
  const fadeParts = (dt: number) => {
    if (!parted) return;
    const blend = opts.reduced ? 1 : 1 - Math.exp(-dt / 220);
    focus.forEach((point, i) => {
      const goal = requested[i + 1];
      const band = shown[i + 1];
      if (!goal || !band) return;
      projected.copy(point).applyAxisAngle(up, root.rotation.y).project(cam);
      const visible =
        Math.abs(projected.x) < 1 &&
        Math.abs(projected.z) < 1 &&
        projected.y < 1 - 112 / H &&
        projected.y > -1 + 88 / H;
      const target = visible ? goal[0] : 0;
      band[0] += (target - band[0]) * blend;
      if (Math.abs(target - band[0]) < 0.001) band[0] = target;
      band[1] = goal[1];
      band[2] = goal[2];
    });
    uniforms.uBase.value = shown[BASE_STOP]?.[0] ?? 0;
    parted.set(shown);
  };

  const render = (now: number) => {
    const elapsed = Math.max(0, Math.min(100, now - last));
    pose(now);
    const intro =
      opts.intro ?? (opts.reduced || manual ? 1 : Math.min(1, (now - enteredAt) / 1000 / ENTRANCE));
    const stage = Math.floor(Math.max(0, Math.min(1, intro)) * 5.999);
    const boxed = startsOnHero && box !== null && stage === 0;
    uniforms.uSize.value = stageSize(
      stage,
      startsOnHero ? firstCell : COARSEST,
      uniforms.uDpr.value,
    );
    uniforms.uBoxed.value = boxed ? 1 : 0;
    if (boxed) root.rotation.y = HERO_CAM.spin ?? 0;
    marked?.turn(root.rotation.y, lamp);
    fadeParts(elapsed);
    solid?.turn(root.rotation.y);
    const into = boxed ? cells : target;
    uniforms.tScene.value = into.texture;
    renderer.setRenderTarget(into);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(scene, boxed ? pictureCam : cam);
    renderer.setRenderTarget(null);
    renderer.setClearColor(uniforms.cBg.value, 1);
    renderer.render(quadScene, quadCam);
  };

  const loop = (now: number) => {
    if (!running) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
    if (opts.reduced && !dirty) return;
    dirty = false;
    render(now);
  };

  applyLook(opts.theme);
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if (opts.frameElement) ro.observe(opts.frameElement);
  // A move to a screen of another pixel density changes no size, so it is watched on its own.
  let density: MediaQueryList | null = null;
  const onDensity = () => {
    density?.removeEventListener("change", onDensity);
    density = matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    density.addEventListener("change", onDensity);
    resize();
  };
  density = matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  density.addEventListener("change", onDensity);
  // Draw the first frame before handing the engine back, so the canvas is never shown empty.
  enteredAt = performance.now();
  last = enteredAt;
  render(enteredAt);
  dirty = false;
  live = true;
  raf = requestAnimationFrame(loop);

  return {
    setProgress(p) {
      progress = p;
      dirty = true;
    },
    setRunning(on) {
      running = on;
      dirty = true;
      if (on && !raf) raf = requestAnimationFrame(loop);
    },
    setTheme(theme) {
      applyLook(theme);
    },
    reframe() {
      solve();
    },
    rest: restOf,
    bounds() {
      if (!x) return null;
      const now = fromVec(0, x);
      const turned = manual ? { yaw: 0, tilt: 0 } : turn.at(last);
      now.cam.spin += turned.yaw;
      now.cam.pitch = Math.max(now.cam.pitch + turned.tilt, lowestPitch(now.cam, floor));
      const b = boundsUnder(now, false);
      return b && [b[0] * W, b[1] * H, b[2] * W, b[3] * H];
    },
    turnBy(dx, dy) {
      if (manual || !x) return;
      const { cam: at } = fromVec(0, x);
      turn.drag(dx, dy, {
        ...turnRange(at.yaw - at.spin),
        lowest: Math.min(0, lowestPitch(at, floor) - at.pitch),
      });
      dirty = true;
    },
    turnHome() {
      if (turn.home(performance.now())) dirty = true;
    },
    setHighlight(bands) {
      if (!parted) return;
      requested = bands;
      dirty = true;
    },
    tune() {
      const clampStop = (i: number) => Math.max(0, Math.min(solved.length - 1, Math.round(i)));
      return {
        stop: () => (manual ? held : clampStop(progress)),
        go(stop) {
          held = clampStop(stop);
          progress = held;
          if (manual) manual = goalOf(held);
          x = null;
          dirty = true;
        },
        pose: () => fromVec(manual ? held : clampStop(progress), x ?? goalOf(clampStop(progress))),
        computed: (stop) => seated(computedPose(clampStop(stop))),
        base: (stop) => basePose(clampStop(stop)),
        hold(next) {
          if (next) held = next.stop;
          manual = next ? toVec(next) : null;
          if (!next) x = null;
          dirty = true;
        },
        view() {
          const up = new Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
          return {
            position: [cam.position.x, cam.position.y, cam.position.z],
            up: [up.x, up.y, up.z],
            W,
            H,
            dpr: renderer.getPixelRatio(),
            bufferW: canvas.width,
            bufferH: canvas.height,
          };
        },
      };
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      density?.removeEventListener("change", onDensity);
      target.dispose();
      cells.dispose();
      mat.dispose();
      root.traverse((o) => {
        const m = o as Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}
