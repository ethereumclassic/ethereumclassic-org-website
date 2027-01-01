---
title: Prueba de trabajo
summary: Un argumento sobre por qué la prueba de participación no es una solución adecuada para las blockchains que quieren lograr un cambio trascendental, y por qué la prueba de trabajo es el único mecanismo de consenso conocido que puede hacerlo.
aliases: ["Por qué Classic: prueba de trabajo"]
translation: machine
---

## Puntos clave

- Ethereum Classic está comprometido a seguir en la prueba de trabajo de forma indefinida, en busca del _maximalismo de la descentralización_.
- La prueba de trabajo es un mecanismo de consenso probado y fiable, el único conocido que ofrece una _resistencia a la censura de grado soberano_.
- La prueba de participación conlleva concesiones de seguridad conocidas, entre ellas complejidad adicional, ataques del 33%, vulnerabilidad a la manipulación financiera, centralización de la custodia del staking, la carrera armamentística del APR, el problema de «nothing at stake», la eliminación de los controles y contrapesos y que los ricos se hacen más ricos.
- Dicho con franqueza, lo más probable es que la decisión de usar la prueba de participación tenga motivos económicos, más que la preocupación ambiental que se alega.

## Introducción

En el plano técnico, una de las mayores diferencias entre Ethereum Classic y su hermano Ethereum™ es el compromiso de ETC de seguir en la prueba de trabajo. Algunos pueden suponer que se debe a falta de desarrollo, de ambición o de capacidad para pasar a un sistema de prueba de participación «más avanzado», pero esta sección quiere desmontar ese mito explicando el razonamiento de la decisión, muy deliberada, de Ethereum Classic de quedarse con la prueba de trabajo en nombre de la descentralización y la seguridad.

## El motor del futuro

El mecanismo de consenso de una blockchain es su motor. Es la pieza más crítica de la infraestructura tecnológica, de la que dependen toda la seguridad, el valor y la utilidad. Como un motor, si deja de funcionar bien, todos los demás sistemas que dependen de él se vuelven inútiles o, peor aún, un peligro para sus usuarios.

