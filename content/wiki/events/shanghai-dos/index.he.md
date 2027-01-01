---
title: מתקפות ה-DoS של שנגחאי מגיעות אל ETC
summary: מ-2016-09-22 עסקאות ספאם שניצלו opcodes מתומחרים בחסר כגון EXTCODESIZE האטו את Ethereum, ואחר כך את ETC, עד ש-ETC תמחר אותם מחדש בפיצול הקשה הראשון שלו ב-2016-10-25.
translation: machine
caption: ספאם על opcodes זולים תוקע צמתים בשתי השרשראות.
---

ב-2016-09-22 אמר [[jeffrey-wilcke]] מקרן Ethereum לכורים "הרשת נמצאת תחת מתקפה". עסקאות המתקפה קראו ל-opcode EXTCODESIZE כ-50,000 פעמים בכל בלוק. הוא עלה מעט גז אבל אילץ צמתים לקרוא מצב מהדיסק, כך שעיבוד חלק מהבלוקים ארך זמן רב ([קרן Ethereum](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] כתב שהמתקפות החלו בסביבות כנס המפתחים בשנגחאי ונמשכו שבועות, תוך שימוש בהוראות מתומחרות בחסר כגון EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL ו-SUICIDE, ושבסופו של דבר ETC הותקף באותה דרך ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] כתב ב-2016-10-17 שבשבוע שחלף שתי הרשתות נעשו "כמעט בלתי שמישות". הסנכרון האט ונעצר, עסקאות תקינות המתינו זמן רב לבלוק, וצמתים מלאים של Parity ושל Geth קרסו. תיקונים בלקוחות יכלו "לעשות רק עד גבול מסוים", ולכן ETC נזקק לפיצול קשה כדי לתמחר מחדש את הפעולות, בעוד Ethereum בחרה בבלוק 2,463,000 לפיצול שלה, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

הפיצול של ETC, [[gas-reprice]], עלה לאוויר בבלוק 2,500,000, שנכרה ב-2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). בלוג הפרויקט דיווח שלא אירע פיצול רשת ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
