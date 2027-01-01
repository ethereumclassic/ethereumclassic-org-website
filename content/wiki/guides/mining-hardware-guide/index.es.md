---
title: Guía de hardware de minería
summary: Hardware para minar ETC con Etchash, la variante de Ethash de ECIP-1099, con la memoria de las GPU y el DAG, y los ASIC que admiten Etchash.
translation: machine
---

Ethereum Classic se mina con el hardware y el software con los que se minaba Ethereum hasta que este pasó a la prueba de participación el 2022-09-15. Para empezar, apúntalos a un [pool de minería](/mining-pools/) que admita Ethereum Classic.

## Etchash

El algoritmo de minería de Ethereum Classic es el Ethash de Ethereum con un pequeño cambio. A finales de 2020, con la [actualización Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC aplicó [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), que convirtió Ethash en lo que se conoce como Etchash.

El DAG es el conjunto de datos que un minero mantiene en memoria, y crece con la cadena. En 2020 el DAG de Ethereum superó los 4 GB, y las GPU con 4 GB de memoria dejaron de poder minar ETH. Ethereum Classic hizo el cambio para que esas tarjetas pudieran seguir minando ETC durante algunos años.

## Requisitos de hardware

Hay dos tipos principales de hardware con los que se puede minar Ethereum Classic de forma rentable.

### GPU

Las mejores tarjetas gráficas para minar Ethereum Classic son las que consumen menos energía para su hashrate. Además, la tarjeta necesita más memoria de la que ocupa el DAG, que el 2026-10-27 era de 4.34 GB, así que las tarjetas de 4 GB ya no sirven. Antes de elegir una GPU, busca análisis sobre la minería de Etchash. Puedes buscar en internet «Best GPUs for mining Ethereum Classic in [año actual]» para encontrar sugerencias, y visitar [[whattomine|WhatToMine]] ([lista de monedas para GPU](https://whattomine.com/coins?e4g=true)) para más información.

### ASIC

Los ASIC (Application Specific Integrated Circuits, circuitos integrados de aplicación específica) son chips fabricados a propósito y diseñados, como su nombre indica, para minar un único algoritmo concreto. Al principio, por las exigencias de memoria del DAG, Ethash era bastante resistente a los ASIC, pero con el tiempo, como pasa con todos los algoritmos rentables, hubo un gran incentivo para construir ASIC para Ethash, y acabaron llegando al mercado.

Hay toda una gama de mineros ASIC para Ethereum Classic. Puedes encontrarlos buscando en internet «Ethash ASIC Miners». Comprueba en las especificaciones del fabricante que admiten Etchash.

## Ayuda

Para recibir más ayuda y orientación de otros mineros de la comunidad de ETC, puedes escribir en el canal #mining de [Discord](/channels/).

## Tamaño del DAG en 2026

[[ecip-1099]] duplicó la duración de época de 30,000 a 60,000 bloques en el bloque 11,700,000, con la actualización [[thanos]], lo que redujo el DAG a la mitad y frenó su crecimiento. La propuesta preveía que las tarjetas de 4 GB siguieran minando tres años más. El 2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator) situaba el DAG de Etchash en 4.34 GB en la época 427. Su estimación para que el DAG supere los 6 GB es el 2032-04-09.
