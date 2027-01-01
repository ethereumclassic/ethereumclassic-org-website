---
summary: שדרוג Ethereum מ-2017 שהוסיף את REVERT, STATICCALL וחוזים מקומפלים מראש ל-zk. ETC אימץ את שינויי ה-EVM שלו ב-Atlantis ב-2019, ללא דחיית הפצצה וקיצוץ התגמול.
caption: REVERT, STATICCALL וחוזים מקומפלים מראש ל-zk-SNARKs.
translation: machine
---

Byzantium הופעל ב-Ethereum בבלוק 4,370,000 ב-2017-10-16. הוא הוסיף את קודי הפעולה `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` ו-`STATICCALL`, חוזים מקומפלים מראש לפעולות על העקומה `alt_bn128` ולחזקה מודולרית, קודי סטטוס בקבלות ונוסחת קושי שמביאה בחשבון בלוקים דודים. EIP-649 דחה את פצצת הקושי וקיצץ את תגמול הבלוק מ-5 ל-3 ETH.

Ethereum Classic אימץ את שינויי ה-EVM והקבלות, וכן את EIP-100, ב-[[atlantis]] בבלוק 8,772,000 ב-2019-09-12 ([[ecip-1054]]). EIP-649 לא היה חלק מהשדרוג. ETC כבר הסיר את הפצצה שלו ב[[defuse-difficulty-bomb]] וקובע את התגמולים לפי [[ecip-1017]].
