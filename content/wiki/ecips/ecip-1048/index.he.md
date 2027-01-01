---
title: פרוטוקול הקונצנזוס Clique של הוכחת סמכות
summary: קונצנזוס הוכחת הסמכות Clique, שאומץ מ-EIP-225 של Ethereum ב-2019 עבור Kotti, רשת הבדיקה של ETC המשותפת לכמה לקוחות.
translation: machine
---

Clique נכתב בידי Péter Szilágyi עבור go-ethereum בתור [EIP-225](https://github.com/ethereum/EIPs/issues/225), בעקבות מתקפות ספאם ב-2017 על Ropsten, רשת הבדיקה של Ethereum שפעלה בהוכחת עבודה. חותמים מורשים חותמים בלוקים בתורות, ומצביעים על צירוף או הוצאה של חותמים אחרים, תוך שימוש בשדות קיימים בכותרת הבלוק, כדי שתוכנות לקוח יוכלו להוסיף את הפרוטוקול עם מעט קוד.

[[talha-cross]] פתח ב-2019-01-07 את [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) כדי לאמץ אותו כ-ECIP-1048 "in preparation of the Kotti cross-client proof-of-authority testnet", כלומר כהכנה לרשת הבדיקה Kotti. הוא מוזג ב-2019-01-14 והסטטוס שלו הוא Final. רשת הבדיקה [[kotti|Kotti]] פועלת עליו.
