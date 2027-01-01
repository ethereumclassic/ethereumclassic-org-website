---
title: Nadogradnje EVM-a i protokola Mystique
summary: Specifikacija hard forka Mystique, koji je u veljači 2022. na bloku 14.525.000 donio na ETC Ethereumove izmjene iz Londona bez spaljivanja naknade iz EIP-1559.
aliases: [ECIP-1104]
translation: machine
---

Cody Burns napisao je ECIP-1104 2021-07-28. Iz Londona preuzima EIP-3529, koji uklanja povrat gasa za SELFDESTRUCT i smanjuje povrate za SSTORE, te EIP-3541, koji odbija nove ugovore čiji kod počinje bajtom 0xEF.

Izostavlja EIP-1559 i opkod BASEFEE (EIP-3198) jer se spaljena osnovna naknada kosi s monetarnom politikom iz [[ecip-1017]]. Izostavlja i odgodu bombe težine iz EIP-3554, budući da je ETC bombu već uklonio. Aktivacijski blokovi bili su 5.520.000 na Mordoru, 5.578.000 na Kottiju i 14.525.000 na mainnetu, gdje se [[mystique]] aktivirao 2022-02-12. ECIP kao klijente koji ga implementiraju navodi Core-Geth i Hyperledger Besu. ECIP ima status Final.
