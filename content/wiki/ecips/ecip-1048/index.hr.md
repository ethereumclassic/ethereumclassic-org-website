---
title: Konsenzusni protokol Clique s dokazom ovlasti
summary: Konsenzus Clique s dokazom ovlasti, preuzet iz Ethereumova EIP-225 godine 2019. za ETC testnu mrežu Kotti namijenjenu raznim klijentima.
aliases: [ECIP-1048]
translation: machine
---

Clique za go-ethereum potječe iz pera Pétera Szilágyija kao [EIP-225](https://github.com/ethereum/EIPs/issues/225) i nastao je nakon spam napada 2017. na Ethereumovu testnu mrežu Ropsten s dokazom rada. Ovlašteni potpisnici naizmjence pečate blokove i glasanjem uvode ili isključuju druge potpisnike, pri čemu se koriste postojeća polja zaglavlja, pa ga klijenti mogu dodati uz malo koda.

[[talha-cross]] otvorio je 2019-01-07 [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) kako bi ga preuzeo kao ECIP-1048 „in preparation of the Kotti cross-client proof-of-authority testnet” (u pripremi za testnu mrežu Kotti s dokazom ovlasti za razne klijente). Spojen je 2019-01-14 i ima status Final. Na njemu radi testna mreža [[kotti|Kotti]].
