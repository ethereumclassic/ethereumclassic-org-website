---
title: OpenEthereum ו-Multi-Geth מפסיקים לתמוך ב-ETC
summary: ב-2020-07-16 מיזג OpenEthereum בקשת משיכה להסרת Ethereum Classic, ו-Multi-Geth הסיר אותה ב-2020-07-31, כך ש-Core-Geth ו-Besu נותרו הלקוחות שיכלו לעקוב אחרי פיצולים עתידיים של ETC.
translation: machine
caption: שני לקוחות שהריצו את רוב צומתי ETC עוזבים את השרשרת.
---

vorot93, מפתח ב-OpenEthereum, פתח את בקשת המשיכה "Remove Ethereum Classic" ב-2020-07-15, תוך ציון "פרסום שלילי מתמשך מצד בעלי עניין ב-ETC", וסיים ב"אולי הגיע הזמן לגירושין". [[wei-tang]] אישר אותה באותו יום, והוסיף שהתמיכה ב-ETC ב-Multi-Geth "גם היא בתהליך הוצאה משימוש". Georgi87 אישר אותה כדי ש-Gnosis תוכל "למקד את מאמצי הפיתוח שלנו ברשת הראשית של Ethereum", והיא מוזגה ב-16:54 UTC ב-2020-07-16. [[bob-summerwill]] השיב שבסיס הקוד "עדיין בשימוש אצל כמעט 50% ממשתמשי הקצה ב-ETC" ושה-Cooperative ימליץ על [[core-geth]] ועל Hyperledger Besu ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)). OpenEthereum הודיע על כך ב-X ב-2020-07-21 ([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626)).

CoinDesk מנה 615 צומתי ETC, מהם 294 על OpenEthereum ו-131 על Multi-Geth, כך ש-425 לא יעקבו אחרי פיצולים עתידיים. ל-Besu היו שלושה ול-Core-Geth 187 ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)). Multi-Geth v1.9.18 הסיר את ETC ב-2020-07-31, בטענה ש-Ethereum Classic "שברה את עקרון הליבה שלה" של אי-שינוי ב-Phoenix, ובהצבעה על "רעילות קהילתית מופרזת" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)). [[attack-2020-08-a]] החלה באותו יום. OpenEthereum v3.1.0 הסיר את Classic מהקוד שלו ב-2020-11-03 ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)).
