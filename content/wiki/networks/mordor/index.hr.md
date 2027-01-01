---
title: Testna mreža Mordor
summary: Glavna testna mreža Ethereum Classica, Etchash lanac s dokazom rada i chain ID-em 63, pokrenuta u listopadu 2019. kao zamjena za Morden, Kensington i Nazgul.
translation: machine
---

Mordor je najavljen 2019-10-04 kao testna mreža s Ethash dokazom rada i poštenim pokretanjem, koju podržavaju svi klijenti ETC-a i koja je trebala zamijeniti testne mreže [[morden|Morden]], [[kensington|Kensington]] i [[nazgul|Nazgul]] ([objava o pokretanju](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Njegov genesis blok nosi datum 2019-10-03 u 22:31 UTC ([blok 0](https://etc-mordor.blockscout.com/block/0)). Kao i mainnet, danas se rudari Etchashom, a nadogradnje ETC-a aktiviraju se na Mordoru prije nego što stignu na [[mainnet]].

Kovanica je Mordor Ether (METC), koju dijele volonterski faucetovi ili se rudari lokalno naredbom `geth --mordor --mine` u Core-Gethu ([vodič za testnu mrežu](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). ETC Cooperative održava javnu krajnju točku `https://rpc.mordor.etccooperative.org`, a [[0xrpc]], [[etc-network-info]], [[thirdweb]] i [[blockscout-api-rpc|Blockscout]] nude krajnje točke bez ključa. [[tatum]], [[swiftnodes]], [[getblock]] i [[routemesh]] poslužuju Mordor uz besplatan ključ ili strogo ograničenje broja zahtjeva. Blockscout održava [preglednik blokova](https://etc-mordor.blockscout.com). Faucetovi navedeni u ethereum-lists su [HebeSwap](https://easy.hebeswap.com/#/faucet) i [faucet.mordortest.net](https://faucet.mordortest.net). Konfiguracija se nalazi na [github.com/mordortestnet](https://github.com/mordortestnet).

[[kotti]], umirovljena mreža s dokazom autoriteta, radila je usporedno s Mordorom dok je Core-Geth nije uklonio u srpnju 2023.
