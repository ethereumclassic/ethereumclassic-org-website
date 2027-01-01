---
title: Redes
summary: La mainnet de Ethereum Classic, la testnet Mordor y las testnets que las precedieron, con sus chain ID, y cómo ejecutar tu propia red privada para desarrollo.
sections:
  - title: Redes activas
  - title: Testnets retiradas
translation: machine
---

Ethereum Classic tiene una mainnet, con chain ID 61, y una testnet pública, [[mordor]], con chain ID 63. Mordor mina con Etchash como la mainnet y recibe cada actualización antes que ella, así que es el lugar para probar un contrato en público antes de que entre en funcionamiento. Su moneda no tiene valor y se obtiene en faucets, o minándola tú mismo con `geth --mordor --mine` en Core-Geth.

Para el trabajo del día a día, una testnet pública es demasiado lenta. Una cadena privada en tu propia máquina mina un bloque en cuanto envías una transacción, y se puede desechar y volver a arrancar en segundos. [[local-devnet]] explica cómo ejecutar una con Core-Geth o con un simulador local, configurada con las mismas reglas de la EVM que la mainnet.

ETC mantiene su EVM en línea con la de Ethereum, salvo algunos casos límite, así que los contratos que funcionan en una testnet de Ethereum se comportan igual en ETC. La diferencia aparece cuando una actualización de Ethereum todavía no se ha adoptado en ETC. Haz pruebas en Mordor antes de lanzar en la mainnet para detectar esos casos.

Antes de Mordor hubo varias testnets de ETC a la vez. Mordor se lanzó el 2019-10-04 para sustituir a Morden, Kensington y Nazgul ([artículo del lanzamiento](/blog/2019-10-04-mordor-testnet-launch/)), y Kotti, una red con consenso de prueba de autoridad, funcionó a su lado hasta 2023.

Si un faucet no funciona, pide fondos de testnet en la sala dev-general del [Discord](/channels/) de Ethereum Classic. [[chainlist|Chainlist]] añade Mordor a una billetera web3 con sus endpoints RPC y su explorador ([Mordor en Chainlist](https://chainlist.org/chain/63)).
