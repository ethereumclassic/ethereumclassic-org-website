---
title: Hyperledger Besu מוסיף תמיכה ב-ETC
summary: בין 2019-11-08 ל-2019-11-15 מיזג Hyperledger Besu ארבע בקשות משיכה של ChainSafe עבור Ethereum Classic, ששוחררו ב-Besu 1.3.5 ב-2019-11-20.
caption: תוכנת הלקוח ב-Java ממזגת תמיכה ב-ETC מ-ChainSafe.
translation: machine
---

ב-2019-09-10 הודיע [[bob-summerwill]] שה-[[etc-cooperative]] "מממן את ChainSafe כדי ליישם תמיכה ב-Ethereum Classic עבור בסיס הקוד של Hyperledger Besu" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). הקוד הגיע מ-Edward Mack בענפים של [[chainsafe]]. PR 176, שמוזג ב-2019-11-08, הוסיף "קריאת תצורה עבור רשת classic ורשת הבדיקה kotti" ומאמת עמיתים לבלוק פיצול ה-DAO ‏([PR 176](https://github.com/besu-eth/besu/pull/176)). אחר כך באו הפיצולים של ETC. ‏[[die-hard|DieHard]] ‏(ECIP-1010 ו-ECIP-1015) מוזג ב-2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), ‏[[gotham]] עם המדיניות המוניטרית של ECIP-1017 ב-2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) ו-[[atlantis]] ב-2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, שפורסם ב-2019-11-20, מנה את כל הארבעה עם "תודה ל-edwardmack" ([release](https://github.com/besu-eth/besu/releases/tag/1.3.5)). ‏[[donald-mcintyre]] כתב לאחר מכן ש"ה-ETC Cooperative מימן את שילוב התמיכה ב-ETC בתוכנת Hyperledger Besu הראשית, ולכן זו אינה גרסה נגזרת של הראשית כמו Core Geth" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
