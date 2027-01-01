---
summary: שדרוג ETC מ-2019-09-12 בבלוק 8,772,000, שהוסיף את השינויים של Spurious Dragon ושל Byzantium, ביניהם REVERT, STATICCALL וקודי סטטוס בקבלות.
caption: מביא את שינויי ה-EVM של Byzantium.
translation: machine
---

Atlantis הביא אל Ethereum Classic את השינויים של Spurious Dragon ושל Byzantium מ-Ethereum שטרם אומצו. הוא הופעל בבלוק 8,772,000 ב-2019-09-12, כפי שהוגדר ב-[[ecip-1054]] מאת meowsbits.

הוא הפעיל עשרה EIP. מ-Spurious Dragon הגיעו ניקוי עץ המצב (EIP-161) ומגבלת גודל קוד החוזה (EIP-170). מ-Byzantium הגיעו קודי הפעולה `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` ו-`STATICCALL`, החוזים המקומפלים מראש ל-`alt_bn128` ולחזקה מודולרית, קודי סטטוס של עסקאות בקבלות (EIP-658) והתאמת קושי שמביאה בחשבון בלוקים דודים (EIP-100).

התכונות של Constantinople הושארו בחוץ במכוון, כדי שאפשר יהיה לבדוק את השינויים האלה בנפרד. הן הגיעו אחר כך ב-[[agharta]]. לפני הרשת הראשית, Atlantis רץ ב-[[kensington|Kensington]] בבלוק 100, ב[[kotti]] בבלוק 716,617 וב-[[morden|Morden Classic]] בבלוק 4,729,274, ביוני וביולי 2019.

ההכרזה: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
