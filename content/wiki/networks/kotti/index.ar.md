---
title: شبكة الاختبار Kotti
summary: شبكة اختبار متوقفة بإثبات السلطة Clique لـ Ethereum Classic، أُطلقت في 2018 وأُسقطت من Core-Geth في يوليو 2023.
translation: machine
---

أُطلقت Kotti في ديسمبر 2018 ضمن مبادرة شبكة الاختبار Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). واستخدمت إثبات السلطة Clique، ووُصفت بأنها أول شبكة PoA متعددة العملاء تدعم EVM ([منشور إطلاق Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). وكانت عملتها Kotti Ether (‏KOT).

فُعّلت انقسامات ETC الصلبة على Kotti قبل الشبكة الرئيسية إلى جانب [[mordor]]. وضبط Core-Geth v1.12.4 ترقية Mystique عند الكتلة 5,578,000 على Kotti في يناير 2022 ([ملاحظات الإصدار](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

أسقط Core-Geth v1.12.13 دعم Kotti في 2023-07-07 ([الإصدار](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). وتحيل ملاحظات الإصدار من لا يزال يزامنها إلى v1.12.12، أو إلى v1.12.13 مع استيراد كتلة تكوين Kotti. ويصنّف سجل السلاسل ethereum-lists السلسلة 6 على أنها مهملة دون أي نقاط اتصال RPC.
