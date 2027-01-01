---
title: מדריך חומרת כרייה
summary: חומרה לכריית ETC עם Etchash, גרסת ה-ECIP-1099 של Ethash, כולל זיכרון כרטיסי מסך וה-DAG, ומכונות ASIC שתומכות ב-Etchash.
translation: machine
---

Ethereum Classic נכרה בחומרה ובתוכנות שכרו את Ethereum עד שעבר להוכחת סיכון ב-2022-09-15. כדי להתחיל, כוונו אותן אל [בריכת כרייה](/mining-pools/) שתומכת ב-Ethereum Classic.

## Etchash

אלגוריתם הכרייה של Ethereum Classic הוא Ethash של Ethereum עם שינוי קטן אחד. בסוף 2020, במסגרת [שדרוג Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC יישם את [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), שהפך את Ethash למה שנודע בשם Etchash.

ה-DAG הוא מערך הנתונים שכורה מחזיק בזיכרון, והוא גדל עם השרשרת. ב-2020 ה-DAG של Ethereum עבר את ה-4 GB, וכרטיסי מסך עם 4 GB זיכרון כבר לא יכלו לכרות ETH. Ethereum Classic עשה את השינוי כדי שהכרטיסים האלה יוכלו להמשיך לכרות ETC עוד כמה שנים.

## דרישות חומרה

יש שני סוגים עיקריים של חומרה שאפשר להשתמש בהם כדי לכרות Ethereum Classic ברווח.

### כרטיסי מסך

כרטיסי המסך הטובים ביותר לכריית Ethereum Classic הם אלה שצורכים הכי פחות חשמל ביחס לקצב הגיבוב שלהם. כרטיס צריך גם יותר זיכרון מגודל ה-DAG, שעמד על 4.34 GB ב-2026-10-27, ולכן כרטיסים עם 4 GB כבר לא עובדים. לפני שבוחרים כרטיס מסך, חפשו ביקורות על כריית Etchash. אפשר לחפש ברשת "Best GPUs for mining Ethereum Classic in [current year]" כדי לקבל הצעות, ולבקר ב-[[whattomine|WhatToMine]] ([רשימת המטבעות לכרטיסי מסך](https://whattomine.com/coins?e4g=true)) למידע נוסף.

### מכונות ASIC

ASIC, או Application Specific Integrated Circuits, הם שבבים שמיוצרים במיוחד ומתוכננים, כמו שהשם מרמז, לכרות אלגוריתם מסוים אחד בלבד. במקור, בגלל דרישות הזיכרון הכבדות של ה-DAG, Ethash היה עמיד למדי בפני ASIC, אבל עם הזמן, כמו בכל אלגוריתם רווחי, נוצר תמריץ גדול לבנות ASIC ל-Ethash, והם אכן הגיעו לשוק.

יש מגוון של מכונות כרייה ASIC ל-Ethereum Classic, ואפשר למצוא אותן בחיפוש ברשת "Ethash ASIC Miners". בדקו במפרט של היצרן אם המכונה תומכת ב-Etchash.

## תמיכה

לעזרה והכוונה נוספת מכורים אחרים בקהילת ETC, אפשר לפנות בערוץ #mining ב-[Discord](/channels/).

## גודל ה-DAG ב-2026

[[ecip-1099]] הכפיל את אורך העידן מ-30,000 ל-60,000 בלוקים בבלוק 11,700,000 בשדרוג [[thanos]], וכך חצה את ה-DAG והאט את הצמיחה שלו. ההצעה צפתה שכרטיסים של 4 GB ימשיכו לכרות עוד שלוש שנים. ב-2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator) העריך את ה-DAG של Etchash ב-4.34 GB בעידן 427. לפי ההערכה שלו, ה-DAG יעבור את ה-6 GB ב-2032-04-09.
