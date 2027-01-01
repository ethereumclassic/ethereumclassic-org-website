---
title: مكالمة المطورين الأساسيين 14 تحيل MESS إلى الاختبار
summary: في 2020-09-25 نقلت مكالمة المطورين الأساسيين 14 مقترح ECBP-1100 (MESS) إلى حالة active مع كتلة اختبار على Mordor، فيما جرى تخطي PirlGuard و VeriBlock ونوقش التعدين المدمج مع Bitcoin ونقاط التحقق.
aliases: [مكالمة المطورين الأساسيين 14]
caption: MESS يذهب إلى Mordor بعد أسابيع من مكالمات الدفاع ضد الهجمات.
translation: machine
---

بعد هجمات أغسطس 2020 (ومنها [[attack-2020-08-c]]) عقد المطورون الأساسيون سلسلة من المكالمات. تضمن جدول أعمال مكالمة الخزينة في 2020-08-13 مقترح الخزينة المقدم من IOHK ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). وتناولت مكالمتا 2020-08-20 و2020-08-28 تغيير خوارزمية التعدين ومقترحات أخرى بشأن هجمات 51%. وفي 2020-08-28 رُفض RandomX، ونُقل مقترحا Keccak256 و SHA3 إلى مرحلة النداء الأخير، وجرى تخطي نقاط التحقق ([[ecip-1097]]) لأن IOHK لم تحضر ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). وقدمت [[etc-labs]] خطتها الخاصة القائمة على التعدين الدفاعي و"نظام تحكيم للنهائية" يسمى Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

وانعقدت المكالمة 14 في الساعة 16:00 UTC من 2020-09-25. ونشر [[talha-cross]] الملاحظات.

> عُرض ECBP 1100 على شبكة الاختبار "messnet"، وينتقل إلى "active" مع رقم كتلة على mordor للاختبار، ويتوقف قرار الشبكة الرئيسية على تقدم شبكة الاختبار، ولا رقم كتلة على الشبكة الرئيسية بعد

أما PirlGuard ([[ecip-1092]]) "فجرى تخطيه، إذ لم يتحدث أحد لصالحه". وأُرجئ VeriBlock ([[ecip-1094]]) إلى حين عرض تقديمي في الأسبوع التالي. ونوقش التعدين المدمج مع Bitcoin ([[ecip-1096]]). وأما نقاط التحقق فـ "تتطلب إما انقسامًا صلبًا أو اختياريًا انقسامًا لينًا، وسيتعين علينا اختيار أطراف موثوقة للجنة" ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). وبقي [[ecip-1099]] في مرحلة النداء الأخير بأرقام كتل جديدة ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). ووصل MESS إلى الشبكة الرئيسية في 2020-10-11 ([[mess-on]]).
