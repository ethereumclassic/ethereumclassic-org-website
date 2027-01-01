---
summary: "عميل بلغة Rust لـ Ethereum Classic وMordor، مبني على Reth الأصلي دون تعديل، مع مزامنة إثبات العمل والتعدين وقواعد ETC الخاصة به."
translation: machine
---

يشغّل Retc شبكتَي Ethereum Classic وMordor على [Reth](https://github.com/paradigmxyz/reth)، وهو عميل Ethereum مكتوب بلغة Rust. وليس في Reth إثبات عمل، ولذلك يأتي Retc بمزامنته الخاصة وفحوص Etchash والتعدين، ويترك شيفرة Reth دون تعديل. وهو متاح بموجب رخصتي Apache 2.0 وMIT.

يصفه المشروع بأنه شيفرة جديدة ينبغي التعامل معها على أنها تجريبية. صدر أول إصدار منه، v0.1.0، في 2026-12-31 مع ملفات ثنائية لنظام Linux ولأجهزة Mac بمعالجات Apple silicon. ويتطلب بناؤه من المصدر Rust 1.100 أو أحدث. وليس فيه مزامنة snap. فالعقدة إما تعيد تنفيذ السلسلة من كتلة التكوين أو تبدأ من لقطة ينشرها المشروع عبر `retc download`.

ويتصل المعدّنون عبر `eth_getWork` و`eth_submitWork`. وقواعد Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) موجودة على الفرع `forks/wasp`. وتجد الأوامر في [صفحة PQAI](/pqai/#retc).
