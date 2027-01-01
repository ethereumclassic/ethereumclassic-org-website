---
title: רשת הבדיקה Morden Classic
summary: רשת הבדיקה המקורית של Ethereum בהוכחת עבודה משנת 2015, שהמשיכה לפעול בצד ה-Classic בשם Morden Classic והוסרה מתמיכת הקהילה עם שדרוג Phoenix ב-2020.
translation: machine
---

Morden הייתה רשת הבדיקה בהוכחת עבודה שהושקה לצד Ethereum ב-2015 ונכרתה עם Ethash. [פוסט ההשקה של Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) מתעד את ההיסטוריה שלה בקצרה.

> "2015 Genesis עם Ethereum, Ethash Proof-of-Work, בעיות ב-2016 עם Starting Nonce `2**20`, ב-2017 Ethereum Foundation נטשה אותה, 2017 Morden Classic"

אחרי ש-Ethereum Foundation עזבה אותה, תוכנות הלקוח של Ethereum Classic המשיכו להפעיל אותה בשם Morden Classic, עם מזהה שרשרת 62, מזהה רשת 2 ומטבע בשם Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic הריץ אותה עם `geth --testnet` ו-Parity Ethereum עם `parity --chain morden`. Multi-Geth מעולם לא תמך בה ([eth-classic/morden](https://github.com/eth-classic/morden)).

שדרוגי ETC רצו ב-Morden לפני הרשת הראשית. [[atlantis]] הופעל בבלוק 4,729,274 ביולי 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) ו-[[agharta]] בבלוק 5,000,381 ב-2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

ההשקה של [[mordor]] ב-2019-10-04 נועדה להחליף אותה. [[ecip-1088]], שדרוג [[phoenix]], סיים אחר כך את התמיכה.

> "הן תוכנת הלקוח Geth Classic והן רשת הבדיקה Morden לא ייתמכו עוד בידי הקהילה ולא יקבלו את שדרוגי _Phoenix_."

באוקטובר 2021 פורסמו שני bootnodes לכל מי שרוצה לאחסן ארכיון של השרשרת. קובץ ה-README מציין את OpenEthereum v3.2.6, Parity Ethereum v2.7.2 ו-Classic Geth v6.1.12 כתוכנות לקוח שעדיין מכירות את התצורה האחרונה שלה, ומעיר שה-nonce ההתחלתי השונה מאפס מונע מ-Geth, מ-Multi-Geth ומ-Core-Geth לסנכרן אותה ([eth-classic/morden](https://github.com/eth-classic/morden)).
