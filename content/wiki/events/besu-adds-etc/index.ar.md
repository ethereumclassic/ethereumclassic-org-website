---
title: Hyperledger Besu يضيف ETC
summary: بين 2019-11-08 و2019-11-15 دمج Hyperledger Besu أربعة طلبات سحب من ChainSafe لصالح Ethereum Classic، صدرت في Besu 1.3.5 في 2019-11-20.
caption: عميل Java يدمج دعم ETC المقدم من ChainSafe.
translation: machine
---

في 2019-09-10 أعلن [[bob-summerwill]] أن [[etc-cooperative]] "تموّل ChainSafe لتنفيذ دعم Ethereum Classic في شيفرة Hyperledger Besu" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). وجاءت الشيفرة من Edward Mack على فروع [[chainsafe]]. فقد أضاف طلب السحب 176، المدموج في 2019-11-08، "قراءة الإعدادات لشبكة classic وشبكة الاختبار kotti" ومدققًا للأقران عند كتلة انقسام DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). ثم جاءت انقسامات ETC. دُمج [[die-hard|DieHard]] (ECIP-1010 و ECIP-1015) في 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177))، ثم [[gotham]] مع السياسة النقدية ECIP-1017 في 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178))، ثم [[atlantis]] في 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

أما Besu 1.3.5، المنشور في 2019-11-20، فقد سرد الأربعة كلها مع "الشكر لـ edwardmack" ([الإصدار](https://github.com/besu-eth/besu/releases/tag/1.3.5)). وكتب [[donald-mcintyre]] لاحقًا أن "ETC Cooperative موّلت دمج دعم ETC في برنامج Hyperledger Besu الرئيسي، ولذلك فهو ليس نسخة متفرعة من الأصل كما هي حال Core Geth" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
