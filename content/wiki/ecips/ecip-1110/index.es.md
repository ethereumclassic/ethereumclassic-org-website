---
title: Desactivar MESS (Modified Exponential Subjective Scoring)
summary: Desactivó por defecto MESS (ECBP-1100) en Core-Geth en el bloque 19,250,000, el bloque del fork Spiral, tras el paso de Ethereum a la prueba de participación.
translation: machine
---

[[meowsbits]] escribió ECIP-1110 el 2023-09-17. MESS ([[ecip-1100]]) se añadió en 2020 como protección temporal contra reorganizaciones profundas, en un momento en que el hashrate de Ethash de Ethereum, mucho mayor, podía apuntarse contra ETC. La ECIP sostiene que, una vez que Ethereum pasó a la prueba de participación en septiembre de 2022, ETC concentraba cerca del 85% del hashrate compatible que quedaba, de modo que el coste de mantener una regla subjetiva de selección de cadena superaba el riesgo que cubría.

MESS se desactivó por defecto en el bloque 19,250,000 en la mainnet, junto con [[spiral]], y en el bloque 10,400,000 en Mordor. [[core-geth]] v1.12.17 incorpora el cambio junto con una opción para anularlo, `--override.ecbp1100-deactivate`. Core-Geth era el único cliente que implementaba MESS, así que ningún otro cliente necesitó cambios. ECIP-1100 figura como Replaced por esta ECIP, cuyo estado es Active.
