---
summary: לקוח Go עבור Ethereum Classic ורשת הבדיקה Mordor, נגזרת של go-ethereum שממזגת את הגרסאות של המקור, ומתוחזק בידי Diego LL.
translation: machine
---

Core-Geth היא נגזרת של [go-ethereum](https://github.com/ethereum/go-ethereum) ששומרת על ה-RPC, ה-CLI ומבנה האחסון של המקור, ומוסיפה הגדרות עבור Ethereum Classic, רשת הבדיקה Mordor ושרשראות הוכחת עבודה אחרות. Ethereum Classic Core הכריזה עליו ב-2020-03-05 כהפצה של go-ethereum. ב-2020-05-21 פרסמה ETC Labs Core מדריך למפעילי צמתים שעוברים מ-Parity ל-Core-Geth.

[[etc-cooperative]] הודיעה ב-2021-12-22 שהיא מממנת את הפיתוח של Core-Geth. [[diego-ll]] מתחזק את הלקוח היום. הגרסאות יוצאות מהמאגר `etclabscore/core-geth` תחת LGPL-3.0, עם בניות ל-Linux, macOS, Windows וכמה יעדי ARM. הגרסה האחרונה בזמן הכתיבה היא v1.12.23, שפורסמה ב-2026-08-14, ומביאה מ-go-ethereum את הפענוח המושהה של הודעות p2p.

הלקוח מסתנכרן במצב snap או full ושומר היסטוריה מלאה עם `--gcmode archive`. הטקסט של [[ecip-1100]] משתמש ב-`etclabscore/core-geth` כמימוש הייחוס של MESS.

העבודה על Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) נמצאת בענף `forks/wasp` ולא נכללה באף גרסה נכון ל-2026-12-28. רוב הצמתים ברשת מריצים את Core-Geth, וב[דף PQAI](/pqai/) יש את הפקודות לארבע האחרות.
