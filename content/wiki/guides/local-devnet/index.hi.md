---
title: लोकल डेवनेट चलाना
summary: डेवलपमेंट के दौरान अपनी मशीन पर निजी Ethereum Classic चेन कैसे चलाएँ, Core-Geth और ETC जेनेसिस के साथ, या Anvil और Hardhat को उन Shanghai नियमों पर सेट करके जो मेननेट के Spiral अपग्रेड से मेल खाते हैं।
translation: machine
---

डेवनेट वह चेन है जो सिर्फ़ आपकी मशीन पर चलती है। ब्लॉक जितनी तेज़ी से चाहें आते हैं, अकाउंट उतने टेस्ट ETC से शुरू होते हैं जितने आप दें, और आप पूरी चेन मिटाकर फिर से शुरू कर सकते हैं। कॉन्ट्रैक्ट लिखते और जाँचते समय इसका इस्तेमाल करें, फिर मेननेट रिलीज़ से पहले सार्वजनिक [[mordor|Mordor]] टेस्टनेट पर जाएँ।

सबसे ज़रूरी चीज़ नियमों का सेट है। ETC से नए Ethereum नियम चलाने वाला डेवनेट ऐसा कोड स्वीकार करेगा जिसे मेननेट अस्वीकार करता है। हमने नीचे के सेटअप 2026-11-23 को जाँचे।

## मेननेट कौन से नियम चलाता है

ETC मेननेट [[spiral]], [[ecip-1109]] पर है, जो 2024-02-05 को ब्लॉक 19,250,000 पर सक्रिय हुआ। Spiral, Ethereum के Shanghai अपग्रेड के एक्ज़ीक्यूशन बदलाव लाया, जिनमें `PUSH0` ऑपकोड है, जबकि `PREVRANDAO` (EIP-4399) और निकासी (EIP-4895) को इसमें शामिल नहीं किया गया ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109))। नेटवर्क अपग्रेड सूची में सबसे नया अपग्रेड Spiral है ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066))। [[olympia]] अब भी ड्राफ़्ट है और उसका कोई सक्रियण ब्लॉक नहीं है।

ETC ने EIP-1559 फ़ी मार्केट कभी नहीं लिया। [[mystique]] ने EIP-1559 और `BASEFEE` ऑपकोड (EIP-3198) को छोड़ दिया क्योंकि वे ETC की मौद्रिक नीति से टकराते हैं ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104))। `block.basefee` पढ़ने वाला कॉन्ट्रैक्ट ETC पर विफल होता है।

