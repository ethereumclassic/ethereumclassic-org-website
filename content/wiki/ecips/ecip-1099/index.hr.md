---
title: Kalibracija trajanja epohe
summary: Etchash. Udvostručuje duljinu Ethash epohe na 60.000 blokova kako bi usporio rast DAG-a, a aktiviran je u forku Thanos na bloku 11.700.000.
aliases: [ECIP-1099, Etchash]
translation: machine
---

ECIP-1099 od 2020-09-10 potječe iz pera Lukea Williamsa (iquidus) i zamišljen je kao zamjena za [[ecip-1043]]. Ethash povećava svoj DAG svakih 30.000 blokova, a potkraj 2020. DAG se približio veličini od 4 GB, što bi uskoro s mreže istisnulo GPU-ove s 4 GB. ECIP-1099 udvostručuje duljinu epohe na 60.000 blokova uz zadržavanje starog rasporeda seedova, čime se smanjuje veličina DAG-a i prepolovljuje brzina njegova rasta. Izmijenjeni algoritam zove se Etchash.

Aktiviran je u hard forku [[thanos]] na bloku 11.700.000 (epoha 390) 2020-11-28, a na Mordoru na bloku 2.520.000. Kotti, testna mreža s dokazom ovlasti, nije trebala izmjene. Implementirali su ga Core-Geth i Hyperledger Besu, a za rudarenje su ga podržali ETC Labsova biblioteka go-etchash i open-etc-pool. ECIP ima status Final.
