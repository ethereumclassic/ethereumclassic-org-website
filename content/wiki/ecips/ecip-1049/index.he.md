---
title: החלפת אלגוריתם הוכחת העבודה של ETC ל-Keccak256
summary: הציע להחליף את הוכחת העבודה Etchash של ETC ב-Keccak-256 ללא DAG. נדון מ-2019, ונמשך ב-2022-05-20 בלי שהושג קונצנזוס.
translation: machine
---

ECIP-1049 נפתח בינואר 2019 בידי Alexander Tsankov, אחרי מתקפות 51% של אותו חודש. Bob Summerwill רשום כמחבר שותף. ההצעה הייתה מחליפה את Ethash, ובהמשך את Etchash, ב-Keccak-256 ללא DAG. הטקסט טוען שאלגוריתם נפרד יבנה בסיס כרייה ייעודי ל-ETC, שיהיה קשה יותר להביא כוח גיבוב שכור מ-Ethereum, ושחוזים יוכלו לאמת כותרות בלוקים באמצעות `keccak256` שכבר יש להם.

ההצעה עוררה ויכוח בן שנים, ובכלל זה [שיחת Core Devs ב-2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill משך אותה ב-[PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), שמוזג ב-2022-05-20, בנימוק שאין עבודה פעילה, אין קונצנזוס ברור, וחלון ההזדמנויות שלפני המעבר של Ethereum להוכחת סיכון הוחמץ. [[ecip-1095]], גרסת SHA3-256 רגילה מ-2020, מציין שהוא מחליף את ECIP-1049.
