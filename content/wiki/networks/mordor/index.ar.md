---
title: شبكة الاختبار Mordor
summary: شبكة الاختبار الرئيسية لـ Ethereum Classic، وهي سلسلة بإثبات العمل Etchash بمعرّف السلسلة 63، أُطلقت في أكتوبر 2019 لتحل محل Morden وKensington وNazgul.
translation: machine
---

أُعلن عن Mordor في 2019-10-04 بوصفها شبكة اختبار بإطلاق عادل وإثبات عمل Ethash تدعمها جميع عملاء ETC، والمقصود منها أن تحل محل شبكات الاختبار [[morden|Morden]] و[[kensington|Kensington]] و[[nazgul|Nazgul]] ([منشور الإطلاق](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). وتحمل كتلة تكوينها تاريخ 2019-10-03 22:31 UTC ([الكتلة 0](https://etc-mordor.blockscout.com/block/0)). وهي الآن تُعدَّن بـ Etchash مثل الشبكة الرئيسية، وتتفعّل ترقيات ETC على Mordor قبل أن تصل إلى [[mainnet]].

عملتها Mordor Ether (‏METC)، وتوزعها صنابير يديرها متطوعون أو تُعدَّن محليًا بالأمر `geth --mordor --mine` في Core-Geth ([دليل شبكة الاختبار](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). وتشغّل ETC Cooperative نقطة الاتصال العامة `https://rpc.mordor.etccooperative.org`، وتقدم [[0xrpc]] و[[etc-network-info]] و[[thirdweb]] و[[blockscout-api-rpc|Blockscout]] نقاطًا لا تحتاج إلى مفتاح. وتتيح [[tatum]] و[[swiftnodes]] و[[getblock]] و[[routemesh]] الوصول إلى Mordor بمفتاح مجاني أو بحد ضيق لمعدل الطلبات. ويشغّل Blockscout [مستكشفًا للكتل](https://etc-mordor.blockscout.com). والصنابير المدرجة في ethereum-lists هي [HebeSwap](https://easy.hebeswap.com/#/faucet) و[faucet.mordortest.net](https://faucet.mordortest.net). وتوجد الإعدادات على [github.com/mordortestnet](https://github.com/mordortestnet).

وظلت [[kotti]] المتوقفة، العاملة بإثبات السلطة، تعمل إلى جانب Mordor حتى أسقطها Core-Geth في يوليو 2023.
