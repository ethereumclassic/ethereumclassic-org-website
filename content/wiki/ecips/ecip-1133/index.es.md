---
title: Transacciones con frames y actualizaciones del protocolo del fork 2 (Stinger)
summary: Borrador de la Meta ECIP del hard fork Stinger, que añade las transacciones con frames y los EIP que necesitan, para que las cuentas de ETC puedan pasar a firmas poscuánticas.
translation: machine
---

[[cody-burns]], [[diego-ll]] y [[istora-mandiri]] crearon ECIP-1133 el 2026-12-05. Define el hard fork [[stinger]], que lleva a ETC EIP-8141, las transacciones con frames, en la forma en que Ethereum lo activa en [[hegota]].

En una transacción con frames, la aprueba el propio código de la cuenta o un verificador del protocolo. EIP-8141 define dos verificadores, secp256k1 y el esquema poscuántico leanSPHINCS. EIP-7851 permite a una cuenta desactivar su clave ECDSA, y el cambio es irreversible.

Los otros diez EIP son EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 y EIP-8246. Ocho de ellos proceden de la actualización Amsterdam de Ethereum, parte de [[glamsterdam]].

El fork requiere [[ecip-1132|ECIP-1132]] y [[ecip-1131|ECIP-1131]]. Sus autores prevén que cambie antes de dejar de ser borrador, porque los borradores de Ethereum que sigue aún están cambiando. Los bloques de activación en Mordor y en la mainnet están por determinar.
