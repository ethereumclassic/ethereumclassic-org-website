---
summary: "Plugin que añade las reglas del protocolo Ethereum Classic a Hyperledger Besu, para que Besu pueda sincronizar y validar ETC."
translation: machine
---

Betc es el Besu ETC Plugin. Añade las reglas de Ethereum Classic y Mordor a [Besu](https://github.com/hyperledger/besu), un cliente de Ethereum escrito en Java. Necesita puntos de extensión que el Besu original no tiene, así que los archivos incluyen un Besu compilado a partir del fork [besu-etc/besu](https://github.com/besu-etc/besu).

La versión 26.6.1-etc se publicó el 2026-07-03 y cubre las reglas hasta Spiral. Está construida sobre Besu 26.6.1, la última línea antes de que Besu eliminara la prueba de trabajo. En la misma página hay una versión preliminar del plugin sobre un Besu más reciente, con sus propias comprobaciones de prueba de trabajo. Ninguna de las dos admite todavía Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
