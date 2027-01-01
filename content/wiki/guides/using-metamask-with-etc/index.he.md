---
title: שימוש ב-MetaMask עם ETC
summary: איך מוסיפים את רשת Ethereum Classic (chain ID 61) ל-MetaMask דרך Chainlist או כרשת מותאמת אישית, ואז מחזיקים ETC ומשתמשים באפליקציות של ETC.
translation: machine
---

פתחו את רשימת הרשתות ב־MetaMask והוסיפו רשת מותאמת אישית. בחרו כתובת RPC פעילה לרשת הראשית ובדקו את הפרטים לפני השמירה. צילומי המסך משנת 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (אופציונלי): `ETC`
- Block Explorer URL (אופציונלי): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> המאמר הזה [נכתב בידי Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). להדרכות נוספות על Ethereum Classic, תיאוריה ומושגים במטבעות קריפטוגרפיים, בקרו ב-[etherplan.com](https://etherplan.com).

## שלב 1, התחברו ל-MetaMask

השלב הראשון הוא להתחבר כדי לפתוח את MetaMask.

![שלב 1](./01.png)

## שלב 2, המסך הראשי

תראו את המסך הראשי הרגיל שלכם. במקרה הזה רשת ברירת המחדל היא Ethereum (ETH), והחשבון שלכם יוצג כרגיל. כשתשתמשו ברשתות אחרות, הרשת האחרונה שהשתמשתם בה תוצג כברירת המחדל כשתפתחו את MetaMask.

במקרה שלי, Ethereum מוצג כרשת הראשונית, והיתרה בחשבון ה-ETH שלי `0x48c1...EfF3` היא אפס.

![שלב 2](./02.png)

## שלב 3, פתחו את התפריט הנפתח של הרשתות

השלב הבא הוא לפתוח את התפריט הנפתח של הרשתות. עושים את זה בלחיצה על הסרגל שבו מופיעה רשת ברירת המחדל.

כמו שרואים למעלה, רשימת הרשתות שמופיעה כברירת מחדל כוללת את ה-mainnet של Ethereum ואת רשתות הבדיקה הפופולריות ביותר שלו.

"Local Host 8545" הוא חיבור לצומת Ethereum, אם אתם מריצים צומת כזה במחשב שלכם.

"Custom RPC" היא האפשרות להוסיף רשתות מותאמות אישית, ובמקרה הזה את ETC.

"RPC" הוא קיצור של "remote procedure call", המונח לפרוטוקול שמכונות משתמשות בו כדי שתוכנות יקראו לתוכנות אחרות במכונות מרוחקות.

![שלב 3](./03.png)

## שלב 4, בחרו Custom RPC

השלב הבא הוא ללחוץ על "Custom RPC".

![שלב 4](./04.png)

## שלב 5, הטופס של הרשת החדשה

אחרי שבוחרים "Custom RPC" מופיע הטופס להוספת רשת. בראש הטופס יש הודעת אבטחה, ומתחתיה חמש אפשרויות עם שדות ריקים להזנת הרשת החדשה שתרצו להשתמש בה:

- Network Name, השם של הרשת שתרצו להוסיף.
- New RPC URL, כתובת URL של ה-RPC של הרשת שתרצו להוסיף.
- Chain ID, המזהה שמשמש לשליחה ולניתוב של עסקאות לרשת שתרצו להוסיף.
- Currency Symbol (אופציונלי), סמל המטבע של הרשת שתרצו להוסיף. למשל, "ETH" הוא הסמל של Ethereum, ו-"ETC" הוא הסמל של Ethereum Classic.
- Block Explorer URL (אופציונלי), ל-MetaMask יש קישורים לסיירי בלוקים לכל רשת, לבדיקת היסטוריית החשבון, עסקאות חדשות שנשלחו ויתרות, ולכן כאן מוסיפים סייר בלוקים לרשת שתרצו להוסיף.

![שלב 5](./05.png)

## שלב 6, הזינו את פרטי הרשת של Ethereum Classic

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (אופציונלי): `ETC`
- Block Explorer URL (אופציונלי): `https://etc.blockscout.com`

## שלב 7, Ethereum Classic בתפריט הנפתח של הרשתות

אחרי ש-ETC נוסף, תראו בתפריט הנפתח של הרשתות שהוא נוסף לרשימת הרשתות.

![שלב 7](./07.png)

## שלב 8, אפשר לראות את אותו חשבון, אבל ב-ETC

אם תעברו לחשבון שלכם, תשימו לב שהוא זהה לחשבון ה-ETH שלכם. במקרה שלי, זה אותו חשבון `0x48c1...EfF3`.

הסיבה היא ש-ETH ו-ETC משתמשים באותו פורמט חשבון, ולכן אפשר להשתמש בחשבונות של Ethereum גם ב-Ethereum Classic.

למעשה, אולי אתם זוכרים שהיתרה בחשבון ה-ETH שלי הייתה אפס, אבל עכשיו רואים באותו חשבון יתרה של 1 ETC, ב-Ethereum Classic. הסיבה היא ששלחתי 1 ETC לחשבון הזה ברשת Ethereum Classic לצורך ההדגמה.

שימו לב גם שרשת ETC היא עכשיו זו שמוצגת בסרגל הרשתות, והסמל "ETC" משמש עכשיו להצגת היתרה.

![שלב 8](./08.png)

## שלב 9, אפשר לחזור ל-Ethereum עם אותו חשבון

מכיוון ששתי הרשתות משתמשות באותו פורמט חשבון, אפשר לחזור ל-mainnet של Ethereum ולראות שוב את חשבון ה-ETH שלכם עם אותו מספר.

![שלב 9](./09.png)

## שלב 10, אפשר לחזור ל-Ethereum Classic עם אותו חשבון

כדי להשתמש ברשת ETC, פשוט בחרו שוב Ethereum Classic בתפריט הנפתח של הרשתות, ושם תראו שוב את יתרות ה-ETC שלכם.

![שלב 10](./10.png)

//

בהצלחה בהשקעה ובשימוש ב-ETC!

---

**Code is Law**

## פרטי הרשת העדכניים

צילומי המסך למעלה הם ממרץ 2021, ומאז התפריטים של MetaMask השתנו. דפי התמיכה של MetaMask מתארים היום שתי דרכים. האחת היא "Add a custom network" תחת Networks. השנייה היא לחבר את הארנק ב-Chainlist וללחוץ "Add Chain". MetaMask מציין שהוא לא מתחזק את הנתונים של Chainlist, ולכן בדקו את הפרטים לפני שאתם מאשרים. הרשומה של Ethereum Classic ב-Chainlist משתמשת ב-chain ID 61 (0x3d) ובסמל ETC, ומציינת את https://etc.blockscout.com כסייר Blockscout. הכתובת הישנה blockscout.com/etc/mainnet משלב 6 עברה לשם. רשתות שנוספו בתוסף לא מסתנכרנות ל-MetaMask Mobile, ולכן צריך להוסיף את ETC בכל מכשיר.
