// Scene target channels: red luminance, green tone without the logo cut, blue highlight share,
// alpha coverage or the logo wall's lean.

export const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const fragmentShader = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform vec2 uRes;
uniform float uDpr;
uniform float uSize;
uniform float uBoxed;
uniform vec4 uBox;
uniform vec2 uGrid;
uniform vec3 cInk;
uniform vec3 cBg;
uniform float uExposure;
uniform float uGamma;
uniform float uBlack;
uniform float uWhite;
uniform float uInvert;
uniform float uClean;
uniform float uLogo;
uniform float uLogoFloor;
uniform float uTint;
uniform float uBase;
uniform vec3 cInk2;

// Interleaved gradient noise (Jimenez 2014), a per-pixel threshold.
float ign(vec2 p) { return fract(52.9829189 * fract(0.06711056 * p.x + 0.00583715 * p.y)); }

// How lit a surface of this brightness is, 0 to 1.
float lit(float r) {
  return smoothstep(uBlack, uWhite, pow(clamp(r * uExposure, 0.0, 1.0), uGamma));
}

float toneOf(vec4 s) {
  float l = lit(s.r);
  // Only the logo's own cells carry a lean. A cell on her outline can be a
  // blend of her and the background, and its alpha then reads as a wall
  // leaning away, which drew a fringe and a dark line round her.
  if (uLogo > 0.5 && s.g > 0.004) {
    // A wall of the logo's cut that leans to the lamp is the floor lighter
    // than the face it is cut in, and one that leans away the floor darker,
    // each by how far it leans. A face already at full light has no lighter
    // tone to give, so the step that does not fit comes back at half its
    // size on the other side: the walls of a cut in a fully lit face are all
    // darker than it, the far one darkest. A wall that leans away is dark
    // from its outline in, so the mark keeps its shape at a few dots across,
    // and only in a face too dark to show that does its step come back
    // lighter. Where the lamp already sets the wall as far from the face, the
    // tone is the lamp's own.
    float lean = (s.a - 0.5) * 2.5;
    if (abs(lean) > 0.03) {
      float face = lit(s.g);
      float want = face + uLogoFloor * lean;
      if (want > 1.0) want = 1.0 - 0.5 * (want - 1.0);
      float back = want < 0.0 ? -0.5 * want : want;
      float held = abs(l - face) < abs(back - face) ? back : l;
      l = lean < 0.0 ? mix(held, min(l, max(want, 0.0)), smoothstep(0.1, 0.2, face)) : held;
    }
  }
  return mix(l, 1.0 - l, uInvert);
}

// The light theme drops its faintest ink levels so lit surfaces do not break into lone dots.
float cleaned(float v) {
  return uInvert > 0.5 ? clamp((v - uClean) / max(0.001, 1.0 - uClean), 0.0, 1.0) : v;
}

float level(vec4 s) { return cleaned(toneOf(s)); }

void main() {
  vec2 px = vUv * uRes;
  vec2 cell;
  vec2 cellStep;
  vec2 centre;
  if (uBoxed > 0.5) {
    // Cells count from the box's top left, and the target's rows run upward.
    vec2 q = (vec2(px.x, uRes.y - px.y) - uBox.xy) / uBox.zw;
    if (q.x < 0.0 || q.y < 0.0 || q.x >= 1.0 || q.y >= 1.0) { gl_FragColor = vec4(cBg, 1.0); return; }
    cell = floor(q * uGrid);
    cellStep = vec2(1.0, -1.0) / uGrid;
    centre = vec2((cell.x + 0.5) / uGrid.x, 1.0 - (cell.y + 0.5) / uGrid.y);
  } else {
    float size = uSize * uDpr;
    cell = floor(px / size);
    cellStep = size / uRes;
    centre = (cell + 0.5) * cellStep;
  }
  vec4 s = texture2D(tScene, centre);
  if (s.a < 0.08) { gl_FragColor = vec4(cBg, 1.0); return; }
  float v = level(s);
  // Sample a single face ID at the pixel centre. Linear filtering across a
  // seam would mix green into white even after a transition has finished.
  ivec2 texel = ivec2(centre * vec2(textureSize(tScene, 0)));
  float tint = uTint * texelFetch(tScene, texel, 0).b;
  vec3 ink = mix(cInk, cInk2, tint);
  // Even the shadow side of the exposed grips and cloth should read.
  if (uInvert < 0.5 && tint > 0.0 && uBase < 1.0) {
    v = mix(v, 0.32 + 0.68 * v, tint * (1.0 - uBase));
  }
  if (uBase > 0.0 && uInvert < 0.5) {
    // Lift the pedestal's shadows while retaining the cut logo. On the
    // statue side of its top edge, keep a continuous line of green ink.
    if (s.g < 0.004 && tint > 0.0) {
      v = mix(v, 0.30 + 0.70 * v, tint * uBase);
      // A contact shadow on the plinth follows the actual edge of the feet.
      vec4 above = texture2D(tScene, centre + vec2(0.0, 1.2 * cellStep.y));
      if (above.a > 0.95 && above.b < 0.01) v *= 1.0 - uBase;

    } else if (tint == 0.0) {
      v = mix(v, lit(s.r * 0.68), uBase);
      float edge = 0.0;
      for (int x = -1; x <= 1; x++) {
        edge = max(edge, texture2D(tScene, centre + vec2(float(x), -1.5) * cellStep).b);
      }
      v = mix(v, 1.0, edge);
    }
  }
  if (uInvert > 0.5) {
    // Within two cells of the background a cell is ink only where the shadow
    // is dark, so lit edges meet the page without a dotted outline.
    float near = 0.0;
    float reach = 0.0;
    vec2 outward = vec2(0.0);
    for (int r = 1; r <= 2; r++) {
      for (int k = 0; k < 8; k++) {
        float a = float(k) * 0.7853982;
        vec2 o = vec2(cos(a), sin(a)) * float(r);
        float bare = step(texture2D(tScene, centre + o * cellStep).a, 0.08);
        near += bare;
        outward += o * bare;
        reach += float(r) * bare;
      }
    }
    if (near > 0.5) {
      v = step(0.8, v);
      // A surface turning away from the lamp at her outline is a rim of dark
      // cells over a lit one. The dark page hides it in the ground, and here
      // it would draw a black line round her. So where the background lies to
      // one side, an edge cell is paper when the cells behind it are lit. A
      // part thin enough to show the background again within seven cells, a
      // chain or the beam of the scales, keeps its ink.
      if (v > 0.5 && length(outward) > 0.5 * reach) {
        vec2 inward = -normalize(outward);
        float lit = 0.0;
        float through = 0.0;
        for (int r = 2; r <= 7; r++) {
          vec4 n = texture2D(tScene, centre + inward * float(r) * cellStep);
          if (n.a < 0.08) through = 1.0;
          else if (level(n) < 0.8) lit = 1.0;
        }
        if (lit > 0.5 && through < 0.5) v = 0.0;
      }
    }
    // An ink cell in light shading with no ink among its eight neighbours is dropped.
    if (v > ign(cell) && v < 0.7) {
      float company = 0.0;
      for (int k = 0; k < 8; k++) {
        float a = float(k) * 0.7853982;
        vec2 o = floor(vec2(cos(a), sin(a)) + 0.5);
        vec4 n = texture2D(tScene, centre + o * cellStep);
        if (n.a >= 0.08) company += step(ign(cell + o), level(n));
      }
      if (company < 0.5) { gl_FragColor = vec4(cBg, 1.0); return; }
    }
  }
  gl_FragColor = vec4(v > ign(cell) ? ink : cBg, 1.0);
}
`;
