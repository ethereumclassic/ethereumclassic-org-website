---
summary: לקוח ETC ב-Go מאת Diego LL, שעוקב אחרי go-ethereum המקורי ומוסיף תמיכה מובנית ברשת הראשית של ETC‏ (--classic) וב-Mordor.
translation: machine
---

Getc, קיצור של Go Ethereum Classic, הוא פיצול (fork) של [go-ethereum](https://github.com/ethereum/go-ethereum) שעוקב אחרי הגרסאות העדכניות שלו ומוסיף את הכללים של Ethereum Classic ושל Mordor. ‏[[diego-ll]] מתחזק אותו, וגם את [[core-geth]], שמבוסס על go-ethereum ישן יותר. גרסאות Classic Geth של 2016 עד 2019 הגיעו מפיצול קודם ונפרד.

גרסה v1.17.12-etc.1 שוחררה ב-2026-12-23 ל-Linux, ל-macOS ול-Windows. היא מכוונת למגבלת גז בלוק של 8 מיליון בעת כרייה ומוסיפה את ה-API‏ `trace_`. כללי הקונצנזוס לא השתנו.

הוא פותח תיקיית נתונים ש-Core-Geth יצר עם הגדרות ברירת המחדל שלו בלי סנכרון חדש, אבל ההפעלה הראשונה שלו משכתבת את ההגדרות השמורות, ולכן גבו את התיקייה קודם. הגדירו `--datadir`, משום שתיקיית ברירת המחדל היא זו שבה משתמש Geth הרגיל. הכללים של Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) נמצאים בענף `forks/wasp` ועדיין לא בשום גרסה. הפקודות נמצאות ב[דף PQAI](/pqai/#geth-classic).
