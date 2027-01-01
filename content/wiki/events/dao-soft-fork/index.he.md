---
title: הפיצול הרך של ה-DAO מוצע ונזנח
summary: ב-2016-06-24 אפשרו Geth 1.4.8 ו-Parity 1.2.0 לכורים להצביע על פיצול רך שיקפיא את כספי ה-DAO, ולאחר שפגם מניעת שירות נחשף ב-2016-06-28 נכשלה ההצבעה בבלוק 1,800,000.
caption: הכורים מצביעים על הקפאת כספי ה-DAO, ואז זונחים אותה בגלל פגם DoS.
translation: machine
---

ב-2016-06-24 הכריז Péter Szilágyi על Geth 1.4.8, בשם הקוד "DAO Wars", ואמר ש-Parity 1.2.0 כוללת מנגנון דומה. כורים שהפעילו את Geth עם `--dao-soft-fork` הורידו את מגבלות הגז של הבלוק "לעבר Pi מיליון", והשאר שמרו עליהן ב-4.7 מיליון. אם לבלוק המכריע 1800000 הייתה מגבלת גז של 4M או פחות, תוכנות לקוח מעודכנות היו חוסמות עסקאות DAO המשחררות כספים, עבור כל ה-DAO, ומותירות כמה חשבונות ברשימה לבנה כדי להשיב אותם ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). ‏Coinfox ציטטה משתמש ב-Reddit שאמר "לא נראה שאפשרי שהדבר הזה נבדק כראוי" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

ב-2016-06-28 הציגו Tjaden Hess, ‏River Keefer ו-Emin Gün Sirer וקטור של מניעת שירות. תחת הפיצול, עסקאות הנוגעות ב-DAO "ייכשלו בביצוע אך לא ייגבה גז" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). באותו יום הורתה הודעת אבטחה מאת Felix Lange לכורים להריץ את geth 1.4.7, או את 1.4.8 ללא הדגל ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). לבלוק 1,800,000, שנכרה ב-2016-06-30 16:38 UTC, יש מגבלת גז של 4,712,388, ולכן הפיצול לא הופעל ([Blockscout](https://etc.blockscout.com/block/1800000)).

ציר הזמן של ethereumclassic.org אומר שהכורים "החליטו במהירות לא להשתמש בו", וכך נותר "Hard Fork שנוי במחלוקת" כאפשרות היחידה ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). זה הפך ל-[[dao-fork]].
