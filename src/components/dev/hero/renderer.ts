import {
  AmbientLight,
  Color,
  DirectionalLight,
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector4,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { FOV, placeCamera } from "../../landing/story/cams";
import { setLens } from "../../landing/story/engine";
import { samplePoints } from "../../landing/story/frame";
import { type LogoMark, logoMaterial, readLogo } from "../../landing/story/logo";
import { LOOKS, lampPosition, type Theme } from "../../landing/story/look";
import { FINEST } from "../../landing/story/picture";
import { fragmentShader, vertexShader } from "../../landing/story/shader";
import type { Pose } from "../../landing/story/tweaks";

export interface HeroRenderer {
  points: Float32Array;
  draw(pose: Pose, W: number, H: number, theme: Theme, into: HTMLCanvasElement): void;
  dispose(): void;
}

export async function createHeroRenderer(model: string): Promise<HeroRenderer> {
  const canvas = document.createElement("canvas");
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(1);
  const cam = new PerspectiveCamera(FOV, 1, 0.02, 30);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(model);
  const scene = new Scene();
  const root = gltf.scene;
  const mat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 });
  let mark: LogoMark | null = null;
  root.traverse((o) => {
    const m = o as Mesh;
    if (!m.isMesh) return;
    m.material = mat;
    mark ??= readLogo(m.userData);
    if (!m.geometry.getAttribute("normal")) m.geometry.computeVertexNormals();
  });
  const logo = mark as LogoMark | null;
  const marked = logo ? logoMaterial(mat) : null;
  marked?.show(logo);
  root.scale.x = -1;
  scene.add(root);
  const key = new DirectionalLight(0xffffff, 0);
  scene.add(new AmbientLight(0xffffff, 0), key);
  const points = samplePoints(root);

  const target = new WebGLRenderTarget(4, 4, {
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    depthBuffer: true,
  });
  const uniforms = {
    tScene: { value: target.texture },
    uRes: { value: new Vector2(1, 1) },
    uDpr: { value: 1 },
    uSize: { value: FINEST },
    uIntro: { value: 1 },
    uBoxed: { value: 0 },
    uBox: { value: new Vector4(0, 0, 1, 1) },
    uGrid: { value: new Vector2(1, 1) },
    cInk: { value: new Color() },
    cBg: { value: new Color() },
    uExposure: { value: 1 },
    uGamma: { value: 0.5 },
    uBlack: { value: 0 },
    uWhite: { value: 1 },
    uInvert: { value: 0 },
    uClean: { value: 0 },
    uLogo: { value: logo ? 1 : 0 },
    uLogoFloor: { value: logo?.carve?.floor ?? 0 },
    uTint: { value: 0 },
    uBase: { value: 0 },
    cInk2: { value: new Color() },
  };
  const quadScene = new Scene();
  const quadCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    }),
  );
  quadScene.add(quad);

  return {
    points,
    draw(pose, W, H, theme, into) {
      const w = Math.max(1, Math.round(W));
      const h = Math.max(1, Math.round(H));
      const look = LOOKS[theme];
      const lamp = lampPosition(look.key);
      key.intensity = look.key.i;
      key.position.set(...lamp);
      mat.roughness = look.roughness;
      mat.metalness = look.metalness;
      uniforms.uExposure.value = look.exposure;
      uniforms.uGamma.value = look.gamma;
      uniforms.uBlack.value = look.black;
      uniforms.uWhite.value = Math.max(look.black + 0.01, look.white);
      uniforms.uInvert.value = look.invert;
      uniforms.uClean.value = look.clean;
      const page = into.ownerDocument;
      const css = (page.defaultView ?? window).getComputedStyle(page.documentElement);
      const ink = css.getPropertyValue("--statue-dot").trim() || "#95e5c2";
      const bg = css.getPropertyValue("--statue-bg").trim() || "#0d1210";
      uniforms.cInk.value.setStyle(ink, LinearSRGBColorSpace);
      uniforms.cBg.value.setStyle(bg, LinearSRGBColorSpace);

      renderer.setSize(w, h, false);
      target.setSize(Math.max(4, Math.floor(w / 2)), Math.max(4, Math.floor(h / 2)));
      uniforms.uRes.value.set(w, h);
      root.rotation.y = pose.cam.spin;
      placeCamera(cam, pose.cam);
      if (pose.cam.roll) {
        cam.rotateZ(pose.cam.roll);
        cam.updateMatrixWorld();
      }
      setLens(cam, {
        cx: pose.lens.cx,
        cy: pose.lens.cy,
        sx: (pose.lens.sy * W) / H,
        sy: pose.lens.sy,
      });
      marked?.turn(root.rotation.y, lamp);
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(scene, cam);
      renderer.setRenderTarget(null);
      renderer.setClearColor(uniforms.cBg.value, 1);
      renderer.render(quadScene, quadCam);

      // Copy before the browser shows a frame, while the drawing is still in the buffer.
      if (into.width !== w) into.width = w;
      if (into.height !== h) into.height = h;
      into.getContext("2d")?.drawImage(canvas, 0, 0);
    },
    dispose() {
      target.dispose();
      mat.dispose();
      quad.geometry.dispose();
      (quad.material as ShaderMaterial).dispose();
      root.traverse((o) => {
        const m = o as Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
