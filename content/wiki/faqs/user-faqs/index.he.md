---
title: שאלות נפוצות למשתמשים
summary: שאלות נפוצות למי שמחפש עזרה בשימוש היומיומי ב-Ethereum Classic.
translation: machine
---

> לא מצאתם כאן תשובה לשאלה שלכם? נסו לשאול בשרת ה-[discord](/channels/) של קהילת ETC.

אם אתם רוצים לשלוח ולקבל ETC, להשתמש באחת האפליקציות שנפרסו ל-Ethereum Classic, או שאתם חוששים לגבי שימוש בטוח בו, הדף הזה בשבילכם.

## האם אפשר להשתמש ב-Ethereum Classic (ETC) באותה דרך כמו ב-Ethereum (ETH)? {#can-i-use-etc-like-eth}

כן, מבחינת משתמש הקצה Ethereum Classic עובד כמעט בדיוק כמו Ethereum. צריך רק לוודא שהארנק, האפליקציה, הבורסה או השירות שאתם משתמשים בו תומכים ב-Classic.

מכיוון ש-Ethereum Classic דומה מאוד ל-Ethereum מבחינה טכנולוגית, הוא חולק איתו גוף ידע של מדריכי משתמש, הדרכות והסברים שמתאימים לשתי השרשראות, ולכן מומלץ מאוד לקרוא את [מדריכי הקהילה ב-Ethereum.org](https://ethereum.org/en/learn/).

אפשר גם להשתמש ב-MetaMask עם Ethereum Classic.

## איך משתמשים ב-ETC עם MetaMask? {#how-do-i-use-etc-with-metamask}

אפשר להוסיף את Ethereum Classic ל-MetaMask מהאתר [ChainList.org](https://chainlist.org/chain/61). אם רוצים להגדיר את MetaMask ידנית לעבוד עם צומת RPC מותאם של Ethereum Classic, אפשר לעיין במדריך [MetaMask](/using-metamask-with-etc/).

## למה אני לא רואה את ה-ETC שלי כשאני משתמש בארנק חומרה עם MetaMask? {#hardware-wallet-etc-missing-in-metamask}

יש ב-MetaMask [בעיה ידועה](https://github.com/MetaMask/metamask-extension/issues/16272), פתוחה מאז 2022-10-25, שבגללה הוא לא מזהה ETC שנוצר עם Ledger Live (ועם כמה ארנקי חומרה אחרים). אפשר לעקוף אותה בשליחת ה-ETC מ-Ledger Live לארנק ה-MetaMask שהגדרתם עם אותו מכשיר.

## שלחתי בטעות ETC לכתובת ה-ETH שלי, איך אפשר לשחזר אותו? {#recover-etc-sent-to-an-eth-address}

שלב 1, אל תדאגו. כל עוד שלחתם אותו לחשבון שאתם שולטים בו או שיצרתם, סביר שתוכלו לשחזר את הכספים.

יש שיטות שחזור שונות לפי התוכנה או הבורסה שאתם משתמשים בהן, ולכן אי אפשר לפרט את כולן כאן. חפשו ברשת "[service name] recover lost ETC". ייתכן שתצטרכו לפנות לנציג תמיכה של השירות שאתם משתמשים בו.

לדוגמה, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-)

## למה העסקה שלי נכשלת ב-MetaMask? {#why-is-my-metamask-transaction-failing}

כדי למנוע יצירה של אותה עסקה כמה פעמים, כל עסקה ב-Ethereum Classic כוללת מספר שנקרא nonce, שעולה באחד בכל פעם ששולחים עסקה.

לפעמים, בעיקר כששולחים עסקה עם עמלת גז נמוכה, העסקה נתקעת ב-mempool. אז MetaMask עלול לקבוע nonce שגוי לעסקאות הבאות.

אפשר לאלץ את MetaMask להשתמש ב-nonce הנכון. בודקים ב-[Blockscout](https://etc.blockscout.com/) את ה-nonce של העסקה המוצלחת האחרונה, מוסיפים לו 1, ו[מגדירים את ה-nonce ידנית ב-MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). שדה ה-nonce המותאם כבוי כברירת מחדל, ובדף של MetaMask מוסבר איך להפעיל אותו.

## איך אפשר לראות את העסקאות שלי ב-Ethereum Classic? {#how-to-view-my-transactions}

סייר הבלוקים הפופולרי והמלא ביותר של Ethereum Classic הוא [Blockscout](https://etc.blockscout.com/), אבל יש גם כמה חלופות במדור [סיירי הבלוקים](/explorers/).

::see-also{ids="blockscout"}

## איך אפשר להשיג ETC? {#how-can-i-get-etc}

Ethereum Classic רשום כמעט בכל [בורסת](/exchanges/) מטבעות קריפטוגרפיים גדולה, ושם אפשר לקנות ETC במטבע פיאט או להחליף אליו מטבעות קריפטוגרפיים אחרים.

אם יש לכם כרטיס מסך מודרני למדי, אפשר גם [לכרות](/mining/) אותו בעצמכם.

## באיזה ארנק אתם ממליצים להשתמש עם Ethereum Classic? {#which-wallet-to-use}

יש הרבה סוגי ארנקים, לפי השימוש שלכם. מידע נוסף נמצא במדור [הארנקים](/wallets/).

## אילו אפליקציות רצות ברשת Ethereum Classic? {#what-apps-run-on-etc}

הכול, מבורסות ריכוזיות, DEX, DeFi ו-NFT ועד גשרים בין שרשראות ועוד. אפשר לקרוא עוד במדור [השירותים](/services/).

## האם יש DeFi ב-Ethereum Classic? {#does-ethereum-classic-have-defi}

כן. על Ethereum Classic קיימת מערכת קטנה אבל צומחת של פיננסים מבוזרים, ועדכונים אפשר למצוא בקטגוריית האפליקציות [פיננסים](/apps/).

## האם אפשר לעשות סטייקינג ל-ETC שלי? {#can-i-stake-my-etc}

לא, לפחות לא כמו בבלוקצ'יין של הוכחת סיכון. ETC הוא בלוקצ'יין של הוכחת עבודה, ולכן כדי לאבטח את הרשת אפשר רק לכרות, לא לעשות סטייקינג.

ייתכן שיש [פרוטוקולי הלוואות](/apps/) שמאפשרים להלוות את ה-ETC שלכם תמורת תשואה, אבל הם לא חלק מהפרוטוקול של Ethereum Classic עצמו, והם כרוכים בסיכון צד נגדי.

## שמעתי ש-Ethereum Classic עבר מתקפת 51%. האם בטוח להשתמש בו? {#is-etc-safe-after-51-attacks}

ב-2020 היה ל-Ethereum Classic קצב גיבוב נמוך במיוחד מבחינה היסטורית, וזה הוביל לסדרה של מתקפות 51%. ההערכה היא שהתוקפים שכרו כוח גיבוב ותקפו בורסות במתקפות הוצאה כפולה, והבורסות הפסידו בסך הכול כ-$10m ב-ETC.

בתגובה, הלקוחות של Ethereum Classic והמערכת הרחבה הטמיעו מאז כמה אמצעי נגד, כמו זמני אישור ארוכים יותר בבורסות, ECIP-1099 ו-MESS. מאז שאמצעי הנגד האלה פועלים, לא היו עוד מתקפות 51%.

יתרה מזאת, מאז המעבר של Ethereum להוכחת סיכון ב-2022, ETC הפך לשרשרת הגדולה ביותר שאפשר לכרות בכרטיסי מסך, וקצב הגיבוב שלו עלה פי 50 עד פי 100 מאז מתקפת ה-51% האחרונה. בגלל זה מאוד לא סביר שיש מאגר של כוח גיבוב שאפשר לשכור כדי לבצע עוד מתקפת 51%, וגם אם היה, העלות הייתה גבוהה מדי בלי שום הבטחה להצלחה.

כמו בכל בלוקצ'יין של הוכחת עבודה, האפשרות למתקפות 51% היא חלק הכרחי מתכנון הפרוטוקול. ככל שעובר הזמן ו-Ethereum Classic ממשיך לא להיות מותקף כך, בעלי העניין יכולים להיות בטוחים יותר ויותר שמתקפות 51% הן נחלת העבר.

בכל מקרה, אין היגיון כלכלי בכך שתוקפי 51% יתמקדו במחזיקים קטנים, והם גם לא יכולים "לגנוב" את ה-ETC שלכם. בדרך כלל הם תוקפים בורסות בהוצאה כפולה של משיכות. היסטורית, הבורסות הצליחו לספוג את המתקפות הקטנות יחסית האלה, והטמיעו אמצעי נגד כמו שתואר.

MESS כבר לא פעיל כברירת מחדל. [[ecip-1110]] כיבה אותו ב-Core-Geth בשדרוג [[spiral]], בבלוק 19,250,000 ב-2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## למה הפקדת ETC לוקחת כל כך הרבה זמן? {#how-many-confirmations}

אחרי מתקפות ה-51% של 2020, כמה בורסות קבעו זמני הפקדה ארוכים ל-Ethereum Classic, וב-2020-08-08 העלתה Coinbase את זמן האישור של ETC לכשבועיים. המתנה ארוכה מגינה על הבורסה מפני הוצאה כפולה, אבל המשתמשים מחכים יותר זמן עד שההפקדה נזקפת לזכותם.

קצב הגיבוב של ETC עלה פי 50 עד פי 100 מאז המתקפות האלה, וזה מאפשר לבורסות לדרוש פחות אישורים.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## מה זה בלוקצ'יין? {#what-is-a-blockchain}

בלוקצ'יין הוא סוג מיוחד של מסד נתונים מבוזר. התכונה החשובה ביותר של בלוקצ'יינים היא שאף אחד לא שולט בהם! אין גורם אחד שכולם צריכים לסמוך עליו שינהל אותו, ולכן אומרים שהם לא דורשים אמון. המשתמשים מגישים משימות ב*עסקאות*, שמקובצות ל*בלוקים*, והבלוקים מקושרים זה לזה ויוצרים *שרשראות*.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## מה זה Ether? {#what-is-ether}

Ether הוא המטבע הקריפטוגרפי המקומי של Ethereum Classic, והוא נסחר בבורסות תחת הסימול ETC. Ether חדש נוצר כתגמול לכורים, שמאמתים את העסקאות והחישובים שרצים ב-EVM של Ethereum Classic.

Ether ו-ETC הם שמות למטבע הקריפטוגרפי המקומי שמשמש לתשלום על משימות כמו התקנת חוזים חכמים חדשים.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## מה זה גז? {#what-is-gas}

גז הוא היחידה שמודדת את עבודת החישוב שעסקה צריכה, למשל פריסה של חוזה חכם. כל עסקה משלמת על הגז שלה ב-ETC, וזה מרתיע ספאם ומחלק את משאבי הרשת.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
