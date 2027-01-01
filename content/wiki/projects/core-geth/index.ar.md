---
summary: عميل بلغة Go لـ Ethereum Classic وشبكة الاختبار Mordor، مشتق من go-ethereum يدمج إصدارات المصدر الأصلي، ويصونه Diego LL.
translation: machine
---

Core-Geth مشتق من [go-ethereum](https://github.com/ethereum/go-ethereum) يحافظ على واجهة RPC وواجهة سطر الأوامر وبنية التخزين الأصلية، ويضيف إعدادات لـ Ethereum Classic وشبكة الاختبار Mordor وسلاسل أخرى تعمل بإثبات العمل. أعلنت عنه Ethereum Classic Core في 2020-03-05 بوصفه توزيعة من go-ethereum. وفي 2020-05-21 نشرت ETC Labs Core دليلًا لمشغلي العقد المنتقلين من Parity إلى Core-Geth.

أعلنت [[etc-cooperative]] في 2021-12-22 أنها تموّل تطوير Core-Geth. ويصون [[diego-ll]] العميل اليوم. تصدر الإصدارات من مستودع `etclabscore/core-geth` بترخيص LGPL-3.0، مع نسخ مبنية لأنظمة Linux وmacOS وWindows وعدة منصات ARM. وآخر إصدار عند كتابة هذه السطور هو v1.12.23، المنشور في 2026-08-14، الذي ينقل من go-ethereum ميزة فك ترميز رسائل p2p المؤجل.

يزامن العميل بوضع snap أو full، ويحتفظ بالتاريخ الكامل مع `--gcmode archive`. ويستخدم نص [[ecip-1100]] مستودع `etclabscore/core-geth` تطبيقًا مرجعيًا لـ MESS.

العمل على Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) موجود في الفرع `forks/wasp`، ولم يصدر في أي إصدار حتى 2026-12-28. معظم العقد على الشبكة تشغّل Core-Geth، وتجد أوامر العملاء الأربعة الآخرين في [صفحة PQAI](/pqai/).
