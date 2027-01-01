---
title: Mercado de la comisión base y redirección
summary: La ECIP central de Olympia. Activaría EIP-1559 y EIP-3198 en ETC y abonaría la comisión base a una dirección de bóveda fija en lugar de quemarla.
translation: machine
---

[[cody-burns]] y [[chris-mercer]] crearon ECIP-1111 el 2025-07-04 como la primera de las ECIP de Olympia. El blog de ETC las abrió a la revisión de la comunidad ese mismo día.

La ECIP adopta el mercado de comisiones de EIP-1559 y el opcode BASEFEE (0x48) de la actualización [[london]] de Ethereum. Donde Ethereum quema la comisión base, ECIP-1111 la abona a una dirección `SOVEREIGNTY_VAULT` incluida en la configuración de cadena de cada cliente, de modo que cambiar esa dirección requiere otro hard fork. El abono se produce dentro de la transición de estado de cada transacción como una escritura directa del saldo, y no se ejecuta ningún código de contrato. Las recompensas por bloque de [[ecip-1017]] y las propinas de prioridad a los mineros no cambian.

La comisión base empieza en 1 gwei en el bloque del fork, y un suelo permanente e independiente de 1 gwei se aplica en todos los bloques posteriores. La propia cuenta de la bóveda se especifica en [[ecip-1112]]. Las alternativas que dirigen la comisión base a los mineros son [[ecip-1116]] y [[ecip-1120]]. Los bloques de activación en Mordor y en la mainnet están por determinar, y la ECIP es un borrador.
