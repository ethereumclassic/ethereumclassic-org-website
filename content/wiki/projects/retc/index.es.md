---
summary: "Cliente en Rust para Ethereum Classic y Mordor, construido sobre Reth original sin modificar, con su propia sincronización de prueba de trabajo, minería y reglas de ETC."
translation: machine
---

Retc ejecuta Ethereum Classic y Mordor sobre [Reth](https://github.com/paradigmxyz/reth), un cliente de Ethereum escrito en Rust. Reth no tiene prueba de trabajo, así que Retc aporta su propia sincronización, las comprobaciones de Etchash y la minería, y deja el código de Reth sin modificar. Se ofrece bajo las licencias Apache 2.0 y MIT.

El proyecto lo describe como código nuevo que debe tratarse como experimental. La primera versión, v0.1.0, salió el 2026-12-31 con binarios para Linux y para Mac con chip de Apple. Para compilarlo desde el código fuente hace falta Rust 1.100 o posterior. No tiene sincronización snap. Un nodo vuelve a ejecutar la cadena desde el génesis o parte de una instantánea que el proyecto publica, con `retc download`.

Los mineros se conectan mediante `eth_getWork` y `eth_submitWork`. Las reglas de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) están en la rama `forks/wasp`. La [página de PQAI](/pqai/#retc) tiene los comandos.
