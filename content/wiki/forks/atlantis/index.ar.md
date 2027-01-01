---
summary: ترقية ETC بتاريخ 2019-09-12 عند الكتلة 8,772,000 التي أضافت تغييرات Spurious Dragon وByzantium، ومنها REVERT وSTATICCALL ورموز الحالة في الإيصالات.
caption: يجلب تغييرات EVM التي أتى بها Byzantium.
translation: machine
---

جلبت Atlantis إلى Ethereum Classic ما تبقى من تغييرات Spurious Dragon وByzantium الخاصة بـ Ethereum. وتفعّلت عند الكتلة 8,772,000 في 2019-09-12، وفق ما نصّ عليه [[ecip-1054]] الذي كتبه meowsbits.

وفعّلت عشرة مقترحات EIP. فمن Spurious Dragon جاء تنظيف شجرة الحالة (EIP-161) وحد حجم شيفرة العقد (EIP-170). ومن Byzantium جاءت أكواد العمليات `REVERT` و`RETURNDATASIZE` و`RETURNDATACOPY` و`STATICCALL`، والعقود المُعدّة مسبقًا لـ `alt_bn128` وللأُس المعياري، ورموز حالة المعاملة في الإيصالات (EIP-658)، وتعديل للصعوبة يحتسب الكتل العمّة (EIP-100).

وتُركت ميزات Constantinople خارجها عمدًا كي يمكن اختبار هذه التغييرات وحدها. وجاءت لاحقًا في [[agharta]]. وقبل الشبكة الرئيسية، عملت Atlantis على [[kensington|Kensington]] عند الكتلة 100، و[[kotti]] عند 716,617، و[[morden|Morden Classic]] عند 4,729,274 في يونيو ويوليو 2019.

الإعلان: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
