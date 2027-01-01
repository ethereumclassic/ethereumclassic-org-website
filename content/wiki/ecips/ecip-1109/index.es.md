---
title: Actualizaciones de la EVM y del protocolo Spiral
summary: La Meta ECIP del hard fork Spiral, que llevó a ETC cambios de la EVM de Shanghai como PUSH0 en el bloque 19,250,000, el 2024-02-05.
translation: machine
---

Christos Ziogas, [[diego-ll]] y [[meowsbits]], de la [[etc-cooperative]], crearon ECIP-1109 el 2023-05-10. Adopta cuatro EIP de la actualización [[shanghai]] de Ethereum. Son EIP-3651 (COINBASE «caliente»), EIP-3855 (el opcode PUSH0), EIP-3860 (un límite de tamaño y un medidor de gas para el initcode) y EIP-6049 (un aviso de obsolescencia de SELFDESTRUCT).

Deja fuera EIP-4399 (PREVRANDAO) y EIP-4895 (retiradas de la beacon chain), que dependen de la prueba de participación. En ETC el opcode 0x44 sigue devolviendo la dificultad del bloque.

Mordor activó los cambios en el bloque 9,957,000, en noviembre de 2023. La mainnet lo hizo en el bloque 19,250,000, el 2024-02-05 a las 01:37 UTC, con [[core-geth]] v1.12.17 como la versión que incorporaba el soporte. MESS se desactivó en el mismo bloque conforme a [[ecip-1110]]. El estado de la ECIP es Final.
