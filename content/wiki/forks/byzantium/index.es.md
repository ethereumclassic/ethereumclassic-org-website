---
summary: La actualización de Ethereum de 2017 que añadió REVERT, STATICCALL y precompilados zk. ETC adoptó sus cambios de la EVM en Atlantis en 2019, sin el retraso de la bomba ni el recorte de la recompensa.
caption: REVERT, STATICCALL y precompilados para zk-SNARKs.
translation: machine
---

Byzantium se activó en Ethereum en el bloque 4,370,000 el 2017-10-16. Añadió los opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` y `STATICCALL`, precompilados para operaciones sobre la curva `alt_bn128` y exponenciación modular, códigos de estado en los recibos y una fórmula de dificultad que tiene en cuenta los bloques tío. EIP-649 retrasó la bomba de dificultad y redujo la recompensa por bloque de 5 a 3 ETH.

Ethereum Classic adoptó los cambios de la EVM y de los recibos, además de EIP-100, en [[atlantis]] en el bloque 8,772,000 el 2019-09-12 ([[ecip-1054]]). EIP-649 no formó parte de ella. ETC ya había eliminado su bomba con la [[defuse-difficulty-bomb]] y fija las recompensas según [[ecip-1017]].
