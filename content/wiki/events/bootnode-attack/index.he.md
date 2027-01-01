---
title: מתקפה על צומתי האתחול מחייבת טלאי חירום ל-Core-Geth
summary: ב-2026-03-18 שוחרר Core-Geth v1.12.21 ‏(Aegis) כטלאי חירום נגד מתקפה שגרמה לצומתי האתחול של ETC לקרוס בלולאה באמצעות לחיצות יד ECIES פגומות.
caption: Core-Geth v1.12.21 מתקן מתקפת קריסה בלולאה על צומתי אתחול.
translation: machine
---

[[core-geth]] v1.12.21, שכונה Aegis, פורסם ב-2026-03-18 ב-23:26 UTC כ"טלאי חירום המטפל במתקפה פעילה נגד צומתי האתחול של Ethereum Classic". תעבורת P2P זדונית ניצלה היעדר אימות קלט בנתיב לחיצת היד של ECIES, "וגרמה לצמתים לקרוס בלולאה בעת הפעלה מחדש". הגרסה הטמיעה באופן סלקטיבי (cherry-pick) שלושה תיקונים מ-go-ethereum המקורי: אורך טקסט מוצפן מינימלי מתוקן, בדיקה שהמפתח הציבורי של הצד המרוחק נמצא על העקומה הצפויה, ותקרה של 2 KB להודעות לחיצת יד של RLPx. היא לא כללה שינויי קונצנזוס ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

הגרסה הקודמת, v1.12.20, הייתה מ-2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum פרסם הודעות אבטחה על הקריסה (CVE-2026-22862) ב-2026-01-13 ועל פגם העקומה הלא תקפה (CVE-2026-26315) ב-2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

בדף ביקורת האבטחה של ethereumclassic.com נאמר שקו הגרסאות "עבר 21 חודשים ללא תחזוקת אבטחה", שמתחזקי etclabscore הוציאו את v1.12.21 כחמש שעות לאחר הדיווח על המתקפה, מתוך תיקונים שמפתחי ליבה של ETC מסרו באופן פרטי, ושהגרסה הותירה ארבעה CVE ידועים פתוחים. v1.12.22 יצאה ב-2026-03-28 ו-v1.13.0 מ-ethereumclassic/core-geth ב-2026-09-14 ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
