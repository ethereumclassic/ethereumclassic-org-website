---
title: "Epochendauer anpassen"
summary: "Etchash. Verdoppelt die Epochenlänge von Ethash auf 60,000 Blöcke, um das Wachstum des DAG zu bremsen, mit der Thanos-Fork bei Block 11,700,000 aktiviert."
translation: machine
---

Luke Williams (iquidus) schrieb ECIP-1099 am 2020-09-10 als Ersatz für [[ecip-1043]]. Ethash lässt seinen DAG alle 30,000 Blöcke wachsen, und Ende 2020 war der DAG fast 4 GB groß, was GPUs mit 4 GB bald aus dem Netzwerk gedrängt hätte. ECIP-1099 verdoppelt die Epochenlänge auf 60,000 Blöcke und behält das alte Seed-Schema bei, was die Größe des DAG verringert und seine Wachstumsrate halbiert. Der geänderte Algorithmus heißt Etchash.

Aktiviert wurde er mit der Hard Fork [[thanos]] bei Block 11,700,000 (Epoche 390) am 2020-11-28 und bei Block 2,520,000 auf Mordor. Kotti, ein Proof-of-Authority-Testnet, brauchte keine Änderung. Core-Geth und Hyperledger Besu implementierten ihn, und die Bibliothek go-etchash von ETC Labs sowie open-etc-pool unterstützten ihn für das Mining. Der ECIP ist Final.
