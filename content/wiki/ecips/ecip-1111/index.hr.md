---
title: Tržište osnovne naknade i preusmjeravanje
summary: Temeljni Olympia ECIP. Aktivirao bi EIP-1559 i EIP-3198 na ETC-u i uplaćivao osnovnu naknadu na fiksnu adresu trezora umjesto da je spaljuje.
aliases: [ECIP-1111]
translation: machine
---

[[cody-burns]] i [[chris-mercer]] izradili su ECIP-1111 2025-07-04 kao prvi od Olympia ECIP-ova. ETC blog otvorio ih je za pregled zajednice istog dana.

ECIP preuzima tržište naknada iz EIP-1559 i opkod BASEFEE (0x48) iz Ethereumove nadogradnje [[london]]. Dok Ethereum spaljuje osnovnu naknadu, ECIP-1111 uplaćuje je na adresu `SOVEREIGNTY_VAULT` zapisanu u konfiguraciji lanca svakog klijenta, pa promjena te adrese zahtijeva novi hard fork. Uplata se obavlja unutar prijelaza stanja svake transakcije kao izravan upis stanja računa i ne izvršava se nikakav kod ugovora. Nagrade za blok prema [[ecip-1017]] i prioritetne napojnice rudarima ostaju nepromijenjene.

Osnovna naknada počinje od 1 gwei na bloku forka, a zaseban trajni minimum od 1 gwei primjenjuje se na svakom sljedećem bloku. Sam račun trezora određen je u [[ecip-1112]]. Alternative koje osnovnu naknadu usmjeravaju rudarima su [[ecip-1116]] i [[ecip-1120]]. Aktivacijski blokovi za Mordor i mainnet još nisu određeni (TBD), a ECIP ima status Draft.
