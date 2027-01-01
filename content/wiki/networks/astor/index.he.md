---
title: רשת הבדיקה Astor
summary: רשת בדיקה ניסיונית להוכחת עבודה ב-Keccak-256, שינוי הכרייה שהוצע ב-ECIP-1049, עם מזהה שרשרת 212 ב-Hyperledger Besu משנת 2021 ועד ש-Besu הסירה אותה ב-2023.
translation: machine
---

Astor הייתה רשת בדיקה לכרייה עם Keccak-256 (SHA3) במקום Ethash, השינוי שמציע [[ecip-1049]]. [פוסט ההשקה של Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) מונה אותה בין רשתות הבדיקה של ETC ב-2019.

> "2019 Genesis, SHA3 Proof-of-Work, ללא תמיכה בתוכנות לקוח, רשת בדיקה ניסיונית"

Hyperledger Besu הוסיפה תצורה של Astor ב-2021-03-14 עם מזהה שרשרת 212 ו-ECIP-1049 פעיל מבלוק הבראשית ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). pull request של Core-Geth לכריית Keccak כלל תצורה של Astor עם מזהה רשת ומזהה שרשרת 212, ונסגר בלי שמוזג ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). בסיכום שיחת מפתחי הליבה מ-2022-02-23 תואר מצב העבודה כך.

> "התמיכה ב-Astor כבר משולבת ב-Besu. יש pull request ל-core-Geth (ובלוקים נכרו בהצלחה ב-Astor), אבל נדרש מעט שינוי ארכיטקטוני כדי שיהיה נקי מספיק לשילוב."

Besu הסירה את Astor יחד עם Ropsten, Kiln ו-Shandong בגרסה 23.1.0, בשינוי שמוזג ב-2023-01-02. יומן השינויים שלה מכנה אותן רשתות שיצאו משימוש, שמצריכות כעת קובץ genesis שהמשתמש מספק ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 נמשך ב-2022-05-20 בלי להגיע לרשת הראשית, ורשם ethereum-lists מקצה כעת את מזהה השרשרת 212 לרשת שאינה קשורה ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
