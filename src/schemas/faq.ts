import { baseObject } from "./base";
import type { ImageFunction } from "./fields";

export function faqObject(image: ImageFunction) {
  return baseObject("faq", image);
}

export const faqSchema = faqObject;
