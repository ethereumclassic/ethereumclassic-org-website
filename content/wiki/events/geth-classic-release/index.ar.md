---
title: إصدار Geth Classic
summary: في 2026-07-04 صدر Geth Classic v1.17.3-etc.1 بوصفه أول إصدار مستقر لعميل ETC جديد بُني تفريعا محدود التعديلات من go-ethereum الأصلي يعمل بإثبات العمل.
caption: عميل ETC جديد متفرع من go-ethereum الأصلي.
translation: machine
---

نُشر [[geth-classic|Geth Classic]] v1.17.3-etc.1 في 2026-07-04 الساعة 22:35 UTC، وهو أول إصدار للمشروع لم يوسم بأنه إصدار تجريبي مسبق. وكان الإصدار المسبق v1.16.8-etc.1 قد صدر في 2026-03-31، وتلاه v1.17.4-etc.1 في 2026-08-02 ([الإصدارات](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

وعرض [[diego-ll|Diego LL]] العميل في [[community-call-55|المكالمة المجتمعية 55]] في 2026-06-26. ووصفه بأنه تفريع جديد من go-ethereum الأصلي مع "نحو تسعة" تعديلات (commits) فوق إصدار مختار، تعيد إضافة إثبات العمل وخصوصيات ETC مثل السياسة النقدية وكتل تفعيل الانقسامات الصلبة، مع اتخاذ [[core-geth|Core-Geth]] مرجعا للصحة. وكان لا بد من إحياء شيفرة إثبات العمل التي حذفها go-ethereum بعد الدمج لكي تُصرَّف مع البنية الحديثة. وقال إن core-geth قد يُحال إلى التقاعد لصالح Geth Classic مع الوقت، لكنه سيواصل صيانة core-geth ولن يجبر أحدا على الانتقال. وكانت هجرة قاعدة البيانات في اتجاه واحد من core-geth إلى Geth Classic قيد الاختبار ([المكالمة المجتمعية 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
