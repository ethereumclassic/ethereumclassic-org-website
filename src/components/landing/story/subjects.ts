// Regions are in model units: she is 2 tall, base at -1, top of the scales at 1, sword on the left
// of the picture and scales on the right. This module imports nothing.

type Vec3 = [number, number, number];

export type Region = { box: [Vec3, Vec3] } | { rod: [Vec3, Vec3]; r: number };

const ALL = 9;
const HEAD: Region = {
  box: [
    [-0.24, 0.55, -ALL],
    [0.1, 0.88, ALL],
  ],
};
const SCALES: Region = {
  box: [
    [0.1, 0.08, -ALL],
    [ALL, ALL, ALL],
  ],
};

export const BASE_STOP = 1;

export const SUBJECTS: Region[][] = [
  [],
  [
    {
      box: [
        [-ALL, -ALL, -ALL],
        [ALL, -0.7, ALL],
      ],
    },
  ],
  [
    {
      rod: [
        [-0.43, 0.09, -0.115],
        [-0.322, -0.788, -0.05],
      ],
      r: 0.04,
    },
    {
      box: [
        [-0.53, -0.16, -0.15],
        [-0.28, -0.03, -0.04],
      ],
    },
  ],
  [HEAD, SCALES],
  [HEAD],
  [],
];

function inside(region: Region, x: number, y: number, z: number): boolean {
  if ("box" in region) {
    const [lo, hi] = region.box;
    return x >= lo[0] && x <= hi[0] && y >= lo[1] && y <= hi[1] && z >= lo[2] && z <= hi[2];
  }
  const [a, b] = region.rod;
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as Vec3;
  const along =
    ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) /
    (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
  const s = Math.max(0, Math.min(1, along));
  return Math.hypot(x - a[0] - s * d[0], y - a[1] - s * d[1], z - a[2] - s * d[2]) <= region.r;
}

export function subjectOf(points: Float32Array, stop: number): Int32Array | null {
  const regions = SUBJECTS[stop] ?? [];
  if (!regions.length) return null;
  const found: number[] = [];
  for (let i = 0; i < points.length; i += 3) {
    const [x, y, z] = [points[i] as number, points[i + 1] as number, points[i + 2] as number];
    if (regions.some((region) => inside(region, x, y, z))) found.push(i);
  }
  return found.length >= 8 ? Int32Array.from(found) : null;
}
