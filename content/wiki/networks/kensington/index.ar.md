---
title: شبكة الاختبار Kensington
summary: شبكة اختبار قصيرة العمر بإثبات العمل Ethash من يونيو 2019، أُنشئت لتجربة ترقية Atlantis عبر برامج العملاء وحلّت محلها Mordor في أكتوبر من العام نفسه.
translation: machine
---

كانت Kensington شبكة اختبار مؤقتة بإثبات العمل لتجربة [[atlantis]] قبل الشبكة الرئيسية. ودُفعت ملفات إعداداتها إلى مستودع [eth-classic/kensington](https://github.com/eth-classic/kensington) في 2019-06-04، مع ضبط Atlantis على الكتلة 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

ويدرجها [منشور إطلاق Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) على هذا النحو.

> "كتلة تكوين 2019، إثبات عمل Ethash، مبادرة شبكة الاختبار Görli وChainSafe، اختبار مخصص لـ `Atlantis`، Morden - Starting Nonce = Kensington، دعم من جميع برامج العملاء"

تعطي ملفات التكوين معرّف السلسلة 1337 ومعرّف الشبكة 88 ([ملف تكوين Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). ومعرّف السلسلة 1337 هو أيضًا الافتراضي في عدة سلاسل تطوير محلية، ولذلك فإن المحفظة التي لا تزال تحفظ Kensington ستخلط بينهما. وكان بإمكان Parity Ethereum 2.4.7 وGeth Classic 6.0.6 وMulti-Geth 1.9.1 وما بعدها الانضمام إليها.

وفي أكتوبر 2019 حُدّث المستودع ليذكر أن [[mordor]] حلّت محلها.
