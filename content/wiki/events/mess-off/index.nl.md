---
title: MESS wordt uitgeschakeld
summary: ECIP-1110 schakelt de reorg-straf uit bij het Spiral-blok, op grond van de redenering dat ETC nu ongeveer 85% van de hashrate bezit die het zou kunnen minen.
aliases: [MESS uit]
translation: machine
---

[[ecip-1110]] schakelde MESS ([[ecip-1100]]) in Core-Geth uit bij blok 19,250,000, het activeringsblok van [[spiral]], gemined op 2024-02-05 om 01:37 UTC ([Blockscout](https://etc.blockscout.com/block/19250000)). Core-Geth v1.12.17 bevatte de wijziging. Op het Mordor-testnet ging ze in bij blok 10,400,000.

De ECIP betoogt dat MESS een noodmaatregel was tegen de veel grotere Proof-of-Work-hashrate van Ethereum, een dreiging die eindigde toen Ethereum in 2022 op Proof of Stake overstapte. Ze schat dat ETC nu "ongeveer 85% van het zichtbare hashrate-aanbod" bezit en stelt dat de kosten van het behouden van MESS, waaronder blootstelling aan bifurcatie-aanvallen en extra werk bij het samenvoegen van upstreamcode, "nu zwaarder wegen dan de risico's die het moest beperken" ([ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)).
