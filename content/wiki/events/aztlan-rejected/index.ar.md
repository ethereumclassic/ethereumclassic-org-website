---
title: التخلي عن ترقية Aztlán
summary: في 2020-02-26 اتفقت مكالمة المطورين الأساسيين على رفض Aztlán وإصلاح Phoenix الخاص بها وترقيع لشبكة الاختبار بعد أن تركت مشكلات EIP-2200 شبكتَي الاختبار معطلتين، وعلى كتابة Phoenix من الصفر.
caption: أخطاء EIP-2200 تُسقط Aztlán وتبدأ Phoenix من جديد.
translation: machine
---

جلبت Aztlán ([[ecip-1061]]) مقترح EIP-2200 إلى ETC من دون EIP-1884، وفُعّلت على شبكتَي الاختبار [[mordor|Mordor]] و [[kotti|Kotti]]. ثم تراكمت الإصلاحات. ففي 2020-02-20 عرض [[meowsbits]] تسلسل الأحداث. استبدل [[ecip-1078]] بـ EIP-2200 كلًّا من EIP-1283 و EIP-1706، ورأى Greg أن EIP-2200 نُفِّذ خطأً في go-ethereum و Multi-Geth و Parity، فرُقِّعت برامج العملاء، وكان الإصلاح "سيعطّل Kotti و Mordor"، لذا اقترح [[ecip-1086]] استثناءً لشبكتَي الاختبار ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> وهكذا، لا أحد يعرف الآن على وجه اليقين ما الذي كان يُفترض أن يفعله EIP2200 أصلًا

وفي 2020-02-21 فتح [[talha-cross]] طلب سحب لرفض الثلاثة جميعًا "بسبب مخاوف أمنية ومخاوف تتعلق بالاستقرار، وللمضي في كتابة مقترح phoenix من الصفر" ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). وانعقدت المكالمة على Discord في الساعة 13:00 UTC من 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). وتسجل ملاحظاتها "اتفاقًا عامًا على رفض aztlan (1061) وإصلاح phoenix (1078) وإصلاح شبكة الاختبار (1086)"، وتوافقًا تقريبيًا على نقل [[ecip-1088]] إلى مرحلة النداء الأخير (last call)، وعلى أن شبكتَي الاختبار "تعودان إلى سلسلة agharta" ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). ودمج [[yaz-khoury]] قرار الرفض في الساعة 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). وحُدد لاحقًا للانقسام الجديد [[phoenix]] الكتلة 10,500,839 على الشبكة الرئيسية ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
