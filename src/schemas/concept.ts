import { baseObject } from "./base";
import type { ImageFunction } from "./fields";

export function conceptObject(image: ImageFunction) {
  return baseObject("concept", image);
}

export const conceptSchema = conceptObject;
