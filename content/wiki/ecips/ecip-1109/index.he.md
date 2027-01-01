---
title: שדרוגי ה-EVM והפרוטוקול של Spiral
summary: ה-Meta ECIP של הפיצול הקשה Spiral, שהביא ל-ETC את שינויי ה-EVM של Shanghai, כמו PUSH0, בבלוק 19,250,000 ב-2024-02-05.
translation: machine
---

Christos Ziogas, ‏[[diego-ll]] ו-[[meowsbits]] מ-[[etc-cooperative]] יצרו את ECIP-1109 ב-2023-05-10. הוא מאמץ ארבעה EIP משדרוג [[shanghai]] של Ethereum. אלה EIP-3651 ‏(COINBASE חם), EIP-3855 (קוד הפעולה PUSH0), EIP-3860 (מגבלת גודל ומדידת גז ל-initcode) ו-EIP-6049 (הודעה על הוצאה משימוש של SELFDESTRUCT).

הוא משמיט את EIP-4399 ‏(PREVRANDAO) ואת EIP-4895 (משיכות מ-beacon chain), שתלויים בהוכחת סיכון. ב-ETC קוד הפעולה 0x44 ממשיך להחזיר את קושי הבלוק.

Mordor הפעילה את השינויים בבלוק 9,957,000 בנובמבר 2023. הרשת הראשית הלכה בעקבותיה בבלוק 19,250,000 ב-2024-02-05 בשעה 01:37 UTC, כש-[[core-geth]] v1.12.17 היא הגרסה שנשאה את התמיכה. MESS כובה באותו בלוק לפי [[ecip-1110]]. הסטטוס של ה-ECIP הוא Final.
