---
title: Especificación del redondeo de la política monetaria
summary: Fija cómo redondean los clientes las recompensas por bloque y por uncle de ECIP-1017 a partir de la era 2, de modo que todos los clientes paguen la misma cantidad y la cadena no se divida.
translation: machine
---

meowsbits, de ETCDEV, escribió ECIP-1039 en noviembre de 2017, después de que los equipos de clientes descubrieran que el texto de la política monetaria de [[ecip-1017]] admitía más de una lectura ([incidencia 352 de go-ethereum](https://github.com/ethereumproject/go-ethereum/issues/352), [incidencia 6523 de Parity](https://github.com/paritytech/parity/issues/6523)).

Las reglas redondean hacia abajo una sola vez la recompensa por bloque de la era, como `eraBlockReward * 4^era / 5^era`, en lugar de redondear después de cada era. Las recompensas por inclusión de uncles son 1/32 de la recompensa del ganador ya redondeada, redondeada por cada uncle. El texto muestra que el redondeo iterativo daría un resultado distinto por primera vez en la era 22.

Se aplica desde la era 2, que comenzó en el bloque 5,000,000 con la actualización [[gotham]] el 2017-12-11. Su estado es Final.
