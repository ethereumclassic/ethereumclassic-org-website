---
title: Testna mreža Kensington
summary: Kratkotrajna testna mreža s Ethash dokazom rada iz lipnja 2019., postavljena za isprobavanje nadogradnje Atlantis na više klijenata, koju je u listopadu iste godine zamijenio Mordor.
translation: machine
---

Kensington je bio privremena testna mreža s dokazom rada za isprobavanje nadogradnje [[atlantis]] prije mainneta. Njegove konfiguracijske datoteke postavljene su 2019-06-04 u repozitorij [eth-classic/kensington](https://github.com/eth-classic/kensington), uz Atlantis određen za blok 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

[Objava o pokretanju Mordora](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) navodi ga ovako.

> Genesis 2019., Ethash dokaz rada, Görli Testnet Initiative i ChainSafe, ad hoc testiranje `Atlantis`, Morden - početni nonce = Kensington, podrška svih klijenata

Genesis datoteke navode chain ID 1337 i ID mreže 88 ([Multi-Geth genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Chain ID 1337 zadan je i na nekoliko lokalnih razvojnih lanaca, pa će novčanik u kojem je Kensington još spremljen pobrkati to dvoje. Mreži su se mogli pridružiti Parity Ethereum 2.4.7, Geth Classic 6.0.6 i Multi-Geth 1.9.1 ili noviji.

U listopadu 2019. repozitorij je ažuriran napomenom da ga je zamijenila [[mordor]].
