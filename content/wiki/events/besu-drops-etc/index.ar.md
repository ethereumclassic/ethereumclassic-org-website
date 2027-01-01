---
title: Besu يتخلى عن Ethereum Classic
summary: أزال Besu 26.2.0، الصادر في 2026-03-05، دعم Ethereum Classic و Mordor، بعد أن أعلن 25.12.0 في 2025-12-12 إهماله مع إثبات العمل.
caption: Besu 26.2.0 يزيل دعم Classic و Mordor.
translation: machine
---

أعلن المشرفون على صيانة Besu في 2024-09-24 أن إجماع إثبات العمل "مستهدف بالتبسيط والإهمال التدريجي"، وأوصوا بإضافة برمجية لمن يريد الاحتفاظ به، مع "عدم الالتزام بإنشاء هذه الإضافات" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). وفي 2025-11-18 عرضت مشكلة على GitHub إزالة الشبكة الرئيسية لـ ETC (معرّف الشبكة 61) و Mordor (معرّف الشبكة 7)، بافتراض أن "لا مستخدمين يعتمدون على Besu في شبكات Ethereum Classic" ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). وأعلن الإصدار 25.12.0 في 2025-12-12 إهمال دعم Classic و Mordor ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

ودُمجت الإزالة في 2026-02-09 ضمن طلب السحب 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). وصدرت في Besu 26.2.0 في 2026-03-05، الذي أدرج ضمن التغييرات غير المتوافقة أن "دعم ETC Classic في Besu قد أُزيل. ويشمل ذلك جميع الانقسامات الصلبة المتعلقة بـ ETC بما فيها Mordor و Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). وكان Besu يدعم ETC منذ 2019 ([[besu-adds-etc]]).

واستمر دعم ETC في Besu عبر [[besu-etc-plugin]]، وهي إضافة برمجية صدر أول إصدار مستقر لها، 26.6.1-etc، في 2026-07-03، وبُني على Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
