---
title: Besu מפסיק לתמוך ב-Ethereum Classic
summary: Besu 26.2.0, ששוחרר ב-2026-03-05, הסיר את התמיכה ב-Ethereum Classic וב-Mordor, לאחר ש-25.12.0 סימן אותה כמיושנת יחד עם הוכחת העבודה ב-2025-12-12.
caption: Besu 26.2.0 מסיר את התמיכה ב-Classic וב-Mordor.
translation: machine
---

מתחזקי Besu הודיעו ב-2024-09-24 שקונצנזוס הוכחת העבודה "מיועד לייעול ולהוצאה משימוש", והמליצו על תוסף לכל מי שרוצה לשמור עליו, אך "מבלי להתחייב ליצור את התוספים האלה" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Issue שנפתח ב-2025-11-18 פירט את ההסרה של הרשת הראשית של ETC (מזהה רשת 61) ושל Mordor (מזהה רשת 7), בהנחה ש"אף משתמש אינו מסתמך על Besu עבור רשתות Ethereum Classic" ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). גרסה 25.12.0 מ-2025-12-12 סימנה את התמיכה ב-Classic וב-Mordor כמיושנת ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

ההסרה מוזגה ב-2026-02-09 בבקשת משיכה 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 שחרר אותה ב-2026-03-05, ומנה תחת שינויים שוברי תאימות ש"התמיכה ב-ETC Classic ב-Besu הוסרה. זה כולל את כל הפיצולים הקשים הקשורים ל-ETC, לרבות Mordor ו-Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu תמך ב-ETC מאז 2019 ([[besu-adds-etc]]).

התמיכה ב-ETC עבור Besu נמשכה ב-[[besu-etc-plugin]], תוסף שגרסתו היציבה הראשונה, 26.6.1-etc, יצאה ב-2026-07-03, ובנויה על Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
