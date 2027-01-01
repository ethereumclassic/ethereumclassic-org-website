---
summary: La actualización de ETC de 2024 que incorporó los cambios de la EVM de Shanghai, entre ellos PUSH0, en el bloque 19,250,000. MESS se desactivó en el mismo bloque.
caption: Los cambios de Shanghai. MESS se desactiva.
translation: machine
---

Spiral llevó a Ethereum Classic funciones de la actualización Shanghai de Ethereum, para seguir siendo compatible con Ethereum.

El anuncio: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral se activó en el bloque 19,250,000, minado el 2024-02-05 a las 01:37 UTC, tras probarse en Mordor desde el bloque 9,957,000. [[ecip-1109]] incluye EIP-3651 (COINBASE «caliente»), EIP-3855 (PUSH0), EIP-3860 (límite y medición del initcode) y EIP-6049 (aviso de obsolescencia de SELFDESTRUCT). Deja fuera EIP-4399, así que en ETC el opcode 0x44 sigue devolviendo la dificultad del bloque, y EIP-4895, ya que ETC no tiene validadores. [[ecip-1110]] fijó el mismo bloque para desactivar MESS, consulta [[mess-off]].
