---
title: DAO-Fork
summary: Bei Block 1,920,000 verschob Ethereum am 2016-07-20 die Ether der DAO in einen Rückerstattungs-Contract. ETC ist die Chain, die ohne diese Zustandsänderung weiterlief.
aliases: [Die Spaltung]
caption: Ethereum schreibt den State um, um die Gelder aus The DAO zurückzuerstatten. ETC lehnt ab.
translation: machine
---

Auf dieser Chain gab es keine Fork. Nach dem [[dao-hack]] im Juni 2016 lieferte Ethereum eine Hard Fork aus, die am 2016-07-20 bei Block 1,920,000 eine irreguläre Zustandsänderung vornahm. Sie verschob die Guthaben der DAO und ihrer Child DAOs, rund 12 Millionen ETH, in einen WithdrawDAO-Contract unter `0xbf4ed7b27f1d666546e30d74d50d173d20bca754`, wo Inhaber von DAO-Token 1 ETH je 100 DAO-Token zurückfordern konnten.

Clients, die der Fork folgten, wechselten auf den neuen State. Der Beitrag der Ethereum Foundation zur Ankündigung der Fork riet Nutzern, die auf der ursprünglichen Chain bleiben wollten, den Client mit dem Flag `--oppose-dao-fork` zu starten, und warnte vor dem Replay von Transaktionen zwischen den beiden Chains. Die Miner und Nutzer, die das unveränderte Ledger beibehielten, wurden zu Ethereum Classic. Block 1,920,000 ist auf ETC ein gewöhnlicher Block, und vier Tage später begann auf Poloniex der Handel mit ETC ([[etc-trading]]).
