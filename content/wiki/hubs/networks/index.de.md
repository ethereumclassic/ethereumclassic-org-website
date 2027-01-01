---
title: Netzwerke
summary: Das Mainnet von Ethereum Classic, das Testnet Mordor und die Testnets davor, mit Chain-IDs, sowie eine Anleitung, wie Sie für die Entwicklung ein eigenes privates Netzwerk betreiben.
sections:
  - title: Aktive Netzwerke
  - title: "Eingestellte Testnets"
translation: machine
---

Ethereum Classic hat ein Mainnet mit der Chain-ID 61 und ein öffentliches Testnet, [[mordor]], mit der Chain-ID 63. Mordor wird wie das Mainnet mit Etchash gemint und erhält jedes Upgrade vor dem Mainnet, dort können Sie also einen Vertrag öffentlich ausprobieren, bevor er live geht. Seine Münze hat keinen Wert und stammt aus Faucets oder daraus, dass Sie sie selbst mit `geth --mordor --mine` in Core-Geth minen.

Für die tägliche Arbeit ist ein öffentliches Testnet zu langsam. Eine private Chain auf dem eigenen Rechner mint einen Block in dem Moment, in dem Sie eine Transaktion senden, und lässt sich in Sekunden verwerfen und neu starten. [[local-devnet]] zeigt, wie Sie eine solche Chain mit Core-Geth oder einem lokalen Simulator betreiben, eingestellt auf dieselben EVM-Regeln wie das Mainnet.

ETC hält seine EVM bis auf einige Sonderfälle im Einklang mit der von Ethereum, sodass sich Verträge, die auf einem Ethereum-Testnet funktionieren, auf ETC genauso verhalten. Unterschiede zeigen sich dort, wo ein Ethereum-Upgrade auf ETC noch nicht übernommen wurde. Testen Sie vor einem Mainnet-Release auf Mordor, um solche Fälle zu erkennen.

Vor Mordor gab es mehrere ETC-Testnets gleichzeitig. Mordor startete am 2019-10-04 als Ersatz für Morden, Kensington und Nazgul ([Ankündigung zum Start](/blog/2019-10-04-mordor-testnet-launch/)), und Kotti, ein Proof-of-Authority-Netzwerk, lief bis 2023 daneben.

Wenn ein Faucet nicht funktioniert, bitten Sie im Raum dev-general des [Discord](/channels/) von Ethereum Classic um Testnet-Guthaben. [[chainlist|Chainlist]] fügt Mordor mit seinen RPC-Endpunkten und seinem Explorer einer Web3-Wallet hinzu ([Mordor auf Chainlist](https://chainlist.org/chain/63)).
