---
summary: El segundo de los dos forks PQAI previstos en ETC. Añade las transacciones con frames, que permiten a una cuenta usar firmas poscuánticas. El objetivo es el segundo trimestre de 2027.
aliases: [Fork 2 de PQAI]
caption: Las cuentas pueden pasar a firmas poscuánticas.
translation: machine
---

Stinger es el segundo fork del plan PQAI y sigue a [[wasp]]. [[ecip-1133|ECIP-1133]], de [[cody-burns]], [[diego-ll]] e [[istora-mandiri]], lo especifica. Es un borrador que sus autores prevén modificar, y sus bloques en Mordor y en la mainnet están por determinar.

Su parte principal es EIP-8141, las transacciones con frames, que Ethereum prevé para su actualización [[hegota]]. Una transacción con frames la aprueba el propio código de la cuenta o un verificador del protocolo, y uno de los dos verificadores es leanSPHINCS, un esquema de firma poscuántica. EIP-7851 permite a una cuenta desactivar para siempre su antigua clave ECDSA. Migrar es decisión de cada cuenta, y una cuenta existente puede conservar su dirección.

Los otros diez EIP son aquellos de los que dependen las transacciones con frames, la mayoría de la actualización Amsterdam de Ethereum (consulta [[glamsterdam]]). El coste de gas de crear estado sigue abierto, porque las cifras de Ethereum no encajan con el límite de gas por bloque de ETC, de unos 8 millones.

El objetivo para Stinger es el segundo trimestre de 2027, y no puede activarse antes que Wasp. ECIP-1133 además lo mantiene fuera de Mordor hasta que Ethereum fije la versión de EIP-8141 que va a activar.
