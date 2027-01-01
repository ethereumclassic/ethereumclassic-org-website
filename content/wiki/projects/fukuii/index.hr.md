---
summary: Izvršni klijent na jeziku Scala 3 tvrtke Chippr Robotics, nastavak IOHK-ova Mantisa, koji nativno pokreće Ethereum Classic i Mordor s Etchash dokazom rada.
translation: machine
---

Fukuii nastavlja Mantis, Scala klijent koji je Input Output napisao za Ethereum Classic. Održava ga [[chippr-robotics]]. To je zasebna baza koda, koja nije izgrađena na go-ethereumu, Rethu, Nethermindu ni Besuu, a radi na Javi 25 ili novijoj.

Verzija 1.0.0 objavljena je 2026-12-28. Lanac pohranjuje u novom rasporedu, pa čvor koji je radio na ranijoj verziji mora jednom ponovno obaviti sinkronizaciju. SNAP sinkronizacija po zadanom je uključena za Ethereum Classic i Mordor. U izdanju su pravila Waspa iz [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) isključena, bez aktivacijskog bloka za ijednu mrežu. Čvoru prije forka treba kasnije izdanje.

JSON-RPC sluša na 127.0.0.1:8546, a ne na 8545 kao većina drugih klijenata. Rudari se na čvor mogu spojiti putem Stratuma, koji je isključen dok se ne uključi u konfiguraciji. Projekt objavljuje tarball, zip, Java arhivu, Ubuntu paket, instalacijski program za Windows i potpisanu sliku kontejnera. Naredbe se nalaze na [stranici PQAI](/pqai/#fukuii).
