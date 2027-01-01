---
title: Atlantis
summary: Nadogradnja ETC-a od 2019-09-12 u bloku 8.772.000 koja je dodala izmjene iz Spurious Dragona i Byzantiuma, među njima REVERT, STATICCALL i statusne kodove u potvrdama transakcija.
caption: Donosi promjene EVM-a iz Byzantiuma.
translation: machine
---

Atlantis je na Ethereum Classic donio preostale Ethereumove izmjene iz Spurious Dragona i Byzantiuma. Aktiviran je u bloku 8.772.000 dana 2019-09-12, kako je određeno u [[ecip-1054]] autora meowsbitsa.

Omogućio je deset EIP-ova. Iz Spurious Dragona došli su čišćenje stabla stanja (EIP-161) i ograničenje veličine koda ugovora (EIP-170). Iz Byzantiuma došli su opkodovi `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` i `STATICCALL`, predkompilirani ugovori za `alt_bn128` i modularno potenciranje, statusni kodovi transakcija u potvrdama (EIP-658) i prilagodba težine koja uračunava uncle blokove (EIP-100).

Značajke Constantinoplea namjerno su izostavljene kako bi se ove izmjene mogle zasebno testirati. Uslijedile su u nadogradnji [[agharta]]. Prije mainneta Atlantis je u lipnju i srpnju 2019. pokrenut na tri mreže, a to su [[kensington|Kensington]] (blok 100), [[kotti]] (blok 716.617) i [[morden|Morden Classic]] (blok 4.729.274).

Objava: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
