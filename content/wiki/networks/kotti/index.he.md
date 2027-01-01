---
title: רשת הבדיקה Kotti
summary: רשת בדיקה לא פעילה של Ethereum Classic עם הוכחת סמכות מסוג Clique, שהושקה ב-2018 והוסרה מ-Core-Geth ביולי 2023.
translation: machine
---

Kotti הושקה בדצמבר 2018 כחלק מיוזמת רשת הבדיקה Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). היא השתמשה בהוכחת סמכות מסוג Clique ותוארה כרשת ה-PoA הראשונה עם תמיכה ב-EVM שמשותפת לכמה תוכנות לקוח ([פוסט ההשקה של Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). המטבע שלה היה Kotti Ether (KOT).

פיצולי ה-Hard Fork של ETC הופעלו ב-Kotti לפני הרשת הראשית, לצד [[mordor]]. Core-Geth v1.12.4 קבע את Mystique לבלוק 5,578,000 ב-Kotti בינואר 2022 ([הערות הגרסה](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 הסיר את התמיכה ב-Kotti ב-2023-07-07 ([הגרסה](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). הערות הגרסה מפנות את מי שעדיין מסנכרן אותה אל v1.12.12, או אל v1.12.13 עם genesis מיובא של Kotti. רשם השרשראות ethereum-lists מסמן את שרשרת 6 כיוצאת משימוש וללא נקודות קצה של RPC.
