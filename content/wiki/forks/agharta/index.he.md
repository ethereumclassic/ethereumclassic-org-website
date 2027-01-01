---
summary: שדרוג ETC מ-2020-01-12 בבלוק 9,573,000, שהוסיף את קודי הפעולה CREATE2, EXTCODEHASH והזזות הביטים של Constantinople, ללא שינוי ה-SSTORE של EIP-1283.
caption: השינויים של Constantinople, כולל CREATE2.
translation: machine
---

Agharta הביא אל Ethereum Classic את קודי הפעולה של ה-EVM משדרוג Constantinople של Ethereum. הוא הופעל בבלוק 9,573,000 ב-2020-01-12, כפי שהוגדר ב-[[ecip-1056]] מאת meowsbits ו-Wei Tang.

הוא הפעיל שלושה EIP. EIP-145 מוסיף הוראות להזזת ביטים, EIP-1014 מוסיף את קוד הפעולה `CREATE2` ו-EIP-1052 מוסיף את `EXTCODEHASH`. הוא גם שילב את שינוי Petersburg של Ethereum, שביטל את מדידת הגז נטו של `SSTORE` לפי EIP-1283 לאחר שנמצאה בעיית כניסה חוזרת (reentrancy).

רשתות הבדיקה קדמו לרשת הראשית. [[morden|Morden Classic]] עברה בבלוק 5,000,381 ב-2019-11-13, Mordor בבלוק 301,243 ב-2019-11-20 ו-Kotti בבלוק 1,705,549 ב-2019-12-11.

ההכרזה: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
