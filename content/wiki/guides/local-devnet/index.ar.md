---
title: تشغيل شبكة تطوير محلية
summary: كيف تشغّل سلسلة Ethereum Classic خاصة على جهازك أثناء التطوير، باستخدام Core-Geth وكتلة تكوين ETC، أو باستخدام Anvil وHardhat مضبوطَين على قواعد Shanghai المطابقة لترقية Spiral على الشبكة الرئيسية.
translation: machine
---

شبكة التطوير سلسلة تعمل على جهازك فقط. تأتي الكتل بالسرعة التي تريدها، وتبدأ الحسابات بأي قدر من ETC التجريبي تمنحه لها، ويمكنك حذف السلسلة كلها والبدء من جديد. استخدم واحدة أثناء كتابة العقود واختبارها، ثم انتقل إلى شبكة الاختبار العامة [[mordor|Mordor]] قبل الإصدار على الشبكة الرئيسية.

الأمر الوحيد الذي يجب ضبطه بدقة هو مجموعة القواعد. فشبكة التطوير التي تعمل بقواعد Ethereum أحدث من قواعد ETC ستقبل شيفرة ترفضها الشبكة الرئيسية. تحققنا من الإعدادات أدناه في 2026-11-23.

## القواعد التي تعمل بها الشبكة الرئيسية

تعمل الشبكة الرئيسية لـ ETC على [[spiral]]، [[ecip-1109]]، التي تفعّلت عند الكتلة 19,250,000 في 2024-02-05. وجلبت Spiral تغييرات التنفيذ من ترقية Shanghai الخاصة بـ Ethereum، ومنها كود العملية `PUSH0`، واستبعدت `PREVRANDAO` (‏EIP-4399) والسحوبات (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). وأحدث ترقية في قائمة ترقيات الشبكة هي Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). أما [[olympia]] فلا تزال مسودة دون كتلة تفعيل.

لم يأخذ ETC قط سوق الرسوم الواردة في EIP-1559. فقد استبعدت [[mystique]] مقترح EIP-1559 وكود العملية `BASEFEE` (‏EIP-3198) لتعارضهما مع السياسة النقدية لـ ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). والعقد الذي يقرأ `block.basefee` يفشل على ETC.

