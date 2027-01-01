---
title: "Clique, ein Proof-of-Authority-Konsensprotokoll"
summary: "Der Proof-of-Authority-Konsens Clique, 2019 aus Ethereums EIP-225 für Kotti übernommen, das clientübergreifende ETC-Testnet."
translation: machine
---

Péter Szilágyi schrieb Clique für go-ethereum als [EIP-225](https://github.com/ethereum/EIPs/issues/225), nach den Spam-Angriffen von 2017 auf Ropsten, das Proof-of-Work-Testnet von Ethereum. Autorisierte Unterzeichner versiegeln abwechselnd Blöcke, und Unterzeichner wählen andere Unterzeichner hinein oder hinaus. Dafür werden bestehende Header-Felder genutzt, sodass Clients das Verfahren mit wenig Code ergänzen können.

[[talha-cross]] eröffnete am 2019-01-07 [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7), um es als ECIP-1048 „in Vorbereitung des clientübergreifenden Proof-of-Authority-Testnets Kotti“ zu übernehmen. Der PR wurde am 2019-01-14 gemergt und ist Final. Das Testnet [[kotti|Kotti]] läuft damit.
