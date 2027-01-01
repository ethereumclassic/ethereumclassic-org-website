---
summary: לקוח ביצוע ב-Scala 3 מבית Chippr Robotics, המשך של Mantis מבית IOHK, שמריץ את Ethereum Classic ואת Mordor באופן מובנה עם הוכחת עבודה Etchash.
translation: machine
---

Fukuii ממשיך את Mantis, לקוח ה-Scala ש-Input Output כתבה ל-Ethereum Classic. ‏[[chippr-robotics]] מתחזקת אותו. זה בסיס קוד בפני עצמו, שאינו בנוי על go-ethereum, ‏Reth, ‏Nethermind או Besu, והוא רץ על Java 25 ומעלה.

גרסה 1.0.0 שוחררה ב-2026-12-28. היא שומרת את השרשרת במבנה חדש, ולכן צומת שהריץ גרסה קודמת צריך לסנכרן מחדש פעם אחת. SNAP sync מופעל כברירת מחדל ל-Ethereum Classic ול-Mordor. בגרסה כללי Wasp של [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) קיימים אך כבויים, בלי בלוק הפעלה לאף אחת מהרשתות. צומת זקוק לגרסה מאוחרת יותר לפני הפיצול.

JSON-RPC מאזין ב-127.0.0.1:8546, ולא ב-8545 שרוב הלקוחות האחרים משתמשים בו. כורים יכולים להתחבר לצומת דרך Stratum, שכבוי עד שמפעילים אותו בתצורה. הפרויקט מפרסם tarball, קובץ zip, ארכיון Java, חבילת Ubuntu, מתקין ל-Windows ותמונת container חתומה. הפקודות נמצאות ב[דף PQAI](/pqai/#fukuii).
