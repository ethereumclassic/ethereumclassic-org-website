---
title: Calibrar la duración de las épocas
summary: Etchash. Duplica la duración de la época de Ethash hasta 60,000 bloques para frenar el crecimiento del DAG, activada en el fork Thanos en el bloque 11,700,000.
translation: machine
---

Luke Williams (iquidus) escribió ECIP-1099 el 2020-09-10 como sustituta de [[ecip-1043]]. Ethash hace crecer su DAG cada 30,000 bloques, y a finales de 2020 el DAG se acercaba a los 4 GB, lo que pronto dejaría fuera de la red a las GPU de 4 GB. ECIP-1099 duplica la duración de la época hasta 60,000 bloques conservando el antiguo calendario de semillas, lo que reduce el tamaño del DAG y divide a la mitad su ritmo de crecimiento. El algoritmo modificado se llama Etchash.

Se activó en el hard fork [[thanos]], en el bloque 11,700,000 (época 390), el 2020-11-28, y en el bloque 2,520,000 en Mordor. Kotti, una testnet de prueba de autoridad, no necesitó cambios. Core-Geth y Hyperledger Besu la implementaron, y la biblioteca go-etchash de ETC Labs y open-etc-pool la admitieron para la minería. El estado de la ECIP es Final.
