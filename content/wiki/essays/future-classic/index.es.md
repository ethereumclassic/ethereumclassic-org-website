---
title: El futuro de Classic
summary: Un panorama de la hoja de ruta de desarrollo futura y de cómo se toman las decisiones en el ecosistema de Ethereum Classic, a partir de su historia y sus principios.
translation: machine
---

A diferencia de muchos otros proyectos blockchain, Ethereum Classic no tiene un comité organizador central que lleve la voz cantante, así que lo que se aplica en el protocolo se decide mediante un sistema orgánico, meritocrático y emergente, y no de arriba abajo. Este enfoque no está pensado de entrada para dar una expansión explosiva, pero se acepta esa concesión a cambio de la sostenibilidad a largo plazo, y la persistencia de Ethereum Classic lo ha dejado en una posición fuerte para su siguiente etapa de crecimiento, cuando los efectos de red empiecen a acelerar la adopción como una bola de nieve.

En esta sección desgranaremos este proceso, daremos una visión general del estado actual de ETC y repasaremos brevemente algunas posibles actualizaciones que se debaten ahora y que quizá estén en el horizonte de ETC.

## El proceso de actualización

Ethereum Classic, como Bitcoin, no tiene una hoja de ruta en el sentido tradicional del desarrollo de software, sino un proceso que permite aplicar las buenas funciones si llegan, cuando llegan y si la comunidad las aprueba.

### ECIPs

El [proceso de Ethereum Classic Improvement Proposal (ECIP)](/ecips/) es la forma en que se debaten las actualizaciones de Ethereum Classic y en que su comunidad de desarrolladores las examina con rigor. El proceso es abierto, y cualquiera puede contribuir redactando una ECIP que quizá algún día se incluya en Ethereum Classic.

### Ir despacio y no romper nada

Por lo general, aplicar nuevas funciones exige un apoyo abrumador o, al menos, ninguna oposición importante de la comunidad de Ethereum Classic, lo que hace que ETC, como BTC, sea bastante prudente en su desarrollo tecnológico. Sin un grupo central que sesgue las decisiones sobre qué actualizaciones se aplican, la amenaza de una división de la cadena ante una oposición fuerte hace que los hard forks en ETC tiendan a ser seguros, graduales y, sobre todo, sin polémica.

En lugar de la mentalidad de «muévete rápido y rompe cosas», que puede causar daños económicos si algo sale mal, las actualizaciones importantes suelen meditarse, pulirse y probarse durante largos periodos antes de aplicarse en el protocolo, para que el consenso se alcance como es debido _antes_ de un fork.

Además, se procura que, en la medida de lo posible, los contratos desplegados ya en 2015 puedan seguir funcionando fielmente para siempre y que se mantenga _Code is Law_.

Esto no significa que ETC no pueda innovar cuando surge la oportunidad. Un ejemplo es el [fork Thanos](/thanos/), que aprovechó el creciente tamaño del DAG de Ethereum para ganar seguridad permitiendo que una categoría de GPU que de otro modo habría quedado abandonada minara ETC, una actualización fácil en la que todos ganaban para Ethereum Classic.

### Innovación heredada

Ethereum Classic mantiene la compatibilidad con la Ethereum Virtual Machine, y así hereda todas las innovaciones que surgen en otras cadenas EVM, como sistemas de contratos, herramientas para desarrolladores, bibliotecas y otros conceptos generales financiados y desarrollados sobre todo para esas otras cadenas.

Los Optimistic Rollups, una prometedora tecnología de capa 2 que mejora la escalabilidad mediante transacciones fuera de la cadena, son un ejemplo excelente. Gracias a la naturaleza del software libre y de código abierto, proyectos y equipos sin ninguna relación con Ethereum Classic invirtieron millones de dólares en investigación y desarrollo. Esta innovación, gracias a la compatibilidad general con la EVM, ha aumentado de forma indirecta la utilidad y el valor de ETC.

### Ethereum como testnet

Una ventaja de este enfoque es que Ethereum Classic puede quedarse a la espera mientras otras cadenas asumen el riesgo de aplicar nuevas funciones. Solo cuando han demostrado ser seguras y eficaces, las buenas funciones se pueden aplicar con un riesgo y un esfuerzo de desarrollo mínimos.

