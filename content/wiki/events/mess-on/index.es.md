---
title: Se activa MESS
caption: Desde 2020 los clientes se resisten a las reorganizaciones profundas.
summary: Los nodos Core-Geth de la mainnet de ETC empiezan a aplicar en el bloque 11,380,000 MESS (ECBP-1100), una regla de cliente que resiste las reorganizaciones profundas tras los ataques de agosto de 2020.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) se especifica en [[ecip-1100]], creada el 2020-09-09. Es una regla del lado del cliente, no un hard fork. Un nodo exige a un segmento de cadena competidor una dificultad total mayor que la suya, en una proporción que crece con el tiempo transcurrido desde el ancestro común, desde cerca de 1 para los miniforks cortos hasta 31 veces para segmentos de unas siete horas de antigüedad. Los bloques rechazados se conservan como cadena lateral, de modo que una cadena más pesada todavía puede imponerse más adelante.

[[core-geth]] la activó en el bloque 11,380,000, minado el 2020-10-11 a las 06:42 UTC, después de probarla en Mordor desde el bloque 2,380,000. La regla llegó después de los tres ataques del 51% de agosto de 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] desactivó MESS de forma predeterminada en el bloque 19,250,000, el mismo de la actualización [[spiral]] en 2024.
