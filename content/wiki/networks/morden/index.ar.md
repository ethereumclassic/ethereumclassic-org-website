---
title: شبكة الاختبار Morden Classic
summary: شبكة اختبار Ethereum الأصلية بإثبات العمل من 2015، استمر تشغيلها على جانب Classic باسم Morden Classic وأُسقطت من دعم المجتمع مع ترقية Phoenix عام 2020.
translation: machine
---

كانت Morden شبكة الاختبار بإثبات العمل التي أُطلقت مع Ethereum في 2015 وعُدّنت بـ Ethash. ويسجل [منشور إطلاق Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) تاريخها باختصار.

> "كتلة تكوين 2015 مع Ethereum، إثبات عمل Ethash، مشكلات في 2016 مع قيمة nonce الابتدائية `2**20`، تخلت عنها Ethereum Foundation في 2017، Morden Classic في 2017"

بعد أن تركتها Ethereum Foundation، أبقى عملاء Ethereum Classic على تشغيلها باسم Morden Classic، بمعرّف السلسلة 62 ومعرّف الشبكة 2 وعملة تسمى Morden Ether (‏TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). وشغّلها Geth Classic بالأمر `geth --testnet`، وParity Ethereum بالأمر `parity --chain morden`. ولم يدعمها Multi-Geth قط ([eth-classic/morden](https://github.com/eth-classic/morden)).

عملت ترقيات ETC على Morden قبل الشبكة الرئيسية. فتفعّلت [[atlantis]] عند الكتلة 4,729,274 في يوليو 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054))، و[[agharta]] عند الكتلة 5,000,381 في 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

وكان المقصود من إطلاق [[mordor]] في 2019-10-04 أن تحل محلها. ثم أنهى [[ecip-1088]]، أي ترقية [[phoenix]]، دعمها.

> "لن يعود المجتمع يدعم كلًّا من برنامج العميل Geth Classic وشبكة الاختبار Morden، ولن يتلقيا ترقيات _Phoenix_."

وفي أكتوبر 2021 نُشرت عقدتا إقلاع لمن يريد أرشفة السلسلة. ويسمي ملف README كلًّا من OpenEthereum v3.2.6 وParity Ethereum v2.7.2 وClassic Geth v6.1.12 بوصفها برامج عملاء لا تزال تعرف آخر إعداداتها، ويشير إلى أن قيمة nonce الابتدائية غير الصفرية تمنع Geth وMulti-Geth وCore-Geth من مزامنتها ([eth-classic/morden](https://github.com/eth-classic/morden)).