Como con los motores de los automóviles, los arquitectos de blockchains tienen a su disposición distintos tipos de mecanismos de consenso al diseñar un protocolo. La elección dice mucho de qué atributos del [trilema de la blockchain](/why-decentralism/#the-blockchain-trilemma) se consideran prioritarios. Como el mecanismo de consenso de una cadena es tan importante, en los sistemas de _grado soberano_ es lo último que debería ponerse sobre la mesa a la hora de hacer recortes de diseño y concesiones de seguridad.

La primera blockchain popular, Bitcoin, usa la prueba de trabajo, un mecanismo de consenso relativamente sencillo, probado y fiable, que en esencia convierte electricidad en seguridad. El uso de la prueba de trabajo como mecanismo de consenso para la ejecución de una blockchain fue la piedra angular del genial diseño de Bitcoin. Resolvió el [problema de los generales bizantinos](https://en.wikipedia.org/wiki/Byzantine_fault) y así ofreció una solución descentralizada al doble gasto, un descubrimiento que hizo viable la tecnología blockchain tal como la conocemos.

La prueba de trabajo es segura tanto en la práctica como en la teoría desde el punto de vista de la teoría de juegos económica, y las cadenas que la usan llevan más de una década funcionando fielmente. Con suficiente hashrate, las cadenas PoW han demostrado ser imparables incluso para Estados nación poderosos. Hoy ninguna parte del planeta puede reunir por medios convencionales la electricidad y el hardware necesarios para lanzar un ataque sostenido contra el mecanismo de consenso de Bitcoin, lo que lo hace soberano.

La prueba de trabajo no está diseñada para ser «perfecta» al 100%, y como todos los sistemas, ofrece un conjunto limitado de garantías. Lo más conocido es que las cadenas de prueba de trabajo están expuestas a *ataques del 51%*, de los que Ethereum Classic ha sido víctima en varias ocasiones, y aun así sigue en pie. En los sistemas PoW, los ataques del 51% son una característica, no un fallo, y aceptarlos es la concesión necesaria para tener reglas objetivas y verificables por ordenador sobre qué versión de una cadena se considera «correcta», la que tenga más hashrate aportado, aporte quien aporte ese hashrate.

Viene a la mente la sabiduría atemporal de _si funciona, no lo toques_, y tiene que haber una razón muy importante para cambiar esta situación.

## Consenso comprometido

Un mecanismo de consenso alternativo a la prueba de trabajo que se hizo popular es la prueba de participación, que se convirtió en una «función imprescindible» para muchos proyectos blockchain de segunda generación. En lugar de convertir electricidad en hashrate y seguridad, la prueba de participación se ha descrito como «minería virtual», en la que los stakers bloquean capital a cambio de poder crear bloques, y con ello cobran una recompensa por bloque.

La principal justificación de la PoS es ambiental. Se esperaba que la PoS pudiera ofrecer garantías de seguridad iguales o mejores que la PoW sin consumir grandes cantidades de energía.

De entrada, la idea de que la prueba de participación pudiera ofrecer no solo las mismas garantías de seguridad que la prueba de trabajo, sino _mejores_, y no con el mismo gasto de energía, sino con _menos_, debería haber hecho saltar las alarmas en quienes entienden que _nadie da duros a cuatro pesetas_. Pero para muchos esta verdad esencial se pudo despachar con un gesto de la mano, porque los enrevesamientos interdisciplinares de los distintos sistemas de prueba de participación crearon una especie de [galope de Gish](https://en.wikipedia.org/wiki/Gish_gallop) tecnológico, en el que parches sobre parches convirtieron los protocolos PoS en objetivos móviles cada vez más complejos y oscuros, difíciles de desentrañar, y el mito del _almuerzo gratis_ se coló de contrabando.

Nada encarna la naturaleza sutil e insidiosa de la centralización como el mito de la prueba de participación. En la superficie, es un intento noble de corregir los peores aspectos de la tecnología blockchain y hacerla compatible con un futuro sostenible, pero vista de cerca, esta idea peligrosa sacrifica las cualidades más liberadoras de la tecnología a cambio de objetivos menos nobles.

En realidad, la popularidad de la prueba de participación no solo amenaza con malgastar tiempo y recursos, sino que, si su adopción sigue sin oposición, podría condenar el futuro a funcionar con sistemas capturados disfrazados de neutrales, en los que los avances del mundo cripto no contribuyan a la prosperidad humana sino al poder cada vez mayor de una ultraélite, a costa de una utilidad abierta para todos.

En pocas palabras, la prueba de trabajo es un mecanismo de consenso sólido y curtido en batalla que prioriza correctamente las cualidades clave de las que nacen la utilidad y la propuesta de valor de una blockchain. La prueba de participación, en cambio, sacrifica estos elementos a cambio de priorizar ideales secundarios no esenciales, como reducir las emisiones de carbono o, siendo más sinceros, maximizar los rendimientos de las grandes ballenas.

## Concesiones de seguridad

La afirmación de que «la prueba de participación es más segura que la prueba de trabajo» es una afirmación que «[ni siquiera es errónea](https://en.wikipedia.org/wiki/Not_even_wrong)», por los matices de la definición de «seguro» y por la dificultad de cuadrarla con la pluralidad de sistemas de prueba de participación, cada uno con sus propias concesiones económicas, sociales y técnicas.

A una hoja de cálculo de Google no se le puede hacer un ataque del 51%, pero ¿la hace eso «más segura» que Bitcoin? La respuesta es «depende de lo que entiendas por _seguro_». En el caso de los sistemas blockchain, como [vimos](/why-decentralism/), depende de si hace falta un sistema sólido, descentralizado y sin permisos, capaz de resistir el paso del tiempo y de lograr una _resistencia a la censura de grado soberano_. Para _este_ tipo de seguridad, una hoja de cálculo de Google es muchísimo _menos_ «segura» que Bitcoin, porque una sola parte, Google, puede hacerse con ella sin ningún esfuerzo.

En este sentido, la prueba de participación se parece mucho a una hoja de cálculo de Google. La falta de claridad sobre las garantías de seguridad, y la dificultad de medirlas, hace imposible que incluso los usuarios más técnicos vean más allá de las afirmaciones de marketing de muchos proyectos PoS. Como resultado, la verdadera naturaleza de estos sistemas y sus posibles modos de fallo quedan ocultos, frente a las garantías explícitas, bien entendidas y menos complicadas de los sistemas de prueba de trabajo.

Como cada sistema PoS tiene su propio conjunto de defectos, evaluarlos uno a uno no es práctico. Aun así, algunos problemas generales se aplican más o menos a todos los sistemas de prueba de participación frente a la prueba de trabajo, y los exploraremos a continuación para demostrar que las cadenas hacen implícitamente concesiones de seguridad cuando deciden usar PoS en lugar de PoW.

### Seguridad autorreferencial

La prueba de trabajo es única porque puede tender un puente objetivo entre el «mundo real» y el «mundo digital» usando el lenguaje común de los ciclos de cálculo, que, traducidos a hashrate, el software puede verificar sin necesidad de confianza. Las blockchains que usan la prueba de trabajo se apoyan en mediciones imposibles de falsificar procedentes de fuera de su sistema para alcanzar un consenso sobre su estado interno, convirtiendo energía en seguridad de la forma más directa y eficiente, y delegando en el mundo exterior la responsabilidad de generar esas mediciones.

La prueba de trabajo se parece mucho a un motor de combustión que consume energía y la convierte en trabajo valioso en forma de seguridad para la cadena, incentivando la minería honesta y garantizando que los ataques del 51% sean costosos.

![El motor de la prueba de trabajo](./engine.jpg)

En lugar de obtener la seguridad de fuera de su sistema, las blockchains de prueba de participación se protegen haciendo referencia a su propio estado, y por eso estos protocolos asumen responsabilidades, complejidad y superficie de ataque adicionales que pueden comprometer la forma en que se genera esa seguridad.

Esta seguridad autorreferencial se puede describir como una especie de máquina de movimiento perpetuo que viola las leyes de la termodinámica. En la superficie, el velo de complejidad puede hacer creer a los observadores que puede sostenerse sola durante mucho tiempo, pero en realidad una limitación inadvertida hace que acabe parándose en un futuro no muy lejano.

![La máquina de movimiento perpetuo de la prueba de participación](./overbalance.jpg)

### Complejidad y superficie de ataque

Como en todos los sistemas de software, la complejidad adicional crea una superficie de ataque mayor que los actores maliciosos pueden aprovechar y explotar, con resultados potencialmente catastróficos. En el contexto de las blockchains, que son sistemas económicos además de sistemas de software, el problema se agrava, y muchas de las posibles vulnerabilidades latentes en esos sistemas quizá no aparezcan hasta que haya un valor económico importante en juego.

Los fallos y vulnerabilidades sutiles de teoría de juegos en las blockchains son muy difíciles, y en algunos casos imposibles, de identificar, probar y eliminar antes de pasar a producción. Una defensa importante es atenerse al sólido principio técnico de [Keep It Simple, Stupid](https://en.wikipedia.org/wiki/KISS_principle), un enfoque que los proyectos de prueba de participación abandonan cuando rechazan la sencilla elegancia de la prueba de trabajo y abrazan alternativas más complejas y explotables que aportan poco o ningún beneficio práctico a la red.

### Desequilibrio de poder

Como [vimos antes](/why-decentralism/#balancing-power), quitar a los mineros del modelo socioeconómico de una blockchain elimina una fuerza reguladora importante que de otro modo impediría la captura, la que mantiene honestas a las demás partes mediante la amenaza de vetar las malas decisiones minando de forma selectiva unas cadenas u otras. En las cadenas de prueba de participación, los inversores y los «mineros» (stakers) son el mismo grupo, así que cualquier abuso de poder de este grupo queda relativamente sin control, y es probable que la cadena tienda a hacer forks que beneficien a este grupo a costa de los demás, por ejemplo aumentando las recompensas del staking.

### El dinero no es poder

La fuente última de la seguridad en las redes de prueba de trabajo es una combinación de electricidad y de la distribución de la fabricación de hardware. Las dos están repartidas geográficamente, y pueden surgir nuevos proveedores de forma orgánica. En las grandes redes de prueba de trabajo como Bitcoin, los recursos necesarios para organizar un ataque contra la red están fuera del alcance de cualquier organización del mundo, incluidos los Estados nación, que o no tienen suficiente electricidad asequible de sobra o no pueden hacerse con el hardware necesario para montar un ataque.

Por eso el alto consumo de energía de las redes de prueba de trabajo no es un «desperdicio». Al contrario, es lo que protege la red de los ataques, porque los hace prohibitivamente caros y logísticamente impracticables. Lo importante es que las fuentes de electricidad están repartidas por todo el mundo y, a diferencia de los recursos financieros, no son fáciles de transportar y son imposibles de centralizar en un mundo de Estados nación que compiten y reclaman sus fronteras geográficas.

Las cadenas de prueba de participación son vulnerables a todo un repertorio de ataques económicos, por el armamento financiero moderno y porque el valor de la red está ligado directamente a la seguridad a través del staking. A diferencia del hardware de minería y de la electricidad, en los sistemas fiat el capital se puede imprimir de la nada y se pueden reunir recursos de todo el mundo con solo pulsar un botón. Las palancas económicas al alcance de los bancos centrales y de otras organizaciones que pueden sentirse amenazadas por la tecnología blockchain son enormes y sofisticadas. El valor de todas las redes de prueba de participación juntas es una gota diminuta frente a la economía en general, que tiene enormes masas de capital líquido que una sola empresa resentida puede pedir prestado, apalancar y poner a trabajar.

Las instituciones financieras modernas amenazadas por la tecnología blockchain librarán sin duda una guerra económica contra la prueba de participación, y no solo pueden jugar con el precio, sino que al hacerlo pueden provocar un fallo total del sistema. Con la creación de mercados de derivados y la manipulación de precios, los atacantes pueden comprar derechos de voto en la red y obstaculizar o destruir la capacidad de alcanzar el consenso mediante ataques de staking.

### El desgaste de los mineros frente a que los ricos se hacen más ricos

En los sistemas de prueba de trabajo, además del coste continuo de la electricidad, los mineros tienen que renovar el hardware constantemente y gastar más recursos para seguir siendo competitivos. El efecto es que el conjunto de personas que pueden minar con beneficios cambia constantemente. Si un minero mina mal, acabará perdiendo su medio de vida, porque otros mineros lo superarán.

Esto es bueno para la descentralización, porque un conjunto de mineros en cambio constante significa que ningún minero puede retener una parte importante de una red durante mucho tiempo, salvo que trabaje activamente en el mejor interés de la red aportando cantidades cada vez mayores de hashrate. Para lograrlo, los mineros tienen que invertir en investigación y desarrollo, en infraestructura y en ampliar sus operaciones, sin dejar de prestar mucha atención a lo que pasa en la capa social y decidiendo cómo equilibrar el poder y qué forks minar.

En los sistemas de prueba de participación este papel vital y polifacético queda lobotomizado. Esa lucha constante se sustituye por una distribución relativamente estática de cuánto stake tiene cada staker, con muy poco que ganar invirtiendo en innovación o en otras externalidades. Lo que gana o pierde un staker depende por completo de él, y sin hacer nada puede aumentar continuamente su montón sin riesgo de que lo superen.

Además, por las economías de escala, las comisiones de gas y la proporción de fondos que hay que poner en staking frente a los que se necesitan para los gastos del día a día, en los sistemas de prueba de participación _los ricos se hacen más ricos_ a un _ritmo más rápido_, lo que con el tiempo centraliza la distribución del valor de la red en manos de los stakers más ricos.

Sin un desgaste que corrija esta tendencia, la falta de rotación en el ecosistema del staking hace que un bloque de poder de megaballenas acumule una parte cada vez mayor de todas las redes de prueba de participación, lo que las hace cada vez más vulnerables a una toma de control a medida que el coeficiente de Nakamoto se acerca a 0. No hay razón para que las dinastías rentistas del staking no se perpetúen durante generaciones, a medida que los grandes stakers pasan sus montones cada vez mayores a la siguiente generación, así que es solo cuestión de tiempo que las redes de prueba de participación queden capturadas de forma explícita, a medida que el valor de la red y el poder de decidir qué forks ganan se concentran arriba.

### No es sin permisos

La ausencia de permisos es, como cabía esperar, una propiedad que permite a nuevos usuarios entrar en un sistema sin el permiso de alguien que ya esté en él. En igualdad de condiciones, los sistemas sin permisos pueden ser más descentralizados con el tiempo que los sistemas con permisos, porque están abiertos a nuevos participantes sin discriminación.

La minería y, por tanto, la prueba de trabajo no requieren permisos, porque cualquiera (o cualquier cosa) puede aportar hashrate a la red y tener las mismas posibilidades de minar un bloque según el hashrate que aporte. Cada hash es como un boleto de lotería, y cuantos más boletos se compran, más probabilidades hay de encontrar un bloque y llevarse esa dulce, dulce recompensa por bloque.

Como no hay guardianes, a los mecanismos de consenso de prueba de trabajo _no puede_ importarles _cómo_ se genera el hashrate ni _quién_ lo aporta. Es una cualidad esencial si una cadena quiere seguir siendo neutral y no ser capturada, porque si existieran guardianes, podrían rechazar el trabajo según la identidad o la ubicación de quien lo aporta, dejarlo fuera y, con ello, centralizar y capturar la red.

Los sistemas de prueba de participación _no_ son sin permisos. La única forma de conseguir la moneda necesaria para hacer transacciones y staking es _comprársela_ a alguien que ya la tenga. Se necesita el _permiso_ de alguien de dentro de la red para usar la red, y los poseedores actuales son los guardianes.

En cierto sentido, todas las redes de prueba de participación ya están _capturadas de forma blanda_, porque los poseedores de monedas PoS podrían decidir en conjunto (o ser obligados a ello) dejar de comerciar con usuarios de una clase o jurisdicción concreta, y esos usuarios no tendrían forma de hacer transacciones en la red, estuvieran dispuestos a pagar el precio que fuera.

Pensemos en una persona de un país menos desarrollado o aislado, con poca o ninguna capacidad de operar en dólares. Sin acceso al sistema bancario y, por tanto, sin poder entrar a través de los exchanges, y sin nadie en su zona dispuesto a hacer un trato OTC en efectivo, siempre puede conseguir monedas de prueba de trabajo comprando algo de hardware para minarlas. Ese mismo usuario se queda fuera de las blockchains de prueba de participación, lo que hace esas redes menos accesibles, menos útiles y menos valiosas.

### Centralización del staking en los exchanges

La alta barrera técnica y el _miedo a equivocarse_ al ejecutar un nodo y hacer staking a mano lo dejan fuera del alcance de la gran mayoría de los poseedores ocasionales del mundo cripto, así que casi todos acabarán usando servicios de terceros, normalmente exchanges, para hacer staking.

Hacer staking en los exchanges es claramente mejor desde el punto de vista de la experiencia de usuario. Tiene además la ventaja de que los usuarios pueden retirar sus fondos del staking al instante y sin penalización, porque un gran exceso de liquidez permite a los exchanges arbitrar, en nombre de sus usuarios, el periodo de bloqueo que imponen la mayoría de las cadenas de prueba de participación.

El resultado es que, en la mayoría de las blockchains de prueba de participación, los exchanges gestionarán, y probablemente ya gestionan, la gran mayoría de la actividad de staking. Esto socava seriamente la ilusión de descentralización de estos proyectos y hace mucho más probable la captura de la cadena.

Para ilustrarlo, pensemos en el siguiente escenario plausible:

Si una aplicación «indeseable» funciona en una gran cadena de prueba de participación, un gobierno o una multinacional poderosa podría obligar a todos los exchanges bajo su autoridad a congelar a la vez los fondos de esa cadena. Suponiendo que entre todos tengan cierto umbral de activos en staking, esa parte del stake se podría usar para detener la red o para imponer futuros hard forks, tomando la cadena como rehén y censurando las aplicaciones que quisieran.

En la prueba de trabajo, este tipo de ataque es imposible gracias a la separación de responsabilidades y a la naturaleza geográficamente descentralizada de las fuentes de electricidad.

### La carrera armamentística del APR

Las cadenas de prueba de participación compiten entre sí por el capital líquido para staking, que, a diferencia del hardware de minería ligado a algoritmos concretos, puede moverse libremente entre _todas_ las cadenas PoS negociando en mercados abiertos. Esto significa que, con el tiempo, todas las cadenas de prueba de participación estarán presionadas para aumentar las recompensas del staking, y con ellas las tasas de inflación, para atraer a suficientes stakers a su cadena. Como resultado, es probable que una «carrera a la baja» arrastre a todas las cadenas de prueba de participación, que entrarán en una _carrera armamentística del APR_ cada vez mayor.

Por ejemplo, si la cadena A ofrece una recompensa de staking del 12%, ¿por qué iban los stakers a hacer staking en la cadena B, con un 3%, si pueden hacer staking en A y vender esas recompensas por B, y acabar con más B que haciendo staking en B directamente? Esto obliga a la cadena B a subir su recompensa, lo que a su vez anima a A a hacer lo mismo, y así sucesivamente.

Esta situación es una gran noticia para los grandes stakers, pero terrible para los usuarios que tienen una parte relativamente mayor de sus fondos fuera del staking para usar la red, y que pagarán comisiones desorbitadas por el simple hecho de no hacer staking. Cómo acabará esto a largo plazo es imposible de saber, pero amenaza con dañar la utilidad y el valor de todas las redes PoS y llevarlas a una espiral mortal de devaluación cada vez mayor.

### Ataques del 33%

Las cadenas de prueba de participación pueden quedar bloqueadas de forma permanente si un atacante se hace con el 33% de los activos en staking, que necesariamente es menos del 33% de todas las monedas.

> Así que si el protocolo PoS medio tiene más del 70% de sus tokens en staking, tendrías que hacerte con ~25% del total de tokens en circulación del protocolo para lanzar un ataque. Aunque cada PoS es distinta, el 33% suele bastar solo para detener la cadena, de modo que no pueda alcanzar el consenso ni producir nuevos bloques, no para hacer un doble gasto. Para eso necesitarías nada menos que un 66%.
>
> - [Viktor Bunin](https://viktorbunin.medium.com/proof-of-stakes-security-model-is-being-dramatically-misunderstood-4ed7b19ca419)

Algunos sostienen que no hay un incentivo económico _directo_ para provocar un ataque así, porque el atacante se arriesga a devaluar sus propias tenencias. Puede que sea cierto, pero también supone admitir que las cadenas de prueba de participación son vulnerables a una detención con el 33% por incentivos económicos _indirectos_, como las posiciones en corto. Y lo que es más importante, las cadenas PoS son vulnerables a ataques del 33% de actores como los Estados nación, para los que los incentivos económicos no son la motivación principal, lo que sugiere que la _resistencia a la censura de grado soberano_ no es motivo de preocupación para ellas.

### Dominación pura y perpetua

El _ataque del 33%_ de la prueba de participación es un problema mucho mayor que el _ataque del 51%_ de la prueba de trabajo. Este último no es permanente, porque tiene un coste externo continuo en electricidad que hace inviable mantenerlo durante mucho tiempo. Además, como los ataques del 51% tienen un coste por adelantado y, a diferencia de los ataques del 33%, no tienen el éxito garantizado, hay menos incentivos para lanzarlos, y menos aún para adelantar el coste de mantenerlos.

Aunque los ataques del 51% en los sistemas de prueba de trabajo pueden hacer daño, en realidad solo afectan directamente a quienes están expuestos a los dobles gastos, sobre todo los exchanges, y no a los poseedores a largo plazo que no hacen transacciones a menudo. En cambio, en las redes PoS los ataques del 33% pueden detener la cadena para siempre.

En las cadenas PoS, una vez que un atacante alcanza cierto umbral de stake, la cadena ya no puede recuperarse. Como el atacante no necesita comprometer recursos externos, no se le puede desbancar. La única solución a este estado de fallo es un hard fork para quitarse de encima al atacante, lo que rompe _Code is Law_, desvirtúa el sentido de tener una blockchain, añade subjetividad y centraliza aún más la cadena.

### Nothing at stake

En la prueba de trabajo, si se produce un fork, los mineros tienen que decidir qué lado del fork minar, porque crear bloques tiene un coste externo en electricidad. Si los mineros minan el fork «equivocado», su recompensa no valdrá nada y habrán desperdiciado la electricidad gastada en minarlo, así que tienen que elegir con cuidado qué minar. Está en juego el _coste de la electricidad_.

En cambio, en la prueba de participación, si se produce un fork, los recursos en staking, al formar parte del estado interno del sistema, se reparten entre los dos lados del fork y se duplican. Los stakers tienen los mismos activos en los dos lados y tienen incentivos para validar ambos, porque no saben cuál se impondrá. Esto se conoce como el [problema de nothing at stake](https://medium.com/coinmonks/understanding-proof-of-stake-the-nothing-at-stake-theory-1f0d71bc027) (nada en juego). Es probable que fomente los forks al hacerlos más baratos y menos arriesgados, lo que facilita atacar las cadenas con artimañas basadas en forks y complica alcanzar un consenso sobre qué lado de una división es la versión «verdadera».

Se suele afirmar que el _slashing_ es una solución al problema de nothing at stake, una técnica que usa pruebas criptográficas para castigar a los stakers que validan el lado «equivocado» de una división. Está muy bien, pero el slashing solo funciona cuando los forks ejecutan protocolos que pueden validar las pruebas del otro.

Un atacante podría impulsar un hard fork polémico que hiciera inválidas a propósito las pruebas de slashing del fork en la versión antigua de la cadena, y opcionalmente que lo contrario no fuera cierto, reintroduciendo el problema de nothing at stake y animando a los validadores a validar las dos cadenas, sembrando el caos y dividiendo el valor de la red.

A diferencia de un fork malicioso de prueba de trabajo, en el que los mineros desperdiciarían electricidad minando el nuevo fork, los validadores de este nuevo fork de prueba de participación no solo no pierden nada por validarlo, porque no hay nada en juego, sino que tienen incentivos para hacerlo, porque bien podría acabar siendo la cadena ganadora, el único lado con valor en el futuro.

### Resolución de disputas perturbada

Por otro lado, suponiendo que los dos lados de una división _sí_ reconozcan las pruebas de slashing del otro, la cadena tiene entonces otro problema, la resolución de las diferencias de opinión legítimas que en las redes de prueba de trabajo acabarían en una división de la cadena.

El propio Ethereum Classic es un ejemplo excelente del «mecanismo definitivo de resolución de disputas» de las cadenas de prueba de trabajo, como lo explica mejor que nadie el [sitio web Ethereum.org](https://ethereum.org/en/governance/#dao-fork).

Aunque depende mucho de los detalles de implementación del protocolo, en general la prueba de participación cambia la dinámica de los hard forks a favor de los stakers mayoritarios frente a los más débiles, y en muchos casos simplemente destruye la cadena de los más débiles, obligándolos a hacer un hard fork a un nuevo protocolo si no están de acuerdo con un fork polémico.

A diferencia de la prueba de trabajo, en la que la cadena clásica tiene la ventaja de mantener el statu quo y los mineros tienen que cambiarse activamente a un nuevo fork, en las cadenas de prueba de participación la ventaja la tiene la mayoría que hace el fork, porque el lado heredado de un fork polémico tiene que aplicar sus propios hard forks defensivos para evitar que la mayoría le aplique slashing. Los nuevos forks pueden elegir si aplican o no slashing a los validadores de la cadena antigua, optimizando el castigo a los rezagados para obtener el resultado que desean y manipulando la economía de la decisión de un hard fork.

_Nota: las tres críticas siguientes a la prueba de participación son cortesía de [etherplan.com](https://etherplan.com/2019/10/07/why-proof-of-stake-is-less-secure-than-proof-of-work/9077/)_

### Elección de fork subjetiva

La elección de fork es la regla de decisión que tienen que usar los participantes de la red cuando se encuentran con más de una cadena porque se ha dividido, cuando se unen por primera vez o cuando salen y vuelven a unirse. Como señal física externa, la PoW permite una elección de fork clara y objetiva, la «cadena con más prueba de trabajo». Es objetiva porque solo con la potencia de cálculo de toda la red se puede establecer la cadena más larga.

Como los sistemas PoS no cuentan con una cantidad objetiva así para decidir cuál es la cadena correcta, tienen que recurrir a un proceso de decisión subjetivo de los participantes. Esto significa que tienen que consultar fuera de la cadena con exploradores de bloques, desarrolladores, mineros u otras fuentes para poder decidir qué cadena seguir. Esto se aplica, en caso de divisiones, a los nodos que participan en la red, a los recién llegados y a los nodos que salen y vuelven a unirse.

### Un coste imposible de falsificar

Una de las características físicas básicas del dinero sólido es que es muy costoso de producir, lo que garantiza que no se pueda falsificar. La PoW da a los tokens ese coste, porque los mineros incurren en enormes gastos, en centros de datos y electricidad, para poder construir bloques. Esto hace que los tokens PoW, como $ETC y $BTC, sean imposibles de falsificar en la práctica.

Es sencillo verificar de forma objetiva que los BTC o los ETC de un poseedor no son falsos, gracias a una medición objetiva externa incluida en la cabecera de cada bloque, pero esta prueba no existe en los sistemas de prueba de participación. En los sistemas PoS, como para los nodos y los stakers del sistema es trivial escribir la base de datos de cuentas y saldos, no hay un coste objetivo, y verificar la autenticidad de las tenencias es mucho más complejo, propenso a errores y puede requerir hardware caro.

### Trabajo acumulado

Como en las blockchains PoW los mineros trabajan bloque a bloque, ese trabajo no solo es una barrera para que los nodos deshonestos manipulen los bloques actuales o los más recientes, sino que se va acumulando a medida que se construye la cadena. Esto significa que, cuanto más enterrados están los bloques en la cadena, exponencialmente más difícil les resulta a los atacantes cambiarlos o falsificarlos. Por ejemplo, en el momento de escribir esto, harían falta 340 días con el 100% de la potencia de hash actual de la red Bitcoin para revertir toda la cadena.

En los libros contables distribuidos PoS, como no usan PoW, revertir toda la cadena es trivial en términos de trabajo de cálculo, así que se puede hacer en pocos minutos.

## Las toallas del hotel

Aunque se acepte sin más el argumento ecologista a favor de la prueba de participación, está claro que la PoS obliga a las cadenas a sacrificar muchas de las garantías de seguridad que aporta la prueba de trabajo. Las cadenas de prueba de participación renuncian a la resistencia a la censura a cambio de la promesa de un menor consumo de energía. Dejando aparte los trucos de marketing, esta concesión parece tener poco sentido cuando se evalúan de forma pragmática la responsabilidad y la utilidad de las blockchains frente a otras tecnologías disponibles. Al fin y al cabo, nadie da duros a cuatro pesetas.

Pero cuando el argumento ecologista _no_ se acepta sin más, la decisión de usar la prueba de participación empieza a tener sentido. Como un hotel que pide a sus huéspedes que reutilicen las toallas para «salvar el planeta», la postura ecologista de la PoS resulta, qué casualidad, ser también la que enriquece a los poseedores de esas monedas, que pueden obtener ingresos pasivos con el staking. A sus ojos, el staking les permite cosechar las recompensas de prestar el mismo servicio que prestarían los mineros, una «minería virtual» sin apenas gastos más allá del coste de oportunidad de bloquear el stake.

Con buena intención o sin ella, este enorme incentivo económico explica por qué, pese a las rebajas de seguridad que hemos visto, no es de extrañar que la PoS se haya vuelto una opción tan popular entre los poseedores de criptomonedas y haya reclutado a tantos promotores entusiastas.

> La prueba de participación es como el hotel que te pide que reutilices las toallas para salvar el planeta. En la superficie tiene intenciones nobles, pero en realidad les hace ganar dinero a ellos y a ti te da un peor servicio.

Con todos los inconvenientes conocidos, los proyectos que aun así optan por la prueba de participación o están _extremadamente_ preocupados por el consumo de energía o, lo que quizá sea más creíble, les preocupa sobre todo que el staking beneficie económicamente a los stakers. Sin embargo, esta preocupación es en sí misma un error, porque un proyecto solo puede tener valor a largo plazo si aporta utilidad, y la socavan la centralización y las concesiones que exige la prueba de participación.

Puede que los poseedores de estas monedas crean que prestan un servicio comparable a la minería, pero no convierten un gasto externo del mundo real en un beneficio de seguridad, como hace la minería. Lo que hacen es _cambiar de sitio las tumbonas del Titanic_, redistribuyendo hacia sí mismos valor de otras partes de la red mediante la inflación, que grava a quienes no hacen staking.

En cualquier caso, por las concesiones inherentes que exigen los sistemas de prueba de participación, es una señal más de que la _resistencia a la censura de grado soberano_ no es una prioridad en estas cadenas. Por eso no se pueden recomendar para despliegues que puedan perturbar a instituciones poderosas.
