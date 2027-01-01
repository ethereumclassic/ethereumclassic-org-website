---
title: באג ב-Geth מפצל את שרשרת ETC
summary: ב-2021-09-03 באג הקונצנזוס של go-ethereum, שפיצל את Ethereum שבוע קודם לכן, פיצל את Ethereum Classic והותיר צומתי Core-Geth v1.12.0 שלא עודכנו וכ-20% מקצב הגיבוב בשרשרת השגויה.
translation: machine
caption: ניצול הבאג ב-Geth מותיר צומתי Core-Geth לא מעודכנים בשרשרת מיעוט.
---

באג השחתת זיכרון ב-EVM של Geth, CVE-2021-39137, גרם לצמתים פגיעים לחשב שורש מצב שונה עבור עסקה שנבנתה במיוחד. הוא נוצל ב-Ethereum בבלוק 13107518 ופיצל שרשרת מיעוט ([התראת אבטחה ב-GitHub](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) ב-2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). [[core-geth]] הפיצה את התיקון באותו יום בגרסה v1.12.1, ש"מתקנת פגיעות אבטחה קריטית עבור כל הרשתות הנתמכות" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). בבקשת המשיכה נאמר שהשינוי "מתקן את בעיית ה-EVM שגרמה לפיצול ברשת הראשית" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

ב-2021-09-03 הגיע הניצול ל-Ethereum Classic. [[stevan-lohja]] כתב ש"כ-20% מקצב הגיבוב של הרשת הראשית של ETC נשר", ולהערכתו היו אלה כורים ובריכות שהשתמשו ב-Core-Geth v1.12.0 ללא התיקון. מפעילי Core-Geth נדרשו לעבור לגרסה v1.12.1 ומעלה. מפעילי Hyperledger Besu לא נדרשו לכך, כיוון ש"הפגיעות ייחודית להפצות של Go-Ethereum". [[blockscout]], Ethercluster ו-[[expedition-explorer]] נשארו בשרשרת הנכונה, ועדכון לפוסט אמר שהרשת "התאוששה תוך 48 שעות מאז הופעל ניצול ה-Geth" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). ההנפקה היומית ירדה ל-20.3k ETC, השפל שלה בחודשיים ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
