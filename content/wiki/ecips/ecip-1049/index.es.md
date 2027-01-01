---
title: Cambiar el algoritmo de prueba de trabajo de ETC a Keccak256
summary: Propuso sustituir la prueba de trabajo Etchash de ETC por Keccak-256 sin DAG. Se debatió desde 2019 y se retiró el 2022-05-20 sin consenso.
translation: machine
---

Alexander Tsankov abrió ECIP-1049 en enero de 2019, tras los ataques del 51% de ese mes. Bob Summerwill figura como coautor. Cambiaría Ethash, más tarde Etchash, por Keccak-256 sin DAG. El texto sostiene que un algoritmo propio crearía una base de minería dedicada a ETC, que sería más difícil traer contra ETC potencia de hash alquilada en Ethereum y que los contratos podrían verificar cabeceras de bloque con el `keccak256` del que ya disponen.

La propuesta suscitó años de debate, incluida una [llamada de desarrolladores principales el 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill la retiró en el [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), fusionado el 2022-05-20, alegando la falta de trabajo activo, la ausencia de un consenso claro y que se había perdido la oportunidad previa al paso de Ethereum a la prueba de participación. [[ecip-1095]], una variante de SHA3-256 estándar de 2020, indica que ECIP-1049 la sustituye.
