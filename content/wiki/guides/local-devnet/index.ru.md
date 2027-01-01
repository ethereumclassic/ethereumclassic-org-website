---
title: Запуск локального devnet
summary: Как запустить частную сеть Ethereum Classic на своей машине во время разработки с Core-Geth и генезисом ETC или с Anvil и Hardhat, настроенными на правила Shanghai, которые соответствуют обновлению Spiral в Mainnet.
translation: machine
---

Devnet это сеть, которая работает только на вашей машине. Блоки появляются так быстро, как вам нужно, на счетах с самого начала столько тестовых ETC, сколько вы им дадите, и всю сеть можно удалить и начать заново. Используйте его, пока пишете и тестируете контракты, а перед релизом в Mainnet переходите в публичную тестовую сеть [[mordor|Mordor]].

Главное здесь не ошибиться с набором правил. Devnet с более новыми правилами Ethereum, чем у ETC, примет код, который Mainnet отклонит. Мы проверили описанные ниже конфигурации 2026-11-23.

## Какие правила действуют в Mainnet

ETC Mainnet работает на [[spiral]], [[ecip-1109]], активированном на блоке 19,250,000 2024-02-05. Spiral принёс изменения уровня исполнения из обновления Shanghai в Ethereum, среди них опкод `PUSH0`, и не включил `PREVRANDAO` (EIP-4399) и выводы средств (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). Самое новое обновление в списке обновлений сети это Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] всё ещё черновик без блока активации.

ETC так и не принял рынок комиссий EIP-1559. [[mystique]] не включил EIP-1559 и опкод `BASEFEE` (EIP-3198), потому что они противоречат монетарной политике ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Контракт, читающий `block.basefee`, в ETC завершается ошибкой.

Значит, ближайшая настройка Ethereum это Shanghai без базовой комиссии. Компилируйте с целевой версией EVM Shanghai. Компилятор Solidity и Foundry по умолчанию нацелены на более новые версии (сегодня это Osaka и Prague), а их опкодов `MCOPY`, `TSTORE` и `TLOAD` в ETC нет ([документация Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [документация Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth с генезисом ETC

[[core-geth]] это клиент, который в точности следует правилам ETC, поэтому частная сеть на Core-Geth даёт самый достоверный devnet. Два его встроенных режима разработки не соответствуют Mainnet. В v1.12.23 команда `geth --dev` запускает сеть на proof of authority с правилами Ethereum Shanghai после The Merge, включая базовую комиссию, а `geth --dev.pow` запускает сеть на Proof of Work с правилами в духе ETC, которые заканчиваются на Istanbul, поэтому она отклоняет `PUSH0`. Режима ETC Mainnet нет ни в одном из них. Он есть в сети из вашего собственного файла генезиса.

Сохраните это как `etc-dev.json`. Файл включает все обновления ETC вплоть до Spiral на блоке 0, выплачивает награду за блок ETC и пополняет один аккаунт на 1,000 тестовых ETC. Адрес это первый тестовый аккаунт по умолчанию в Foundry и Hardhat, поэтому его ключ у их инструментов уже есть.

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

Настройки форков взяты из того, что `geth dumpgenesis --mordor` выводит для Mordor, причём все блоки установлены в 0. Не указывайте network ID в файле, а передавайте его в командной строке. Когда network ID был внутри блока config, v1.12.23 записывал генезис, а затем при запуске аварийно завершался при каждой нашей попытке.

Запишите генезис, затем запустите узел с включённым майнингом и без пиров.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` отключает проверку Proof of Work в узле, благодаря чему блоки обходятся дёшево. Майнер всё равно строит датасет Ethash размером около 1 GB перед первым блоком, и на нашей машине блок 1 появился примерно через полторы минуты. После этого узел майнил блок каждые несколько секунд и выплачивал 5 ETC на etherbase, это награда первой эры ETC. Направьте кошелёк или инструмент развёртывания на `http://127.0.0.1:8545` с chain ID 1337.

Мы выполнили эти команды с Core-Geth v1.12.23 в Linux и проверили правила, пробуя опкоды. `PUSH0` работал, а `BASEFEE`, `TLOAD`, `MCOPY` и `BLOBHASH` отклонялись, как и в Mainnet. Собственное [руководство Core-Geth по частным сетям](https://etclabscore.github.io/core-geth/tutorials/private-network/) описывает конфигурации из нескольких узлов и использует настройки форков в стиле Ethereum.

## Anvil и Hardhat

Локальные симуляторы запускаются за секунду и сбрасываются между прогонами тестов, что удобно для модульных тестов. Ни у одного из них нет режима ETC, поэтому задайте хардфорк Shanghai и chain ID 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Мы запускали это с Anvil 1.8.6. Он сообщал chain ID 61 и отклонял опкоды Cancun. Без `--hardfork` Anvil работает по новейшим правилам Ethereum, где `TLOAD` и `MCOPY` работают ([справочник Anvil](https://getfoundry.sh/anvil/reference/)). Chain ID меняет только то, что сообщает узел и как подписываются транзакции, но не правила.

Hardhat принимает те же две настройки в конфигурации сети. Хардфорк по умолчанию это Osaka в Hardhat 3 и Prague в Hardhat 2 ([конфигурация Hardhat](https://hardhat.org/docs/reference/configuration)). Мы взяли это из документации и не запускали.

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

Оба симулятора сохраняют EIP-1559 при Shanghai. В блоках есть базовая комиссия, `BASEFEE` работает и транзакции типа 2 принимаются, чего в ETC нет. Тест, который здесь проходит и затрагивает `block.basefee` или поля EIP-1559, в Mainnet провалится. Перед развёртыванием прогоните те же тесты на devnet с Core-Geth или в Mordor.

## Hyperledger Besu

Besu годами поддерживал ETC, но ни один из актуальных релизов этого не делает. В Besu 26.2.0 удалили ETC и Mordor вместе со всеми хардфорками ETC ([примечания к релизу](https://github.com/besu-eth/besu/releases/tag/26.2.0)), а в 26.8.1 убрали сеть `dev` ([примечания к релизу](https://github.com/besu-eth/besu/releases/tag/26.8.1)). [[besu-etc-plugin|Besu ETC Plugin]] возвращает в Besu ETC Mainnet и Mordor ([README](https://github.com/besu-etc/besu-etc-plugin)) и не описывает сеть для разработки. Для devnet ETC используйте Core-Geth.
