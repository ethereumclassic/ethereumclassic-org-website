---
title: هجوم على عقد الإقلاع يفرض ترقيعًا طارئًا لـ Core-Geth
summary: في 2026-03-18 صدر Core-Geth v1.12.21 (Aegis) بوصفه ترقيعًا طارئًا ضد هجوم جعل عقد الإقلاع في ETC تدخل في حلقة انهيار متكرر عبر مصافحات ECIES مشوهة.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 يعالج هجوم الانهيار المتكرر على عقد الإقلاع.
translation: machine
---

نُشر [[core-geth]] v1.12.21، المسمى Aegis، في 2026-03-18 الساعة 23:26 UTC بوصفه "ترقيعًا طارئًا يعالج هجومًا نشطًا على عقد الإقلاع في Ethereum Classic". فقد استغلت حركة P2P خبيثة غياب التحقق من المدخلات في مسار مصافحة ECIES، "ما تسبب في دخول العقد في حلقة انهيار عند إعادة التشغيل". وانتقى الإصدار ثلاثة إصلاحات من go-ethereum الأصلي، هي تصحيح الحد الأدنى لطول النص المشفر، والتحقق من وقوع المفتاح العام للطرف البعيد على المنحنى المتوقع، وسقف قدره 2 KB لرسائل مصافحة RLPx. ولم يتضمن أي تغييرات في الإجماع ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

وكان الإصدار السابق، v1.12.20، يعود إلى 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). وكان go-ethereum قد نشر تنبيهين أمنيين بشأن الانهيار (CVE-2026-22862) في 2026-01-13 وبشأن ثغرة المنحنى غير الصالح (CVE-2026-26315) في 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h)، [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

وتقول صفحة التدقيق الأمني في ethereumclassic.com إن هذا الخط "ظل 21 شهرًا دون صيانة أمنية"، وإن المشرفين في etclabscore أصدروا v1.12.21 بعد نحو خمس ساعات من الإبلاغ عن الهجوم، اعتمادًا على إصلاحات كان المطورون الأساسيون لـ ETC قد أفصحوا عنها بشكل خاص، وإن هذا الإصدار ترك أربع ثغرات CVE معروفة مفتوحة. وتبعه v1.12.22 في 2026-03-28 ثم v1.13.0 من ethereumclassic/core-geth في 2026-09-14 ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
