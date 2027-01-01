export const manifesto = "2016-07-11-crypto-decentralist-manifesto";

/** The manifesto's line about refrigerators as each translation has it, to the letter. */
export const fridgeLines: Record<string, string> = {
  en: "It doesn’t matter whether you’re a human or a refrigerator",
  ar: "لا يهم إن كنت إنسانًا أو ثلاجة",
  de: "Es spielt keine Rolle, ob man ein Mensch ist oder ein Kühlschrank",
  el: "Δεν έχει σημασία αν είστε άνθρωπος ή ψυγείο",
  es: "No importa si eres un humano o un refrigerador",
  fr: "Peu importe que vous soyez un humain ou un réfrigérateur",
  he: "לא משנה אם אתם בני אדם או מקרר",
  hi: "इससे कोई फ़र्क़ नहीं पड़ता कि आप इंसान हैं या फ्रिज",
  hr: "Nije važno jeste li čovjek ili hladnjak",
  it: "Non importa se sei un essere umano o un frigorifero",
  ja: "人間であろうと冷蔵庫であろうと関係ありません",
  ko: "사람이든 냉장고든 상관없습니다",
  ms: "Tidak kira sama ada anda manusia atau peti sejuk",
  nl: "Het maakt niet uit of je een mens bent of een koelkast",
  ru: "Неважно, человек вы или холодильник",
  th: "ไม่สำคัญว่าคุณจะเป็นมนุษย์หรือตู้เย็น",
  zh: "无论你是人还是一台冰箱，都无关紧要",
};

/** A hyphen has a meaning of its own in a text fragment, and encodeURIComponent leaves it. */
export const fridgeFragment = (locale: string) =>
  `#:~:text=${encodeURIComponent(fridgeLines[locale] ?? fridgeLines.en ?? "").replaceAll("-", "%2D")}`;
