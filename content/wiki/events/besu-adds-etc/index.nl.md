---
title: Hyperledger Besu voegt ETC toe
summary: Tussen 2019-11-08 en 2019-11-15 mergede Hyperledger Besu vier pull requests van ChainSafe voor Ethereum Classic, die op 2019-11-20 in Besu 1.3.5 werden uitgebracht.
caption: De Java-client neemt de ETC-ondersteuning van ChainSafe op.
translation: machine
---

Op 2019-09-10 maakte [[bob-summerwill]] bekend dat de [[etc-cooperative]] "ChainSafe financierde om ondersteuning voor Ethereum Classic in de codebase van Hyperledger Besu in te bouwen" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). De code kwam van Edward Mack op branches van [[chainsafe]]. PR 176, gemerged op 2019-11-08, voegde "het inlezen van de configuratie voor het classic-netwerk en het kotti-testnetwerk" toe en een peer-validator voor het blok van de DAO-fork ([PR 176](https://github.com/besu-eth/besu/pull/176)). Daarna volgden de forks van ETC. [[die-hard|DieHard]] (ECIP-1010 en ECIP-1015) werd op 2019-11-12 gemerged ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] met het monetaire beleid van ECIP-1017 op 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) en [[atlantis]] op 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, gepubliceerd op 2019-11-20, vermeldde alle vier met "met dank aan edwardmack" ([release](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] schreef later dat "de ETC Cooperative de integratie van ETC-ondersteuning in de hoofdsoftware van Hyperledger Besu heeft gefinancierd, waardoor het geen downstreamversie van de master is zoals Core Geth dat wel is" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
