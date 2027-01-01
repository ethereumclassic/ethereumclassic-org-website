---
summary: תוסף שמוסיף ללקוח Nethermind תמיכה ברשת הראשית של ETC (שרשרת 61) וב-Mordor, ומופעל עם --config classic.
translation: machine
---

Netc הוא Nethermind ETC Plugin. הוא מלמד את [Nethermind](https://github.com/NethermindEth/nethermind), לקוח Ethereum שכתוב ב-C#‎, את הכללים של Ethereum Classic ושל Mordor. כל גרסה מגיעה כתוסף בלבד וכחבילה עם Nethermind ל-Linux, ל-macOS ול-Windows.

גרסה v2.3.0.2 שוחררה ב-2026-12-09, בנויה על Nethermind 2.3.0. היא מתקנת שתי שגיאות קונצנזוס ברשת הראשית של ETC, והערות הגרסה ממליצות על השדרוג לכל צומת ברשת הראשית. התצורות `classic` ו-`mordor` משתמשות ב-snap sync ומגישות JSON-RPC ב-127.0.0.1:8545.

כורים מתחברים דרך `eth_getWork` ו-`eth_submitWork`. הכללים של Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) נמצאים בענף `forks/wasp` ועדיין לא בשום גרסה. הפקודות נמצאות ב[דף PQAI](/pqai/#nethermind-etc-plugin).
