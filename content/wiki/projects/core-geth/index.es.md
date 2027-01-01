---
summary: Cliente en Go para Ethereum Classic y la testnet Mordor, derivado de go-ethereum que incorpora sus versiones, mantenido por Diego LL.
translation: machine
---

Core-Geth es un derivado de [go-ethereum](https://github.com/ethereum/go-ethereum) que conserva la RPC, la CLI y la estructura de almacenamiento de origen, y añade configuración para Ethereum Classic, la testnet Mordor y otras cadenas de prueba de trabajo. Ethereum Classic Core lo anunció el 2020-03-05 como una distribución de go-ethereum. El 2020-05-21 ETC Labs Core publicó una guía para los operadores de nodos que pasaban de Parity a Core-Geth.

[[etc-cooperative]] anunció el 2021-12-22 que financiaba el desarrollo de Core-Geth. [[diego-ll]] mantiene hoy el cliente. Las versiones se publican desde el repositorio `etclabscore/core-geth` con licencia LGPL-3.0, con compilaciones para Linux, macOS, Windows y varias plataformas ARM. La última versión en el momento de escribir esto es la v1.12.23, publicada el 2026-08-14, que incorpora la decodificación diferida de mensajes p2p de go-ethereum.

El cliente sincroniza en modo snap o full y conserva la historia completa con `--gcmode archive`. El texto de [[ecip-1100]] usa `etclabscore/core-geth` como implementación de referencia de MESS.

El trabajo en Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) está en la rama `forks/wasp` y, a fecha de 2026-12-28, no forma parte de ninguna versión. La mayoría de los nodos de la red ejecutan Core-Geth, y la [página de PQAI](/pqai/) tiene los comandos de los otros cuatro.
