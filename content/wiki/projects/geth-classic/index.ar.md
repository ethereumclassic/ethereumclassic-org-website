---
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
summary: "عميل ETC بلغة Go من Diego LL يتابع go-ethereum الأصلي ويضيف دعمًا أصليًا للشبكة الرئيسية لـ ETC ‏(--classic) ولـ Mordor."
translation: machine
---

Getc، اختصارًا لـ Go Ethereum Classic، هو تفريع من [go-ethereum](https://github.com/ethereum/go-ethereum) يتابع إصداراته الحالية ويضيف قواعد Ethereum Classic وMordor. ويتولى [[diego-ll]] صيانته، إضافة إلى [[core-geth]] المبني على go-ethereum أقدم. أما إصدارات Classic Geth من 2016 إلى 2019 فجاءت من تفريع أقدم منفصل.

صدر الإصدار v1.17.12-etc.1 في 2026-12-23 لـ Linux وmacOS وWindows. وهو يستهدف حد غاز للكتلة قدره 8 ملايين عند التعدين ويضيف واجهة `trace_`. ولم تتغير قواعد الإجماع.

ويفتح مجلد بيانات أنشأه Core-Geth بإعداداته الافتراضية دون مزامنة جديدة، لكن تشغيله الأول يعيد كتابة الإعدادات المخزنة، فخذ نسخة احتياطية من المجلد أولًا. واضبط `--datadir`، لأن المجلد الافتراضي هو نفسه الذي يستخدمه Geth العادي. وقواعد Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) موجودة على الفرع `forks/wasp` وليست في أي إصدار بعد. وتجد الأوامر في [صفحة PQAI](/pqai/#geth-classic).
