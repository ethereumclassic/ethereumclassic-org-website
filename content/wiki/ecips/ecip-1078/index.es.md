---
title: Actualizaciones de la EVM y del protocolo Phoenix («corrección de Aztlán»)
summary: Parche para Aztlán de 2020, rechazado, que sustituiría EIP-2200 por EIP-1283 con EIP-1706 y añadiría SELFBALANCE, con activación junto a ECIP-1061 en la mainnet.
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) escribió ECIP-1078 el 2020-01-19, después de que la implementación de [[ecip-1061]] de Wei Tang revelara que el texto de Aztlán no coincidía con lo acordado en la llamada de desarrolladores principales del 2019-11-27. En el bloque del hard fork desactivaría EIP-2200, activaría EIP-1283 con EIP-1706 y añadiría el opcode SELFBALANCE de [[ecip-1080]]. Los bloques propuestos eran 976,231 en Mordor, 2,208,203 en Kotti y 10,500,839 en la mainnet, el mismo bloque de la mainnet que Aztlán.

Una llamada de desarrolladores principales del 2020-02-05 la trató como la solución más probable. Después de que las activaciones en las testnets dejaran al descubierto incoherencias entre clientes, la llamada del 2020-02-26 optó en su lugar por un hard fork nuevo, y ECIP-1078 se rechazó en favor de Phoenix ([[ecip-1088]]).
