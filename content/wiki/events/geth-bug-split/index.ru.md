---
title: Ошибка в Geth разделяет сеть ETC
summary: 2021-09-03 ошибка консенсуса в go-ethereum, неделей ранее разделившая Ethereum, разделила Ethereum Classic, и необновлённые узлы Core-Geth v1.12.0 вместе примерно с 20% хешрейта остались в неправильной цепи.
aliases: [CVE-2021-39137]
caption: Эксплойт Geth оставляет необновлённые узлы Core-Geth в цепи меньшинства.
translation: machine
---

Из-за ошибки повреждения памяти в EVM клиента Geth, CVE-2021-39137, уязвимые узлы вычисляли другой корень состояния для специально сконструированной транзакции. В Ethereum ею воспользовались в блоке 13107518, что 2021-08-27 отделило цепь меньшинства ([рекомендация по безопасности на GitHub](https://github.com/advisories/GHSA-9856-9gg9-qcmq), [AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). [[core-geth]] в тот же день выпустил исправление в v1.12.1, которая «устраняет критическую уязвимость безопасности для всех поддерживаемых сетей» ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). В соответствующем pull request говорилось, что изменение «исправляет проблему EVM, вызвавшую разделение Mainnet» ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

2021-09-03 эксплойт добрался до Ethereum Classic. [[stevan-lohja]] написал, что «отвалилось ~20% хешрейта Mainnet ETC», и счёл, что это майнеры и пулы на необновлённом Core-Geth v1.12.0. Операторам Core-Geth нужно было перейти на v1.12.1 или новее. Операторам Hyperledger Besu этого не требовалось, поскольку «уязвимость характерна только для дистрибутивов Go-Ethereum». [[blockscout]], Ethercluster и [[expedition-explorer]] остались в правильной цепи, а в обновлении к посту говорилось, что сеть «восстановилась за 48 часов после применения эксплойта Geth» ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). Суточная эмиссия упала до 20.3k ETC, минимума за два месяца ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
