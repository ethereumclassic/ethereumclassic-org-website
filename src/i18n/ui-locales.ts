import type { DeepPartial } from "./merge";
import type { Ui } from "./ui";
import { strings as ar } from "./ui-ar";
import { strings as de } from "./ui-de";
import { strings as el } from "./ui-el";
import { strings as es } from "./ui-es";
import { strings as fr } from "./ui-fr";
import { strings as hi } from "./ui-hi";
import { strings as hr } from "./ui-hr";
import { strings as it } from "./ui-it";
import { strings as ko } from "./ui-ko";
import { strings as ms } from "./ui-ms";
import type { NewsUi } from "./ui-news";
import { strings as nl } from "./ui-nl";
import type { PagesUi } from "./ui-pages";
import { strings as pt } from "./ui-pt";
import { strings as ru } from "./ui-ru";
import { strings as th } from "./ui-th";
import { strings as tr } from "./ui-tr";
import { strings as vi } from "./ui-vi";
import type { WikiUi } from "./ui-wiki";
import { strings as zh } from "./ui-zh";
import { strings as zhYue } from "./ui-zh-yue";

export interface LocaleUi {
  ui?: DeepPartial<Ui>;
  wiki?: DeepPartial<WikiUi>;
  news?: DeepPartial<NewsUi>;
  pages?: DeepPartial<PagesUi>;
}

const byLocale: Record<string, LocaleUi> = {
  zh,
  ar,
  de,
  es,
  el,
  fr,
  hi,
  hr,
  it,
  ko,
  ms,
  nl,
  pt,
  ru,
  th,
  tr,
  vi,
  "zh-yue": zhYue,
};

export function localeUi(locale: string): LocaleUi | undefined {
  return byLocale[locale];
}
