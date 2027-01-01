---
summary: תוסף שמוסיף את כללי הפרוטוקול של Ethereum Classic ל-Hyperledger Besu, כך ש-Besu יכול לסנכרן ולאמת את ETC.
translation: machine
---

Betc הוא Besu ETC Plugin. הוא מוסיף את הכללים של Ethereum Classic ושל Mordor ל-[Besu](https://github.com/hyperledger/besu), לקוח Ethereum שכתוב ב-Java. הוא זקוק לנקודות הרחבה שאין ב-Besu המקורי, ולכן הארכיונים כוללים Besu שנבנה מהפיצול (fork) [besu-etc/besu](https://github.com/besu-etc/besu).

גרסה 26.6.1-etc שוחררה ב-2026-07-03 ומכסה את הכללים עד Spiral. היא בנויה על Besu 26.6.1, הקו האחרון לפני ש-Besu הסיר את הוכחת העבודה. באותו דף נמצאת גם גרסה מוקדמת (pre-release) של התוסף על Besu חדש יותר, עם בדיקות הוכחת עבודה משלה. באף אחת מהן אין עדיין תמיכה ב-Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
