---
title: Hyperledger Besu nimmt ETC auf
summary: Zwischen 2019-11-08 und 2019-11-15 mergte Hyperledger Besu vier Pull Requests von ChainSafe für Ethereum Classic, die am 2019-11-20 in Besu 1.3.5 erschienen.
caption: Der Java-Client übernimmt die ETC-Unterstützung von ChainSafe.
translation: machine
---

Am 2019-09-10 gab [[bob-summerwill]] bekannt, dass die [[etc-cooperative]] „ChainSafe finanziert, um die Unterstützung für Ethereum Classic in der Codebasis von Hyperledger Besu zu implementieren“ ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Der Code stammte von Edward Mack auf Branches von [[chainsafe]]. PR 176, gemergt am 2019-11-08, ergänzte „das Einlesen der Konfiguration für das Classic-Netzwerk und das Kotti-Testnetzwerk“ sowie einen Peer-Validator für den Block der DAO-Fork ([PR 176](https://github.com/besu-eth/besu/pull/176)). Es folgten die ETC-Forks. [[die-hard|DieHard]] (ECIP-1010 und ECIP-1015) wurde am 2019-11-12 gemergt ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] mit der Geldpolitik von ECIP-1017 am 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) und [[atlantis]] am 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, veröffentlicht am 2019-11-20, führte alle vier mit dem Vermerk „thanks to edwardmack“ auf ([Release](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] schrieb später: „Die ETC Cooperative finanzierte die Integration der ETC-Unterstützung in die Master-Software von Hyperledger Besu, daher ist es keine nachgelagerte Version des Master, wie es Core Geth ist“ ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
