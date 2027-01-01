---
title: ה-DAO מרוקן
summary: באג של קריאה חוזרת (reentrancy) מאפשר לתוקף להעביר כ-3.6 מיליון ETH מה-DAO אל DAO בן.
caption: באג של קריאה חוזרת מעביר כ-3.6 מיליון ETH (ו-ETC) אל מחוץ ל-DAO.
translation: machine
---

ב-2016-06-17, החל מבלוק 1718497, תוקף קרא לפונקציית הפיצול של ה-DAO באופן רקורסיבי מתוך עצמה, ואסף ether פעמים רבות בכל עסקה. כ-3.6 מיליון ETH, בערך שליש מה-ether שהיה ב-DAO, עברו ל-DAO בן בכתובת `0x304a554a310c7e546dfe434669c62820b7d83490` ([ויקיפדיה](https://en.wikipedia.org/wiki/The_DAO)).

הכללים של ה-DAO הבן נעלו את הכספים לכ-27 ימים. הפוסט של קרן Ethereum מאותו יום הציע פיצול רך (soft fork) שיחסום משיכות, "with NO ROLLBACK" ([קרן Ethereum](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). פרצת מניעת שירות הפילה את הפיצול הרך, והקרן הוציאה במקומו פיצול קשה, [[dao-fork]] בבלוק 1,920,000 ב-2016-07-20. השרשרת שלא אימצה אותו המשיכה בתור Ethereum Classic.
