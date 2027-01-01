---
summary: Dodatak koji klijentu Nethermind dodaje podršku za ETC mainnet (lanac 61) i Mordor, a pokreće se s --config classic.
aliases: [Nethermind ETC Plugin]
translation: machine
---

Netc je Nethermind ETC Plugin. On [Nethermind](https://github.com/NethermindEth/nethermind), Ethereum klijent napisan u jeziku C#, uči pravilima Ethereum Classica i Mordora. Svako izdanje dolazi kao sam dodatak i kao paket s Nethermindom za Linux, macOS i Windows.

Verzija v2.3.0.2 objavljena je 2026-12-09, izgrađena na Nethermindu 2.3.0. Ispravlja dvije greške konsenzusa na ETC mainnetu, a napomene uz izdanje preporučuju nadogradnju svakom čvoru na mainnetu. Konfiguracije `classic` i `mordor` koriste snap sinkronizaciju i poslužuju JSON-RPC na 127.0.0.1:8545.

Rudari se spajaju putem `eth_getWork` i `eth_submitWork`. Pravila za Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) nalaze se na grani `forks/wasp` i još nisu ni u jednom izdanju. Naredbe se nalaze na [stranici PQAI](/pqai/#nethermind-etc-plugin).
