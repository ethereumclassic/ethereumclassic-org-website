---
summary: La actualización de ETC del 2019-09-12, en el bloque 8,772,000, que añadió los cambios de Spurious Dragon y Byzantium, entre ellos REVERT, STATICCALL y los códigos de estado en los recibos.
caption: Incorpora los cambios de la EVM de Byzantium.
translation: machine
---

Atlantis llevó a Ethereum Classic los cambios de Spurious Dragon y Byzantium de Ethereum que faltaban. Se activó en el bloque 8,772,000 el 2019-09-12, tal como especifica [[ecip-1054]], de meowsbits.

Habilitó diez EIP. De Spurious Dragon llegaron la limpieza del árbol de estado (EIP-161) y el límite de tamaño del código de los contratos (EIP-170). De Byzantium llegaron los opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` y `STATICCALL`, los precompilados de `alt_bn128` y de exponenciación modular, los códigos de estado de las transacciones en los recibos (EIP-658) y un ajuste de dificultad que tiene en cuenta los bloques tío (EIP-100).

Las funciones de Constantinople se dejaron fuera a propósito para poder probar estos cambios por separado. Llegaron después con [[agharta]]. Antes de la mainnet, Atlantis se ejecutó en [[kensington|Kensington]] en el bloque 100, en la [[kotti]] en el 716,617 y en [[morden|Morden Classic]] en el 4,729,274, en junio y julio de 2019.

El anuncio: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