इसलिए सबसे नज़दीकी Ethereum सेटिंग Shanghai है, बेस फ़ी को छोड़कर। Shanghai EVM टार्गेट के साथ कम्पाइल करें। Solidity कम्पाइलर और Foundry डिफ़ॉल्ट रूप से नए टार्गेट (आज Osaka और Prague) लेते हैं, जिनके `MCOPY`, `TSTORE` और `TLOAD` ऑपकोड ETC पर नहीं हैं ([Solidity दस्तावेज़](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [Foundry दस्तावेज़](https://getfoundry.sh/config/reference/solidity-compiler))।

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## ETC जेनेसिस के साथ Core-Geth

[[core-geth]] वह क्लाइंट है जो ETC के नियमों का ठीक-ठीक पालन करता है, इसलिए निजी Core-Geth चेन सबसे सटीक डेवनेट है। इसके दो अंतर्निहित डेवलपमेंट मोड मेननेट से मेल नहीं खाते। v1.12.23 में `geth --dev`, Ethereum के मर्ज के बाद वाले Shanghai नियमों पर, बेस फ़ी समेत, एक प्रूफ़ ऑफ़ अथॉरिटी चेन शुरू करता है, और `geth --dev.pow` ETC जैसे नियमों पर एक प्रूफ़ ऑफ़ वर्क चेन शुरू करता है जो Istanbul पर रुक जाते हैं, इसलिए वह `PUSH0` अस्वीकार करता है। किसी में भी ETC मेननेट मोड नहीं है। आपकी अपनी जेनेसिस फ़ाइल से बनी चेन में होता है।

इसे `etc-dev.json` नाम से सेव करें। यह Spiral तक के हर ETC अपग्रेड को ब्लॉक 0 पर चालू करता है, ETC ब्लॉक इनाम देता है और एक अकाउंट में 1,000 टेस्ट ETC डालता है। पता Foundry और Hardhat का पहला डिफ़ॉल्ट टेस्ट अकाउंट है, इसलिए उनके टूल के पास इसकी कुंजी पहले से है।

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

फ़ोर्क सेटिंग वही हैं जो `geth dumpgenesis --mordor` Mordor के लिए छापता है, हर ब्लॉक 0 पर सेट करके। नेटवर्क ID को फ़ाइल से बाहर रखें और उसे कमांड लाइन पर दें। config ब्लॉक के अंदर नेटवर्क ID होने पर, हमारी हर कोशिश में v1.12.23 ने जेनेसिस लिखा और फिर शुरू होते ही क्रैश हो गया।

जेनेसिस लिखें, फिर माइनिंग चालू और बिना पीयर के नोड शुरू करें।

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` नोड को प्रूफ़ ऑफ़ वर्क जाँचने से रोकता है, जिससे ब्लॉक सस्ते रहते हैं। पहले ब्लॉक से पहले माइनर फिर भी लगभग 1 GB का Ethash डेटासेट बनाता है, और हमारी मशीन पर ब्लॉक 1 लगभग डेढ़ मिनट बाद आया। उसके बाद नोड हर कुछ सेकंड में एक ब्लॉक माइन करता रहा और etherbase को 5 ETC देता रहा, जो पहले ETC era का इनाम है। किसी वॉलेट या डिप्लॉयमेंट टूल को चेन ID 1337 के साथ `http://127.0.0.1:8545` पर लगाएँ।

हमने ये कमांड Linux पर Core-Geth v1.12.23 के साथ चलाए और ऑपकोड आज़माकर नियम जाँचे। `PUSH0` चला, और `BASEFEE`, `TLOAD`, `MCOPY` और `BLOBHASH` अस्वीकार हुए, जैसा मेननेट पर होता है। Core-Geth का अपना [निजी नेटवर्क ट्यूटोरियल](https://etclabscore.github.io/core-geth/tutorials/private-network/) कई नोड वाले सेटअप बताता है और Ethereum-शैली की फ़ोर्क सेटिंग इस्तेमाल करता है।

## Anvil और Hardhat

लोकल सिम्युलेटर एक सेकंड में शुरू होते हैं और टेस्ट रन के बीच रीसेट हो जाते हैं, जो यूनिट टेस्ट के लिए ठीक है। किसी में ETC मोड नहीं है, इसलिए hardfork को Shanghai और चेन ID को 61 पर सेट करें।

```bash
anvil --hardfork shanghai --chain-id 61
```

हमने इसे Anvil 1.8.6 के साथ चलाया। उसने चेन ID 61 बताया और Cancun ऑपकोड अस्वीकार किए। `--hardfork` के बिना Anvil नवीनतम Ethereum नियम चलाता है, जहाँ `TLOAD` और `MCOPY` काम करते हैं ([Anvil संदर्भ](https://getfoundry.sh/anvil/reference/))। चेन ID सिर्फ़ यह बदलता है कि नोड क्या बताता है और ट्रांज़ैक्शन कैसे साइन होते हैं, नियम नहीं।

Hardhat अपने नेटवर्क कॉन्फ़िगरेशन में यही दो सेटिंग लेता है। उसका डिफ़ॉल्ट hardfork Hardhat 3 में Osaka और Hardhat 2 में Prague है ([Hardhat कॉन्फ़िगरेशन](https://hardhat.org/docs/reference/configuration))। हमने यह दस्तावेज़ से लिया है और इसे चलाया नहीं।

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

दोनों सिम्युलेटर Shanghai के तहत भी EIP-1559 रखते हैं। ब्लॉक में बेस फ़ी होती है, `BASEFEE` काम करता है और type 2 ट्रांज़ैक्शन स्वीकार होते हैं, जिनमें से कुछ भी ETC पर लागू नहीं है। जो टेस्ट यहाँ पास होता है और `block.basefee` या EIP-1559 फ़ील्ड छूता है, वह मेननेट पर विफल होता है। डिप्लॉय करने से पहले यही टेस्ट Core-Geth डेवनेट या Mordor पर चलाएँ।

## Hyperledger Besu

Besu ने वर्षों तक ETC चलाया, लेकिन कोई मौजूदा रिलीज़ ऐसा नहीं करता। Besu 26.2.0 ने ETC और Mordor को, हर ETC हार्ड फ़ोर्क समेत, हटा दिया ([रिलीज़ नोट](https://github.com/besu-eth/besu/releases/tag/26.2.0)), और 26.8.1 ने उसका `dev` नेटवर्क हटा दिया ([रिलीज़ नोट](https://github.com/besu-eth/besu/releases/tag/26.8.1))। [[besu-etc-plugin|Besu ETC Plugin]] ETC मेननेट और Mordor को Besu में वापस जोड़ता है ([README](https://github.com/besu-etc/besu-etc-plugin)) और किसी डेवलपमेंट नेटवर्क का वर्णन नहीं करता। ETC डेवनेट के लिए Core-Geth इस्तेमाल करें।
