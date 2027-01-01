---
title: Spiral
summary: Nadogradnja ETC-a iz 2024. godine koja je u bloku 19.250.000 uvela Shanghaijeve izmjene EVM-a, među njima PUSH0. MESS je isključen u istom bloku.
caption: Promjene iz Shanghaija. MESS se isključuje.
translation: machine
---

Spiral je donio značajke Ethereumove nadogradnje Shanghai na Ethereum Classic, kako bi ostao kompatibilan s Ethereumom.

Objava: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral je aktiviran u bloku 19.250.000, izrudarenom 2024-02-05 u 01:37 UTC, nakon testiranja na Mordoru od bloka 9.957.000. [[ecip-1109]] uključuje EIP-3651 (topli COINBASE), EIP-3855 (PUSH0), EIP-3860 (ograničenje i mjerenje gasa za initcode) i EIP-6049 (obavijest o zastarijevanju SELFDESTRUCT). Izostavlja EIP-4399, pa opkod 0x44 na ETC-u i dalje vraća težinu bloka, te EIP-4895, jer ETC nema validatora. [[ecip-1110]] isti je blok odredio za isključivanje MESS-a, pogledajte [[mess-off]].
