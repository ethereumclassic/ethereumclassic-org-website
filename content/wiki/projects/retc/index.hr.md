---
summary: Klijent na jeziku Rust za Ethereum Classic i Mordor, izgrađen na neizmijenjenom izvornom Rethu, s vlastitom sinkronizacijom za dokaz rada, rudarenjem i ETC pravilima.
translation: machine
---

Retc pokreće Ethereum Classic i Mordor na [Rethu](https://github.com/paradigmxyz/reth), Ethereum klijentu napisanom u jeziku Rust. Reth nema dokaz rada, pa Retc donosi vlastitu sinkronizaciju, Etchash provjere i rudarenje, a Rethov kod ostavlja neizmijenjenim. Ponuđen je pod licencijama Apache 2.0 i MIT.

Projekt ga naziva novim kodom koji treba smatrati eksperimentalnim. Prvo izdanje, v0.1.0, izašlo je 2026-12-31 s binarnim datotekama za Linux i za Mac računala s Appleovim čipom. Za izgradnju iz izvornog koda potreban je Rust 1.100 ili noviji. Nema snap sinkronizaciju. Čvor ili ponovno izvršava lanac od genesisa ili kreće od snimke koju projekt objavljuje, pomoću `retc download`.

Rudari se spajaju putem `eth_getWork` i `eth_submitWork`. Pravila za Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) nalaze se na grani `forks/wasp`. Naredbe se nalaze na [stranici PQAI](/pqai/#retc).
