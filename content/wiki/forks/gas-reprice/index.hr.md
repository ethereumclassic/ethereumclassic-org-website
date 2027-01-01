---
title: Nove cijene gasa
summary: Prvi vlastiti hard fork ETC-a, u bloku 2.500.000 dana 2016-10-25. Preuzeo je nove cijene gasa iz EIP-150 kako bi zaustavio spam napade iz 2016. na opkodove koji intenzivno koriste ulaz i izlaz.
caption: IO opkodovi postaju skuplji nakon spama 2016.
translation: machine
---

U listopadu 2016. i Ethereum i Ethereum Classic pogodio je spam transakcijama koje su koristile opkodove s cijenom daleko nižom od njihova troška za čvorove. Sinkronizacija se usporila, a valjane transakcije dugo su čekale na blok. Ethereum je to popravio nadogradnjom Tangerine Whistle u bloku 2.463.000. Ethereum Classic preuzeo je iste izmjene gasa iz EIP-150 kao [[ecip-1015]], čiji je autor Cody W Burns, i aktivirao ih u vlastitom bloku 2.500.000 dana 2016-10-25.

EIP-150 povisio je cijenu gasa za `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` i `SELFDESTRUCT` te ograničio gas koji poziv može proslijediti na 63/64 preostalog. ECIP je obuhvatio i koordinaciju, odnosno dostavljanje izdanja klijenata Classic Geth i Parity poolovima, mjenjačnicama i novčanicima.

Fork je prošao bez razdvajanja mreže. Bila je to prva nadogradnja protokola na Ethereum Classicu nakon događaja [[dao-fork]].

Objava: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
