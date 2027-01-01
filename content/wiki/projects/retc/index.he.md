---
summary: לקוח ב-Rust ל-Ethereum Classic ול-Mordor, הבנוי על Reth המקורי ללא שינויים, עם סנכרון הוכחת עבודה, כרייה וכללי ETC משלו.
translation: machine
---

Retc מריץ את Ethereum Classic ואת Mordor על [Reth](https://github.com/paradigmxyz/reth), לקוח Ethereum שכתוב ב-Rust. ל-Reth אין הוכחת עבודה, ולכן Retc מביא סנכרון, בדיקות Etchash וכרייה משלו, ומשאיר את הקוד של Reth ללא שינוי. הוא מוצע ברישיונות Apache 2.0 ו-MIT.

הפרויקט מכנה אותו קוד חדש שיש להתייחס אליו כניסיוני. הגרסה הראשונה, v0.1.0, יצאה ב-2026-12-31 עם קבצים בינאריים ל-Linux ולמחשבי Mac עם שבב של Apple. לבנייה מהמקור נדרש Rust 1.100 ומעלה. אין בו snap sync. צומת מריץ מחדש את השרשרת מהג'נסיס או מתחיל מ-snapshot שהפרויקט מפרסם באמצעות `retc download`.

כורים מתחברים דרך `eth_getWork` ו-`eth_submitWork`. הכללים של Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) נמצאים בענף `forks/wasp`. הפקודות נמצאות ב[דף PQAI](/pqai/#retc).
