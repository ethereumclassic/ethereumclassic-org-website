---
title: רשתות
summary: הרשת הראשית של Ethereum Classic, רשת הבדיקה Mordor ורשתות הבדיקה שקדמו להן, עם מזהי השרשרת (chain ID), ואיך להריץ רשת פרטית משלכם לפיתוח.
sections:
  - title: רשתות פעילות
  - title: רשתות בדיקה שאינן פעילות
translation: machine
---

ל-Ethereum Classic יש רשת ראשית אחת, עם chain ID 61, ורשת בדיקה ציבורית אחת, [[mordor]], עם chain ID 63. ב-Mordor הכרייה היא ב-Etchash כמו ברשת הראשית, והיא מקבלת כל שדרוג לפני הרשת הראשית, ולכן זה המקום לנסות חוזה בפומבי לפני שהוא עולה לאוויר. למטבע שלה אין ערך, והוא מגיע מברזים (faucets), או מכרייה עצמית עם `geth --mordor --mine` ב-Core-Geth.

לעבודה היומיומית רשת בדיקה ציבורית איטית מדי. שרשרת פרטית במחשב שלכם כורה בלוק ברגע ששולחים עסקה, ואפשר למחוק אותה ולהתחיל מחדש תוך שניות. [[local-devnet]] מראה איך להריץ שרשרת כזו עם Core-Geth או עם סימולטור מקומי, עם אותם כללי EVM כמו ברשת הראשית.

ETC שומר על ה-EVM שלו בהתאמה לזה של Ethereum, מלבד כמה מקרי קצה, ולכן חוזים שעובדים ברשת בדיקה של Ethereum מתנהגים באותו אופן ב-ETC. ההבדל מופיע במקומות שבהם שדרוג של Ethereum עדיין לא אומץ ב-ETC. בדקו ב-Mordor לפני שחרור לרשת הראשית כדי לתפוס אותם.

לפני Mordor היו כמה רשתות בדיקה של ETC בו זמנית. Mordor הושקה ב-2019-10-04 כדי להחליף את Morden, Kensington ו-Nazgul ([פוסט ההשקה](/blog/2019-10-04-mordor-testnet-launch/)), ו-Kotti, רשת של הוכחת סמכות (proof of authority), פעלה לצידה עד 2023.

אם ברז לא עובד, בקשו כספי רשת בדיקה בחדר dev-general ב-[Discord](/channels/) של Ethereum Classic. [[chainlist|Chainlist]] מוסיף את Mordor לארנק web3 עם נקודות הקצה של RPC והסייר שלה ([Mordor ב-Chainlist](https://chainlist.org/chain/63)).
