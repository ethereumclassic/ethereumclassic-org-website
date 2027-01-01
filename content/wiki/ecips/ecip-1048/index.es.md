---
title: Protocolo de consenso de prueba de autoridad Clique
summary: El consenso de prueba de autoridad Clique, adoptado en 2019 a partir de EIP-225 de Ethereum para Kotti, la testnet de ETC compartida entre clientes.
translation: machine
---

Péter Szilágyi escribió Clique para go-ethereum como [EIP-225](https://github.com/ethereum/EIPs/issues/225), tras los ataques de spam de 2017 contra Ropsten, la testnet de prueba de trabajo de Ethereum. Los firmantes autorizados se turnan para sellar bloques y votan la entrada o salida de otros firmantes, usando campos de cabecera ya existentes para que los clientes puedan añadirlo con poco código.

[[talha-cross]] abrió el [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) el 2019-01-07 para adoptarlo como ECIP-1048 «como preparación para la testnet Kotti de prueba de autoridad compartida entre clientes». Se fusionó el 2019-01-14 y su estado es Final. La testnet [[kotti|Kotti]] funciona con él.
