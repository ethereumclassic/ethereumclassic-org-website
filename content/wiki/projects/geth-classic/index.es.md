---
summary: "Cliente de ETC en Go de Diego LL que sigue a go-ethereum y añade soporte nativo para la mainnet de ETC (--classic) y Mordor."
translation: machine
---

Getc, abreviatura de Go Ethereum Classic, es un fork de [go-ethereum](https://github.com/ethereum/go-ethereum) que sigue sus versiones actuales y añade las reglas de Ethereum Classic y Mordor. Lo mantiene [[diego-ll]], igual que [[core-geth]], que se basa en un go-ethereum más antiguo. Las versiones de Classic Geth de 2016 a 2019 procedían de un fork anterior e independiente.

La versión v1.17.12-etc.1 se publicó el 2026-12-23 para Linux, macOS y Windows. Al minar, apunta a un límite de gas por bloque de 8 millones, y añade la API `trace_`. Las reglas de consenso no cambiaron.

Abre un directorio de datos creado por Core-Geth con su configuración por defecto sin una nueva sincronización, pero en el primer arranque reescribe los ajustes guardados, así que haz antes una copia de seguridad del directorio. Indica `--datadir`, ya que la carpeta por defecto es la que usa el Geth común. Las reglas de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) están en la rama `forks/wasp` y todavía no forman parte de ninguna versión. La [página de PQAI](/pqai/#geth-classic) tiene los comandos.
