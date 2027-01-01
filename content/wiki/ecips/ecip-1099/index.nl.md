---
title: De duur van een epoch bijstellen
summary: Etchash. Verdubbelt de lengte van een Ethash-epoch naar 60,000 blokken om de groei van de DAG te vertragen, actief geworden in de Thanos-fork bij blok 11,700,000.
translation: machine
---

Luke Williams (iquidus) schreef ECIP-1099 op 2020-09-10 als vervanging voor [[ecip-1043]]. Ethash laat zijn DAG elke 30,000 blokken groeien, en eind 2020 was de DAG bijna 4 GB, wat GPU's met 4 GB al snel van het netwerk zou verdringen. ECIP-1099 verdubbelt de lengte van een epoch naar 60,000 blokken en behoudt het oude seedschema, wat de DAG verkleint en de groeisnelheid halveert. Het aangepaste algoritme heet Etchash.

Het werd op 2020-11-28 actief in de [[thanos]] hard fork bij blok 11,700,000 (epoch 390), en bij blok 2,520,000 op Mordor. Kotti, een testnet met proof of authority, had geen wijziging nodig. Core-Geth en Hyperledger Besu implementeerden het, en de go-etchash-bibliotheek van ETC Labs en open-etc-pool ondersteunden het voor mining. De ECIP is Final.
