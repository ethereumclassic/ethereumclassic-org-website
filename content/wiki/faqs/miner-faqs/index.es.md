---
title: Preguntas frecuentes de mineros
summary: Preguntas frecuentes para quienes quieren minar la blockchain de prueba de trabajo de Ethereum Classic.
translation: machine
---

> ¿No encuentras aquí la respuesta a tu pregunta? Prueba a preguntar en el servidor de [Discord](/channels/) de la comunidad de ETC. En concreto, te puede interesar el canal `#trading` del Discord de ETC.

¿Eres minero o te interesa aprender a minar ETC? Esta página es para ti.

## ¿Qué hardware necesito para minar ETC? {#what-hardware-do-i-need-to-mine-etc}

Las dos grandes categorías de hardware con las que se puede minar Ethereum Classic son las GPU y los ASIC, y dentro de cada una hay muchas opciones. En la sección de [hardware de minería](/mining-hardware-guide/) tienes una guía breve para decidir qué usar.

## ¿Qué software puedo usar para minar ETC? {#what-software-can-i-use-to-mine-etc}

Según tu sistema operativo, hay varias opciones. Consulta la sección de [software de minería](/mining-software/) para encontrar las herramientas adecuadas para ti. También encontrarás tutoriales en vídeo en internet si buscas «How to mine Ethereum Classic».

## Antes minaba ETH. ¿Qué tengo que hacer para pasarme a ETC? {#switching-from-mining-eth}

Ethereum dejó la minería de prueba de trabajo con el Merge, el 2022-09-15. ETC usa Etchash, una versión de Ethash con la duración de época duplicada (ECIP-1099, activa desde el bloque 11,700,000), así que funcionan las mismas GPU y los mismos ASIC, y para cambiar basta con apuntar tu minero a un pool que admita ETC.

## ¿Qué es un pool de minería? {#what-is-a-mining-pool}

Como Ethereum Classic tiene un hashrate elevado, es muy poco probable que un minero pequeño en solitario tenga la suerte de minar un bloque por su cuenta. Por eso, salvo que tengas una gran operación de minería, los mineros en solitario suelen unirse a un pool para recibir recompensas más pequeñas pero más regulares, proporcionales al hashrate que aportan.

## ¿Qué pools de minería admiten ETC? {#which-mining-pools-support-etc}

En la sección de [pools de minería](/mining-pools/) hay una lista de pools que admiten Ethereum Classic, y en la sección de [monitores de red](/network-monitors/) hay datos sobre el tamaño de esos pools.

## ¿Cuál es el mejor pool de minería? {#which-mining-pool-is-best}

Busca un pool con comisiones bajas y lo bastante grande como para encontrar bloques con cierta regularidad. No tienes por qué unirte al pool más grande, porque repartir el hashrate entre distintos pools ayuda a mantener Ethereum Classic descentralizado.

## ¿Es rentable minar ETC? {#is-it-profitable-to-mine-etc}

La mayor parte del hashrate de ETC procede hoy de ASIC de Etchash, que minan con mucha más eficiencia que las GPU. Que la minería salga a cuenta depende de la eficiencia y la escala de tu hardware, y sobre todo de lo que pagues por la electricidad.

Algunos usuarios deciden minar con pérdidas, porque así obtienen ETC «nuevos», sin historial de procedencia, para sus transacciones.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## ¿Cuál es el algoritmo de minería de Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic usa el algoritmo de minería [Etchash](https://github.com/eth-classic/etchash), una versión del Ethash de Ethereum que duplica la duración de época para que el DAG crezca a la mitad de velocidad ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), activa desde la actualización Thanos, en el bloque 11,700,000, el 2020-11-28). El hardware que se usaba para minar ETH antes del Merge también puede minar ETC.

## ¿Cuál es la recompensa por bloque de Ethereum Classic? {#what-is-the-block-reward}

