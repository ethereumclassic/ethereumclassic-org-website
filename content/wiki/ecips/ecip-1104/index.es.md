---
title: Actualizaciones de la EVM y del protocolo Mystique
summary: La especificación del hard fork Mystique, que llevó a ETC los cambios de London de Ethereum en el bloque 14,525,000, en febrero de 2022, sin la quema de comisiones de EIP-1559.
translation: machine
---

Cody Burns escribió ECIP-1104 el 2021-07-28. De London toma EIP-3529, que elimina el reembolso de gas de SELFDESTRUCT y reduce los reembolsos de SSTORE, y EIP-3541, que rechaza los contratos nuevos cuyo código empieza por el byte 0xEF.

Deja fuera EIP-1559 y el opcode BASEFEE (EIP-3198) porque una comisión base quemada entra en conflicto con la política monetaria de [[ecip-1017]]. También deja fuera el retraso de la bomba de dificultad de EIP-3554, ya que ETC ya había eliminado la bomba. Los bloques de activación fueron 5,520,000 en Mordor, 5,578,000 en Kotti y 14,525,000 en la mainnet, donde [[mystique]] se activó el 2022-02-12. La ECIP indica Core-Geth y Hyperledger Besu como los clientes que la implementan. El estado de la ECIP es Final.
