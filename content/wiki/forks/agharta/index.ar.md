---
summary: ترقية ETC بتاريخ 2020-01-12 عند الكتلة 9,573,000 التي أضافت CREATE2 وEXTCODEHASH وأكواد عمليات إزاحة البتّات من Constantinople، دون تغيير SSTORE الوارد في EIP-1283.
caption: تغييرات Constantinople، ومعها CREATE2.
translation: machine
---

جلبت Agharta إلى Ethereum Classic أكواد عمليات EVM الواردة في ترقية Constantinople الخاصة بـ Ethereum. وتفعّلت عند الكتلة 9,573,000 في 2020-01-12، وفق ما نصّ عليه [[ecip-1056]] الذي كتبه meowsbits وWei Tang.

وفعّلت ثلاثة مقترحات EIP. يضيف EIP-145 تعليمات إزاحة البتّات، ويضيف EIP-1014 كود العملية `CREATE2`، ويضيف EIP-1052 كود `EXTCODEHASH`. كما ضمّت تغيير Petersburg الخاص بـ Ethereum، الذي أسقط قياس غاز `SSTORE` الصافي الوارد في EIP-1283 بعد اكتشاف مشكلة إعادة الدخول.

بدأ الانتقال بشبكات الاختبار. فانتقلت [[morden|Morden Classic]] عند الكتلة 5,000,381 في 2019-11-13، وMordor عند 301,243 في 2019-11-20، وKotti عند 1,705,549 في 2019-12-11.

الإعلان: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
