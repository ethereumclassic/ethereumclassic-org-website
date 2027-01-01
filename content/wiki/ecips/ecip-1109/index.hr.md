---
title: Nadogradnje EVM-a i protokola Spiral
summary: Meta ECIP za hard fork Spiral, koji je 2024-02-05 na bloku 19.250.000 donio na ETC izmjene EVM-a iz Shanghaija kao što je PUSH0.
aliases: [ECIP-1109]
translation: machine
---

Christos Ziogas, [[diego-ll]] i [[meowsbits]] iz organizacije [[etc-cooperative]] izradili su ECIP-1109 2023-05-10. Preuzima četiri EIP-a iz Ethereumove nadogradnje [[shanghai]]. To su EIP-3651 (topli COINBASE), EIP-3855 (opkod PUSH0), EIP-3860 (ograničenje veličine i obračun gasa za initcode) i EIP-6049 (obavijest o zastarijevanju SELFDESTRUCT-a).

Izostavlja EIP-4399 (PREVRANDAO) i EIP-4895 (povlačenja s beacon lanca), koji ovise o dokazu uloga. Na ETC-u opkod 0x44 i dalje vraća težinu bloka.

Mordor je aktivirao izmjene na bloku 9.957.000 u studenom 2023. Mainnet je uslijedio na bloku 19.250.000, 2024-02-05 01:37 UTC, a podršku je donijelo izdanje [[core-geth]] v1.12.17. MESS je isključen na istom bloku prema [[ecip-1110]]. ECIP ima status Final.
