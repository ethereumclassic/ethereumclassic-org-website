---
title: استنزاف The DAO
summary: خلل إعادة الدخول يتيح لمهاجم نقل نحو 3.6 مليون ETH من The DAO إلى DAO فرعية.
aliases: [اختراق DAO]
caption: ثغرة إعادة الدخول تنقل نحو 3.6 مليون ETH (وETC) خارج The DAO.
location: عبر الإنترنت
translation: machine
---

في 2016-06-17، وابتداءً من الكتلة 1718497، استدعى مهاجم دالة الفصل (split) في The DAO استدعاءً متكررًا من داخلها وجمع الإيثر مرات كثيرة في كل معاملة. وانتقل نحو 3.6 مليون ETH، أي ما يقارب ثلث الإيثر في The DAO، إلى DAO فرعية على العنوان `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

وقد أقفلت قواعد DAO الفرعية الأموال لنحو 27 يومًا. واقترح منشور مؤسسة Ethereum في اليوم نفسه انقسامًا لينًا لمنع عمليات السحب، "with NO ROLLBACK" ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). وأطاح خلل لحجب الخدمة بالانقسام اللين، فأصدرت المؤسسة بدلًا منه انقسامًا صلبًا، وهو [[dao-fork]] عند الكتلة 1,920,000 في 2016-07-20. أما السلسلة التي لم تعتمده فاستمرت باسم Ethereum Classic.
