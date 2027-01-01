---
summary: La actualización de Ethereum del 2025-12-03 que añadió PeerDAS, un límite de gas por transacción y el opcode CLZ. El borrador ECIP-1121 incluye sus EIP de ejecución para ETC, sin los blobs.
caption: Los nodos muestrean los datos de los blobs en lugar de descargarlos enteros.
translation: machine
---

Fusaka (Fulu en la capa de consenso, Osaka en la capa de ejecución) se activó en Ethereum en el bloque 23,935,694 el 2025-12-03 a las 21:49 UTC. EIP-7607 enumera sus cambios. El principal es PeerDAS (EIP-7594), con el que los nodos muestrean los datos de los blobs en lugar de descargarlos enteros. Otros son un límite de gas por transacción de 2^24 (EIP-7825), límites y un mayor coste de gas para `MODEXP` (EIP-7823, EIP-7883), un tamaño máximo de bloque de 10 MiB (EIP-7934), el opcode `CLZ` (EIP-7939) y un precompilado secp256r1 (EIP-7951).

Ethereum Classic no ha activado Fusaka. [[ecip-1121]], un borrador para la actualización propuesta [[olympia]], incluye EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 y EIP-7951 para los clientes de ETC. Aplaza los EIP de blobs, excluye EIP-7917 por estar relacionado con la beacon chain y excluye eth/69 (EIP-7642) porque elimina la dificultad total. No fija un bloque de activación.
