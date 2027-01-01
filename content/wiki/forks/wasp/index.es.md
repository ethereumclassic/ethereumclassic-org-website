---
summary: El primero de los dos forks PQAI previstos en ETC. Añade EIP-7702 y una comisión base fijada en cero. El objetivo es principios de febrero de 2027 para Mordor y el primer trimestre de 2027 para la mainnet.
aliases: [Fork 1 de PQAI]
caption: Las cuentas pueden ejecutar código y la comisión base es cero.
translation: machine
---

Wasp es el primero de los dos forks del plan PQAI, que prepara las cuentas de Ethereum Classic para el día en que un ordenador cuántico pueda romper las firmas actuales. [[ecip-1132|ECIP-1132]], de [[cody-burns]], [[diego-ll]] e [[istora-mandiri]], lo especifica. Es un borrador, y sus bloques en Mordor y en la mainnet están por determinar.

El fork toma cinco EIP de las actualizaciones [[london]], [[cancun]] y [[prague]] de Ethereum:

- EIP-7702 permite que una dirección existente ejecute código de contrato. Más adelante una cuenta puede usarlo para pasar a firmas poscuánticas y conservar su dirección.
- EIP-1559 incorpora el formato de transacción más reciente. [[ecip-1131|ECIP-1131]] fija la comisión base en cero, de modo que no se quema nada y los mineros reciben la comisión completa.
- EIP-1153 añade el almacenamiento transitorio.
- EIP-5656 añade el opcode `MCOPY`.
- EIP-6780 limita `SELFDESTRUCT` a los contratos creados en la misma transacción.

Desde el 2026-12-20 hay una devnet pública que ejecuta Wasp con [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] y [[retc]]. En [[community-call-65]] los mantenedores de clientes acordaron fijar como objetivo una activación en Mordor a principios de febrero de 2027. El objetivo para la mainnet es el primer trimestre de 2027. Todos los nodos necesitan una nueva versión antes del fork, y la [página de PQAI](/pqai/) sigue el avance de cada cliente. [[stinger]] es el segundo fork.
