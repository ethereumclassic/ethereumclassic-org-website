---
title: Testnet Kensington
summary: Una testnet de prueba de trabajo con Ethash de corta vida, de junio de 2019, creada para probar la actualización Atlantis en varios clientes y sustituida por Mordor ese octubre.
translation: machine
---

Kensington fue una testnet temporal de prueba de trabajo para probar [[atlantis]] antes de la mainnet. Sus archivos de configuración se subieron al repositorio [eth-classic/kensington](https://github.com/eth-classic/kensington) el 2019-06-04, con Atlantis fijada para el bloque 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

El [artículo del lanzamiento de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) la describe así.

> Génesis en 2019, prueba de trabajo Ethash, Görli Testnet Initiative y ChainSafe, pruebas puntuales de `Atlantis`, Morden - nonce inicial = Kensington, soporte de todos los clientes

Los archivos génesis indican chain ID 1337 e ID de red 88 ([génesis de Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). El chain ID 1337 es también el valor por defecto de varias cadenas de desarrollo locales, así que una billetera que todavía tenga guardada Kensington confundirá ambas. Podían unirse a ella Parity Ethereum 2.4.7, Geth Classic 6.0.6 y Multi-Geth 1.9.1 o posteriores.

En octubre de 2019 el repositorio se actualizó para indicar que la [[mordor]] la había sustituido.
