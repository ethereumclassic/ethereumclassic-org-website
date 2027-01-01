---
title: הרצת devnet מקומי
summary: איך להריץ שרשרת Ethereum Classic פרטית במחשב שלכם בזמן פיתוח, עם Core-Geth ו-genesis של ETC, או עם Anvil ו-Hardhat בהגדרת כללי Shanghai שתואמים לשדרוג Spiral של הרשת הראשית.
translation: machine
---

devnet היא שרשרת שרצה רק במחשב שלכם. בלוקים מגיעים מהר ככל שתרצו, חשבונות מתחילים עם כמה ETC של בדיקה שתיתנו להם, ואפשר למחוק את כל השרשרת ולהתחיל מחדש. השתמשו בה בזמן כתיבה ובדיקה של חוזים, ואז עברו אל רשת הבדיקה הציבורית [[mordor|Mordor]] לפני שחרור לרשת הראשית.

הדבר האחד שחשוב להקפיד עליו הוא מערך הכללים. devnet שמריצה כללים של Ethereum חדשים מאלה של ETC תקבל קוד שהרשת הראשית דוחה. בדקנו את ההגדרות שלהלן ב-2026-11-23.

## אילו כללים הרשת הראשית מריצה

הרשת הראשית של ETC נמצאת ב-[[spiral]], [[ecip-1109]], שהופעל בבלוק 19,250,000 ב-2024-02-05. Spiral הביא את שינויי הביצוע של שדרוג Shanghai של Ethereum, ביניהם קוד הפעולה `PUSH0`, והשאיר בחוץ את `PREVRANDAO` (EIP-4399) ואת המשיכות (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). השדרוג החדש ביותר ברשימת שדרוגי הרשת הוא Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] הוא עדיין טיוטה ללא בלוק הפעלה.

ETC מעולם לא אימץ את שוק העמלות של EIP-1559. [[mystique]] השאיר בחוץ את EIP-1559 ואת קוד הפעולה `BASEFEE` (EIP-3198) משום שהם מתנגשים עם המדיניות המוניטרית של ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). חוזה שקורא את `block.basefee` נכשל ב-ETC.

