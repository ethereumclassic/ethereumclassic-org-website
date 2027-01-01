import type { Job } from "../job";
import { extract } from "./extract";
import { links } from "./links";
import { strings } from "./strings";
import { tagNews } from "./tag-news";
import { translate } from "./translate";

export const jobs: readonly Job<never>[] = [
  tagNews,
  links,
  extract,
  translate,
  strings,
] as unknown as Job<never>[];