ولذلك فإن أقرب إعداد في Ethereum هو Shanghai، دون الرسوم الأساسية. ترجم العقود باستهداف Shanghai في EVM. فمترجم Solidity وأداة Foundry يستهدفان افتراضيًا إصدارات أحدث (Osaka وPrague حاليًا)، وأكواد العمليات `MCOPY` و`TSTORE` و`TLOAD` فيها غير موجودة على ETC ([توثيق Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [توثيق Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth مع كتلة تكوين ETC

[[core-geth]] هو العميل الذي يتبع قواعد ETC بدقة، ولذلك فإن سلسلة Core-Geth خاصة هي أوفى شبكة تطوير. ولا يطابق وضعا التطوير المدمجان فيه الشبكة الرئيسية. ففي الإصدار v1.12.23، يبدأ `geth --dev` سلسلة بإثبات السلطة على قواعد Shanghai الخاصة بـ Ethereum بعد الدمج، مع الرسوم الأساسية، ويبدأ `geth --dev.pow` سلسلة بإثبات العمل على قواعد من نمط ETC تتوقف عند Istanbul، فيرفض `PUSH0`. وليس لأي منهما وضع الشبكة الرئيسية لـ ETC. أما السلسلة المبنية على ملف تكوين خاص بك فتوفره.

احفظ هذا باسم `etc-dev.json`. فهو يفعّل كل ترقيات ETC حتى Spiral عند الكتلة 0، ويدفع مكافأة كتلة ETC، ويموّل حسابًا واحدًا بـ 1,000 من ETC التجريبي. والعنوان هو أول حساب اختبار افتراضي في Foundry وHardhat، ولذلك فإن أدواتهما تملك مفتاحه مسبقًا.

```json
{
  "config": {
    "chainId": 1337,
    "eip2FBlock": 0, "eip7FBlock": 0, "eip150Block": 0, "eip155Block": 0,
    "eip160Block": 0, "eip161FBlock": 0, "eip170FBlock": 0,
    "eip100FBlock": 0, "eip140FBlock": 0, "eip198FBlock": 0, "eip211FBlock": 0,
    "eip212FBlock": 0, "eip213FBlock": 0, "eip214FBlock": 0, "eip658FBlock": 0,
    "eip145FBlock": 0, "eip1014FBlock": 0, "eip1052FBlock": 0,
    "eip152FBlock": 0, "eip1108FBlock": 0, "eip1344FBlock": 0, "eip1884FBlock": 0,
    "eip2028FBlock": 0, "eip2200FBlock": 0,
    "eip2565FBlock": 0, "eip2718FBlock": 0, "eip2929FBlock": 0, "eip2930FBlock": 0,
    "eip3541FBlock": 0, "eip3529FBlock": 0,
    "eip3651FBlock": 0, "eip3855FBlock": 0, "eip3860FBlock": 0, "eip6049FBlock": 0,
    "ecip1017FBlock": 0, "ecip1017EraRounds": 5000000,
    "ecip1099FBlock": 0,
    "disposalBlock": 0,
    "ethash": {}
  },
  "nonce": "0x0000000000000042",
  "timestamp": "0x0",
  "extraData": "0x",
  "gasLimit": "0x1c9c380",
  "difficulty": "0x1",
  "mixHash": "0x0000000000000000000000000000000000000000000000000000000000000000",
  "coinbase": "0x0000000000000000000000000000000000000000",
  "alloc": {
    "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266": { "balance": "0x3635c9adc5dea00000" }
  }
}
```

إعدادات الانقسامات هي نفسها التي يطبعها `geth dumpgenesis --mordor` لـ Mordor، مع ضبط كل كتلة على 0. اترك معرّف الشبكة خارج الملف ومرّره في سطر الأوامر. فعند وضع معرّف الشبكة داخل كتلة الإعدادات، كتب الإصدار v1.12.23 كتلة التكوين ثم انهار عند التشغيل في كل مرة جربنا فيها.

اكتب كتلة التكوين، ثم شغّل العقدة مع تفعيل التعدين ودون أقران.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

يوقف `--fakepow` تحقق العقدة من إثبات العمل، ما يبقي الكتل رخيصة. ويظل المعدّن يبني مجموعة بيانات Ethash بحجم نحو 1 GB قبل الكتلة الأولى، وعلى جهازنا جاءت الكتلة 1 بعد نحو دقيقة ونصف. وبعد ذلك عدّنت العقدة كتلة كل بضع ثوانٍ ودفعت 5 ETC إلى عنوان etherbase، وهي مكافأة حقبة ETC الأولى. وجّه محفظة أو أداة نشر إلى `http://127.0.0.1:8545` بمعرّف السلسلة 1337.

شغّلنا هذه الأوامر بـ Core-Geth v1.12.23 على Linux وتحققنا من القواعد بفحص أكواد العمليات. عمل `PUSH0`، ورُفضت `BASEFEE` و`TLOAD` و`MCOPY` و`BLOBHASH`، كما على الشبكة الرئيسية. ويغطي [دليل الشبكة الخاصة](https://etclabscore.github.io/core-geth/tutorials/private-network/) التابع لـ Core-Geth إعدادات العقد المتعددة ويستخدم إعدادات انقسامات على نمط Ethereum.

## Anvil وHardhat

تبدأ المحاكيات المحلية في ثانية وتُعاد ضبطها بين مرات تشغيل الاختبارات، ما يناسب اختبارات الوحدة. وليس لأي منهما وضع لـ ETC، فاضبط الانقسام على Shanghai ومعرّف السلسلة على 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

شغّلنا هذا بـ Anvil 1.8.6. فأبلغ عن معرّف السلسلة 61 ورفض أكواد عمليات Cancun. ودون `--hardfork` يشغّل Anvil أحدث قواعد Ethereum، حيث تعمل `TLOAD` و`MCOPY` ([مرجع Anvil](https://getfoundry.sh/anvil/reference/)). ولا يغيّر معرّف السلسلة سوى ما تبلغ عنه العقدة وكيفية توقيع المعاملات، لا القواعد.

ويقبل Hardhat الإعدادين نفسيهما في إعدادات الشبكة. والانقسام الافتراضي فيه هو Osaka في Hardhat 3 وPrague في Hardhat 2 ([إعدادات Hardhat](https://hardhat.org/docs/reference/configuration)). أخذنا هذا من التوثيق ولم نشغّله.

```js
// hardhat.config.js, Hardhat 3
export default {
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
      hardfork: "shanghai",
      chainId: 61,
    },
  },
  solidity: { version: "0.8.30", settings: { evmVersion: "shanghai" } },
};
```

يبقي المحاكيان كلاهما على EIP-1559 تحت Shanghai. فالكتل تحمل رسومًا أساسية، و`BASEFEE` يعمل، ومعاملات النوع 2 مقبولة، ولا يصح شيء من ذلك على ETC. والاختبار الذي ينجح هنا ويمس `block.basefee` أو حقول EIP-1559 يفشل على الشبكة الرئيسية. شغّل الاختبارات نفسها على شبكة تطوير Core-Geth أو على Mordor قبل النشر.

## Hyperledger Besu

شغّل Besu شبكة ETC لسنوات، لكن لا يوجد إصدار حالي يفعل ذلك. فقد أزال Besu 26.2.0 دعم ETC وMordor، مع كل انقسامات ETC الصلبة ([ملاحظات الإصدار](https://github.com/besu-eth/besu/releases/tag/26.2.0))، وأسقط 26.8.1 شبكته `dev` ([ملاحظات الإصدار](https://github.com/besu-eth/besu/releases/tag/26.8.1)). وتعيد [[besu-etc-plugin|Besu ETC Plugin]] الشبكة الرئيسية لـ ETC وMordor إلى Besu ([README](https://github.com/besu-etc/besu-etc-plugin))، ولا تصف شبكة تطوير. لشبكة تطوير ETC، استخدم Core-Geth.