לכן ההגדרה הקרובה ביותר של Ethereum היא Shanghai, ללא עמלת הבסיס. קמפלו עם יעד ה-EVM של Shanghai. המהדר של Solidity ו-Foundry מכוונים כברירת מחדל ליעדים חדשים יותר (כיום Osaka ו-Prague), שקודי הפעולה `MCOPY`, `TSTORE` ו-`TLOAD` שלהם אינם קיימים ב-ETC ([תיעוד Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [תיעוד Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth עם genesis של ETC

[[core-geth]] היא תוכנת הלקוח שפועלת בדיוק לפי הכללים של ETC, ולכן שרשרת Core-Geth פרטית היא ה-devnet הנאמנה ביותר. שני מצבי הפיתוח המובנים שלה אינם תואמים לרשת הראשית. בגרסה v1.12.23, `geth --dev` מפעיל שרשרת הוכחת סמכות עם כללי Shanghai של Ethereum שאחרי The Merge, כולל עמלת בסיס, ו-`geth --dev.pow` מפעיל שרשרת הוכחת עבודה עם כללים בסגנון ETC שנעצרים ב-Istanbul, ולכן הוא דוחה את `PUSH0`. לאף אחד מהם אין מצב של הרשת הראשית של ETC. לשרשרת מקובץ genesis משלכם יש.

שמרו את זה בשם `etc-dev.json`. הקובץ מפעיל את כל שדרוגי ETC עד Spiral בבלוק 0, משלם את תגמול הבלוק של ETC ומממן חשבון אחד ב-1,000 ETC של בדיקה. הכתובת היא חשבון הבדיקה הראשון בברירת המחדל של Foundry ושל Hardhat, כך שהכלים שלהם כבר מחזיקים במפתח שלו.

```json
{
  "config": {
    "chainId": 1337,
    "eip2FBlock": 0, "eip7FBlock": 0, "eip150Block": 0, "eip155Block": 0,
    "eip160Block": 0, "eip161FBlock": 0, "eip170FBlock": 0,
    "eip100FBlock": 0, "eip140FBlock": 0, "eip198FBlock": 0, "eip211FBlock": 0,
    "eip212FBlock": 0, "eip213FBlock": 0, "eip214FBlock": 0, "eip658FBlock": 0,
    "eip145FBlock": 0, "eip1014FBlock": 0, "eip1052FBlock": 0,
    "eip152FBlock": 0, "eip1108FBlock": 0, "eip1344FBlock": 0, "eip1884FBlock": 0,
    "eip2028FBlock": 0, "eip2200FBlock": 0,
    "eip2565FBlock": 0, "eip2718FBlock": 0, "eip2929FBlock": 0, "eip2930FBlock": 0,
    "eip3541FBlock": 0, "eip3529FBlock": 0,
    "eip3651FBlock": 0, "eip3855FBlock": 0, "eip3860FBlock": 0, "eip6049FBlock": 0,
    "ecip1017FBlock": 0, "ecip1017EraRounds": 5000000,
    "ecip1099FBlock": 0,
    "disposalBlock": 0,
    "ethash": {}
  },
  "nonce": "0x0000000000000042",
  "timestamp": "0x0",
  "extraData": "0x",
  "gasLimit": "0x1c9c380",
  "difficulty": "0x1",
  "mixHash": "0x0000000000000000000000000000000000000000000000000000000000000000",
  "coinbase": "0x0000000000000000000000000000000000000000",
  "alloc": {
    "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266": { "balance": "0x3635c9adc5dea00000" }
  }
}
```

הגדרות הפיצול הן אלה שהפקודה `geth dumpgenesis --mordor` מדפיסה עבור Mordor, כשכל בלוק מוגדר ל-0. השאירו את מזהה הרשת מחוץ לקובץ והעבירו אותו בשורת הפקודה. כשמזהה רשת נמצא בתוך בלוק התצורה, v1.12.23 כתב את ה-genesis ואז קרס בהפעלה בכל פעם שניסינו.

כתבו את ה-genesis, ואז הפעילו את הצומת עם כרייה פעילה וללא עמיתים.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` מונע מהצומת לבדוק את הוכחת העבודה, וכך הבלוקים נשארים זולים. הכורה עדיין בונה מאגר נתונים של Ethash בגודל של כ-1 GB לפני הבלוק הראשון, ובמחשב שלנו בלוק 1 הגיע אחרי כדקה וחצי. לאחר מכן הצומת כרה בלוק כל כמה שניות ושילם 5 ETC ל-etherbase, התגמול של העידן הראשון של ETC. כוונו ארנק או כלי פריסה אל `http://127.0.0.1:8545` עם מזהה שרשרת 1337.

הרצנו את הפקודות האלה עם Core-Geth v1.12.23 ב-Linux ובדקנו את הכללים על ידי בחינת קודי פעולה. `PUSH0` עבד, ו-`BASEFEE`, `TLOAD`, `MCOPY` ו-`BLOBHASH` נדחו, כמו ברשת הראשית. [המדריך לרשת פרטית](https://etclabscore.github.io/core-geth/tutorials/private-network/) של Core-Geth עצמה מכסה מערכים של כמה צמתים ומשתמש בהגדרות פיצול בסגנון Ethereum.

## Anvil ו-Hardhat

סימולטורים מקומיים עולים בתוך שנייה ומתאפסים בין הרצות בדיקה, ולכן הם מתאימים לבדיקות יחידה. לאף אחד מהם אין מצב ETC, ולכן הגדירו את ה-hardfork ל-Shanghai ואת מזהה השרשרת ל-61.

```bash
anvil --hardfork shanghai --chain-id 61
```

הרצנו את זה עם Anvil 1.8.6. הוא דיווח על מזהה שרשרת 61 ודחה את קודי הפעולה של Cancun. בלי `--hardfork`, Anvil מריץ את הכללים העדכניים ביותר של Ethereum, שבהם `TLOAD` ו-`MCOPY` עובדים ([תיעוד Anvil](https://getfoundry.sh/anvil/reference/)). מזהה השרשרת משנה רק את מה שהצומת מדווח ואת אופן החתימה על עסקאות, לא את הכללים.

Hardhat מקבל את אותן שתי הגדרות בתצורת הרשת שלו. ה-hardfork שמוגדר בו כברירת מחדל הוא Osaka ב-Hardhat 3 ו-Prague ב-Hardhat 2 ([תצורת Hardhat](https://hardhat.org/docs/reference/configuration)). לקחנו את זה מהתיעוד ולא הרצנו אותו.

```js
// hardhat.config.js, Hardhat 3
export default {
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
      hardfork: "shanghai",
      chainId: 61,
    },
  },
  solidity: { version: "0.8.30", settings: { evmVersion: "shanghai" } },
};
```

שני הסימולטורים משאירים את EIP-1559 תחת Shanghai. בלוקים נושאים עמלת בסיס, `BASEFEE` עובד ועסקאות מסוג 2 מתקבלות, ואף אחד מאלה אינו נכון ב-ETC. בדיקה שעוברת כאן ונוגעת ב-`block.basefee` או בשדות EIP-1559 תיכשל ברשת הראשית. הריצו את אותן בדיקות מול ה-devnet של Core-Geth או מול Mordor לפני שאתם פורסים.

## Hyperledger Besu

Besu הריצה את ETC במשך שנים, אבל אף גרסה עדכנית לא עושה זאת. Besu 26.2.0 הסירה את ETC ואת Mordor, יחד עם כל פיצולי ה-Hard Fork של ETC ([הערות הגרסה](https://github.com/besu-eth/besu/releases/tag/26.2.0)), ו-26.8.1 הסירה את רשת ה-`dev` שלה ([הערות הגרסה](https://github.com/besu-eth/besu/releases/tag/26.8.1)). [[besu-etc-plugin|Besu ETC Plugin]] מחזיר ל-Besu את הרשת הראשית של ETC ואת Mordor ([README](https://github.com/besu-etc/besu-etc-plugin)) ואינו מתאר רשת פיתוח. ל-devnet של ETC השתמשו ב-Core-Geth.
