---
title: Тестовая сеть Morden Classic
aliases: [Morden, Morden Classic]
summary: Первая тестовая сеть Ethereum на Proof of Work 2015 года, которую на стороне Classic поддерживали под названием Morden Classic и перестали поддерживать силами сообщества с обновлением Phoenix 2020 года.
translation: machine
---

Morden был тестовой сетью на Proof of Work, запущенной вместе с Ethereum в 2015 году и майнившейся на Ethash. [Публикация о запуске Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) кратко излагает её историю.

> 2015 Genesis вместе с Ethereum, Ethash Proof-of-Work, в 2016 проблемы со Starting Nonce `2**20`, в 2017 Ethereum Foundation забросил сеть, в 2017 Morden Classic

Когда Ethereum Foundation оставил сеть, клиенты Ethereum Classic продолжили поддерживать её как Morden Classic с chain ID 62, network ID 2 и монетой Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic запускал её командой `geth --testnet`, а Parity Ethereum командой `parity --chain morden`. Multi-Geth её никогда не поддерживал ([eth-classic/morden](https://github.com/eth-classic/morden)).

Обновления ETC проходили в Morden до Mainnet. [[atlantis]] активировался на блоке 4,729,274 в июле 2019 года ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)), а [[agharta]] на блоке 5,000,381 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Ей на смену должна была прийти [[mordor]], запущенная 2019-10-04. Затем [[ecip-1088]], обновление [[phoenix]], прекратил поддержку.

> И клиент Geth Classic, и тестовая сеть Morden больше не будут поддерживаться сообществом и не получат обновлений _Phoenix_.

В октябре 2021 года опубликовали два bootnode для всех, кто хочет заархивировать сеть. README называет OpenEthereum v3.2.6, Parity Ethereum v2.7.2 и Classic Geth v6.1.12 клиентами, которые всё ещё знают её последнюю конфигурацию, и отмечает, что ненулевой starting nonce не позволяет Geth, Multi-Geth и Core-Geth синхронизировать её ([eth-classic/morden](https://github.com/eth-classic/morden)).
