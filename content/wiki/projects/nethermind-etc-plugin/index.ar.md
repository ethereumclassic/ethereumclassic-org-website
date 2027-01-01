---
aliases: [Nethermind ETC Plugin]
summary: "إضافة تضيف دعم الشبكة الرئيسية لـ ETC ‏(السلسلة 61) وMordor إلى عميل Nethermind، وتُشغَّل بـ --config classic."
translation: machine
---

Netc هي إضافة Nethermind ETC Plugin. وهي تعلّم [Nethermind](https://github.com/NethermindEth/nethermind)، وهو عميل Ethereum مكتوب بلغة C#، قواعد Ethereum Classic وMordor. ويأتي كل إصدار على هيئة الإضافة وحدها وحزمة مجمّعة مع Nethermind لـ Linux وmacOS وWindows.

صدر الإصدار v2.3.0.2 في 2026-12-09، مبنيًا على Nethermind 2.3.0. وهو يصلح خطأين في الإجماع على الشبكة الرئيسية لـ ETC، وتوصي ملاحظاته بهذه الترقية لكل عقدة على الشبكة الرئيسية. ويستخدم الإعدادان `classic` و`mordor` مزامنة snap ويقدّمان JSON-RPC على 127.0.0.1:8545.

ويتصل المعدّنون عبر `eth_getWork` و`eth_submitWork`. وقواعد Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) موجودة على الفرع `forks/wasp` وليست في أي إصدار بعد. وتجد الأوامر في [صفحة PQAI](/pqai/#nethermind-etc-plugin).