La principal fuente de ingresos de los mineros es la recompensa base fija que establece ECIP-1017. Cada 5 millones de bloques la recompensa baja un 20%, de forma parecida al halving de Bitcoin, y desde el bloque 25,000,001, el 2026-07-22, es de 1.6384 ETC por bloque.

Hay además otras 3 fuentes de ingresos que los mineros deben tener en cuenta al calcular la rentabilidad, y que dependen sobre todo del uso de la red:

- Comisiones de las transacciones
- Tasa de uncles
- MEV (Miner Extractable Value, el valor extraíble por el minero)

## ¿Es el algoritmo de minería de Ethereum Classic resistente a los ASIC? {#is-etchash-asic-resistant}

Ethash se diseñó en origen para exigir mucha memoria, con el objetivo de que el uso de ASIC (como los diseñados para el algoritmo SHA256 de Bitcoin) no fuera viable.

Con el tiempo se vio que [la resistencia a los ASIC no existe](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Tarde o temprano, todo algoritmo de minería rentable crea un incentivo para que los diseñadores de chips busquen optimizaciones para ese algoritmo en concreto, y eso pasó con Ethash (y Etchash lo heredó).

Hoy varios fabricantes venden ASIC de Etchash. La serie Antminer E9 de [[bitmain|Bitmain]] salió a la venta en julio de 2022, y [[jasminer|Jasminer]] fabrica las series X4 y X16. Consumen menos energía que una GPU para el mismo hashrate.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## ¿Qué porcentaje de la recompensa por bloque de ETC va a los mineros? {#how-much-reward-goes-to-miners}

El 100%. A diferencia de muchos otros proyectos, que destinan un porcentaje de las recompensas por bloque a una tesorería centralizada, ETC sigue siendo totalmente neutral en este aspecto. En 2021 la comunidad de ETC rechazó una [propuesta de tesorería](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) de este tipo.

::see-also{ids="ecip-1098 ecip-1017"}

## ¿Va a cambiar Ethereum Classic su algoritmo de minería a SHA3? {#is-etc-switching-to-sha3}

No. ECIP-1049, la propuesta de 2019 para cambiar el algoritmo de minería de ETC a Keccak-256 (SHA3), se ha retirado.

Antes de que Ethereum pasara a la prueba de participación hubo un debate sobre si ETC debía cambiar a SHA3, en parte para defenderse de «la Inundación», el hashrate latente que se podría usar para atacar la cadena con un 51% después del Merge.

Desde The Merge, lejos de sufrir ataques, ETC se ha convertido en el «superdepredador» de la familia de algoritmos de minería Ethash, lo que hace mucho más difícil atacarla con un 51%. Cambiar a un algoritmo SHA3 totalmente nuevo sacrificaría esta posición segura, y ya no se debate activamente.

::see-also{ids="ecip-1049"}

## ¿Pasará ETC a la prueba de participación en el futuro? {#will-etc-switch-to-proof-of-stake}

Aunque técnicamente cualquier cambio en Ethereum Classic es *posible*, pasar a la prueba de participación es inviable en la práctica, porque se ha formado un consenso en torno a la superioridad de la prueba de trabajo en resistencia a la censura. Cualquier propuesta para introducir la prueba de participación en Ethereum Classic sería, de entrada, ridiculizada, y si se impusiera en el código de los clientes, provocaría una división de la cadena con dos cadenas como resultado. Pase lo que pase, habrá una versión de Ethereum Classic que siga en la prueba de trabajo, así que los intentos de implantar la PoS serían en gran medida inútiles.

Puedes leer más en la sección de [prueba de trabajo](/why-proof-of-work/).

## ¿Qué es un uncle? {#what-is-an-uncle}

Varios mineros compiten por añadir bloques a la blockchain, y es inevitable que algunos pierdan. La blockchain hace referencia a los bloques perdedores para ser más segura. Estos bloques perdedores que contribuyen a la seguridad de la blockchain se llaman _uncles_ (tíos). El término viene de que los bloques tienen bloques _padre_ que los preceden. Los bloques perdedores no son padres, pero siguen emparentados con ellos. Por eso son como tíos.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
