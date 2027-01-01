---
summary: "Plugin que añade soporte para la mainnet de ETC (cadena 61) y Mordor al cliente Nethermind, que se ejecuta con --config classic."
translation: machine
---

Netc es el Nethermind ETC Plugin. Enseña a [Nethermind](https://github.com/NethermindEth/nethermind), un cliente de Ethereum escrito en C#, las reglas de Ethereum Classic y Mordor. Cada versión se ofrece como el plugin solo y como un paquete con Nethermind para Linux, macOS y Windows.

La versión v2.3.0.2 se publicó el 2026-12-09, construida sobre Nethermind 2.3.0. Corrige dos errores de consenso en la mainnet de ETC, y sus notas recomiendan la actualización a todos los nodos de mainnet. Las configuraciones `classic` y `mordor` usan la sincronización snap y sirven JSON-RPC en 127.0.0.1:8545.

Los mineros se conectan mediante `eth_getWork` y `eth_submitWork`. Las reglas de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) están en la rama `forks/wasp` y todavía no forman parte de ninguna versión. La [página de PQAI](/pqai/#nethermind-etc-plugin) tiene los comandos.
