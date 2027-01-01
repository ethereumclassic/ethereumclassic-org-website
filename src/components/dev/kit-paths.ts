export type KitShape = "doc" | "essay" | "wide" | "narrow";

export interface KitPath {
  params: { kit: string };
  props: { shape: KitShape };
}

export function kitPaths(): KitPath[] {
  return (["doc", "essay", "wide", "narrow"] as const).map((shape) => ({
    params: { kit: shape === "doc" ? "__components" : `__components-${shape}` },
    props: { shape },
  }));
}
