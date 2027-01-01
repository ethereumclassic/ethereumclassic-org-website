---
summary: "عميل تنفيذ بلغة Scala 3 من Chippr Robotics، وهو استمرار لـ Mantis من IOHK، يدعم تشغيل Ethereum Classic وMordor دعمًا أصليًا بإثبات العمل Etchash."
translation: machine
---

يواصل Fukuii مسيرة Mantis، العميل المكتوب بلغة Scala الذي كتبته Input Output لـ Ethereum Classic. وتتولى [[chippr-robotics]] صيانته. وله شيفرة خاصة به، غير مبنية على go-ethereum أو Reth أو Nethermind أو Besu، ويعمل على Java 25 أو أحدث.

صدر الإصدار 1.0.0 في 2026-12-28. وهو يخزن السلسلة بتخطيط جديد، ولذلك على أي عقدة شغّلت إصدارًا أقدم أن تعيد المزامنة مرة واحدة. ومزامنة SNAP مفعّلة افتراضيًا لـ Ethereum Classic وMordor. ويحوي الإصدار قواعد Wasp الواردة في [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) وهي معطلة، دون كتلة تفعيل لأي من الشبكتين. وتحتاج العقدة إلى إصدار لاحق قبل الانقسام.

يستمع JSON-RPC على 127.0.0.1:8546، لا على 8545 الذي يستخدمه معظم العملاء الآخرين. ويمكن للمعدّنين الاتصال بالعقدة عبر Stratum، وهو معطل إلى أن يُشغَّل في الإعدادات. وينشر المشروع ملف tarball وملف zip وأرشيف Java وحزمة Ubuntu ومثبّت Windows وصورة حاوية موقّعة. وتجد الأوامر في [صفحة PQAI](/pqai/#fukuii).