Así, las demás cadenas EVM se pueden ver como testnets incentivadas de Ethereum Classic, con pruebas mucho más rigurosas que las que podría ofrecer una testnet tradicional.

## Lo que viene

Esta sección se escribió en enero de 2022, antes de que Ethereum pasara a la prueba de participación con [[merge|The Merge]] el 2022-09-15.

En el momento de escribir esto acaba de llegar 2022, y ETC empieza el año con un aumento de la actividad. Una larga lista de nuevas [aplicaciones](/apps/) y usuarios se ha sumado de forma orgánica, y el ecosistema de ETC empieza a mostrar señales de efectos de red, que acelerarán la adopción como una bola de nieve a medida que la red se vuelva más útil y valiosa.

El crecimiento reciente se debe en parte a un ejército creciente de creadores de contenido e influencers de Ethereum Classic que han ido haciendo [vídeos](/videos/) y memes e impulsando la adopción en las redes sociales.

### The Merge

La cadena mainnet de Ethereum™, aunque con algunos retrasos menores, parece cada vez más cerca de completar una migración de la prueba de trabajo a la prueba de participación, conocida como _The Merge_. Para Ethereum Classic será un acontecimiento muy relevante, porque lo más probable es que los mineros de GPU recién desalojados busquen otras cadenas que minar, y Ethereum Classic es una opción evidente.

La migración de mineros de ETH a ETC traerá seguramente una nueva ola de interés al ecosistema de Ethereum Classic, aumentará la seguridad de la red y acelerará la adopción y el valor de la red.

Además, si hay problemas a corto plazo durante o después de «The Merge», por ejemplo por problemas de teoría de juegos imprevistos o por fallos del protocolo debidos a la mayor complejidad, Ethereum Classic estará lista y a la espera para ofrecer una cadena de respaldo que siga en el probado y fiable protocolo de Ethereum de hoy. A largo plazo, el paso a la prueba de participación llevará seguramente a una mayor centralización de la mainnet de Ethereum™, lo que la hace vulnerable a otros tipos de ataques sociales, a los que, de nuevo, ETC seguirá siendo inmune.

### Versionado de la EVM

Como Ethereum Classic aspira a mantener _Code is Law_ durante muchas décadas, si no siglos, una función de gran utilidad será el _versionado_ de los contratos desplegados. Aporta varias ventajas importantes para el funcionamiento y el mantenimiento a largo plazo de Ethereum Classic, sobre todo porque facilita mucho mantener _Code is Law_ sin perder flexibilidad para actualizar la ejecución de contratos en el futuro.

En lugar de preocuparse por si un cambio del protocolo, como un reajuste del precio del gas, rompería contratos antiguos, el versionado garantizaría que el código desplegado se ejecute siempre en una versión compatible de la EVM según el número de bloque en que se desplegó. Además, los contratos futuros podrían optar por funciones que de otro modo romperían los contratos antiguos, lo que significa que Ethereum Classic puede ofrecer tecnología nueva, como esquemas de firma, añadir o modificar el comportamiento de opcodes, etcétera, sin afectar a las aplicaciones existentes.

Aunque funcionen en otra versión de la EVM, los contratos futuros podrían seguir comunicándose con los antiguos a través de la misma API (o de una traducida) para mantener la interoperabilidad. El versionado no parece tener ningún inconveniente aparte de la complejidad adicional de implementarlo.

### Capa 2

Cada vez está más claro que la única forma razonable de escalar las blockchains es por capas. Con la Lightning Network de Bitcoin a la cabeza de este prometedor campo nuevo, Ethereum le sigue con los State Channels, los Optimistic Rollups, los zk-Rollups y otras tecnologías emergentes.

La capa 2 promete ofrecer garantías suficientes de descentralización y de ausencia de confianza, con un rendimiento de transacciones mucho mayor, gestionando el estado fuera de la cadena y usando la cadena base para liquidar ese estado. En teoría, en muchos sistemas de capa 2 no hay un límite superior de transacciones por segundo, y pueden satisfacer las necesidades de uso a escala de una civilización.

Con la EVM de Ethereum Classic y su compromiso con la prueba de trabajo, que acabará dominando la minería de ETCHash, será una de las pocas opciones de capa base de grado soberano capaces de sostener toda la gama de soluciones L2.
