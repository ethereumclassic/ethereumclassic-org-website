---
title: Entramos en 2027 con una web NeoClassic
summary: La web de Ethereum Classic se ha reconstruido, con una nueva imagen de marca NeoClassic, un seguimiento de las actualizaciones PQAI, una cronología desde el bloque 0, gráficos que llegan hasta 2015 y una página para cada ECIP.
imageAlt: La nueva página de inicio en su tema oscuro, una estatua verde tramada de la Dama de la Justicia con su balanza junto a las palabras Code is Law
translation: machine
---

Hemos reconstruido ethereumclassic.org desde cero. La Dama de la Justicia te recibe en la nueva página de inicio, y al desplazarte pasas por su pedestal, su espada, su balanza y su venda, uno por cada principio en el que se basa Ethereum Classic. Debajo de ella están las últimas noticias, la historia de la cadena dibujada como una placa de circuito y cifras en directo de la red.

Las publicaciones, los vídeos y las guías de antes se han venido con nosotros, y las direcciones antiguas llevan a las páginas nuevas.

## Sigue las actualizaciones PQAI

Hay dos actualizaciones de la red previstas para 2027. [Wasp](/wasp/) llegará a la mainnet en el primer trimestre y permite que las cuentas normales ejecuten código de contrato. [Stinger](/stinger/) llegará en el segundo y permite que las cuentas pasen a firmas que un ordenador cuántico no puede falsificar.

Todos los nodos tienen que actualizarse para ambas, así que es un buen año para cambiar también de cliente. Core-Geth funciona en el 92% de los 487 nodos que contamos, por lo que un fallo en él afectaría a la mayor parte de la red. La [página PQAI](/pqai/) sigue el avance hacia un reparto equilibrado entre cinco clientes. Elige uno y te da los comandos para instalarlo, ponerlo en marcha y actualizarlo.

![La página PQAI, con el calendario de actualizaciones a la izquierda y, a la derecha, un diagrama en el que la cuota de nodos de Core-Geth se reduce del 92% actual a un objetivo del 49%](./pqai.webp)

## Lee la historia desde el bloque 0

La [Cronología](/timeline/) tiene 235 entradas, desde el lanzamiento de Frontier en 2015 hasta los forks que están por llegar. Filtra por [forks](/timeline/?type=fork) para encontrar una actualización y su número de bloque, o por incidentes para leer sobre The DAO y los ataques del 51%. [Solo ETC](/timeline/?etc=1#timeline-view) deja fuera lo que ocurrió en Ethereum después de la división.

![La cronología filtrada por forks, empezando por Frontier, Ice Age, Homestead y el DAO Fork](./timeline.webp)

## Consulta las cifras de la cadena

[Estadísticas](/stats/) muestra la red tal como está ahora, con el hashrate, el suministro, las comisiones, los nodos y la fecha de la próxima reducción de la recompensa. Las cifras de la cadena proceden de nodos públicos gestionados por distintos proveedores, y dos de ellos tienen que coincidir antes de que mostremos un número.

También hay 28 [gráficos](/stats/charts/) de cómo se ha llegado hasta aquí. El gráfico de hashrate empieza el 2015-07-31, el día siguiente al génesis, y el salto de 2022 son los mineros que llegaron desde Ethereum después de The Merge.

![El gráfico de hashrate desde 2015 hasta finales de 2026, plano hasta 2022, con picos por encima de 300 TH/s en 2022 y 2025](./hashrate-chart.webp)

Busca también El día que dará la razón a ETC. Calcula cuándo Ethereum Classic acumulará más trabajo total que el que tenía Ethereum cuando abandonó la minería. La estimación de hoy cae en mayo de 2033, y se mueve con el hashrate.

## Busca cualquier ECIP

Las 99 Ethereum Classic Improvement Proposals tienen aquí su página, con las personas que las escribieron y los forks que las incorporaron. La [tabla](/ecips/) se filtra por estado y tipo, así que puedes ver las [14 que están en estado final](/ecips/?status=final) o repasar los borradores.

![La tabla de ECIPs filtrada por las 14 propuestas finales](./ecips.webp)

## Encuentra billeteras, exchanges y personas

La web tiene páginas de 578 proyectos que han dado soporte a ETC a lo largo de los años. Las [billeteras](/wallets/), los [exchanges](/exchanges/) y las [aplicaciones](/apps/) que siguen funcionando están ordenados por lo que hacen. Los 209 que cerraron o dejaron de dar soporte a ETC conservan su página en [Retirados](/retired/), y cuando la web propia de un proyecto ha desaparecido enlazamos a una copia archivada, si la hay.

[Personas](/people/) reúne a quienes han creado, financiado y escrito sobre Ethereum Classic, con enlaces a su trabajo. Todo se conecta en el [Atlas](/atlas/), un mapa en el que cada punto es una página y cada línea es un enlace entre dos de ellas.

![El Atlas, un mapa de puntos de colores con agrupaciones en torno a Exchanges, Billeteras, Retirados, Vídeos y la ETC Cooperative](./atlas.webp)

## Busca sin Algolia

Pulsa `/` en cualquier página para buscar a la vez en la wiki, las publicaciones, los vídeos y las noticias. Los resultados se agrupan por tipo, y si nombras un fork o un proyecto aparece el primero. [Explorar](/explore/) tiene la misma búsqueda, con puntos de partida debajo.

![Resultados de búsqueda de Thanos, con el fork en primer lugar, después un evento, una persona y un programa de minería](./search.webp)

La web anterior enviaba las búsquedas a Algolia, una empresa externa. Ya no la usamos. La nueva búsqueda funciona con [Pagefind](https://pagefind.app/), que genera un índice del sitio cada vez que publicamos. Tu navegador descarga de nuestro servidor las partes de ese índice que necesita y hace la búsqueda él mismo, de modo que lo que escribes no se envía a otra empresa.

Además, así no tenemos ninguna clave de búsqueda que proteger. Tuvimos que dar por copiada la de Algolia tras el [incidente de seguridad de noviembre](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/).

## Sigue las noticias

[Noticias](/news/) reúne en un solo lugar nuestras publicaciones, vídeos, versiones de clientes y la cobertura en prensa. Para seguirlo sin tener que entrar, suscríbete a uno de los [canales](/feeds/).

## Idiomas, privacidad y datos

La web está en 17 idiomas, y en temas claro y oscuro. La mayoría de las traducciones son automáticas, y las páginas que no tienen traducción se muestran en inglés. Si algo suena mal en tu idioma, envíanos una corrección.

No usamos cookies ni ejecutamos scripts de seguimiento ni anuncios. Las fuentes tipográficas salen de nuestro propio servidor, y el reproductor de vídeo solo se carga cuando pulsas reproducir. La [página legal](/legal/) tiene los detalles.

Los desarrolladores y los agentes de IA pueden añadir `.md` a la dirección de una publicación o de una página de la wiki para obtenerla en Markdown. [llms.txt](/llms.txt) enumera lo que hay aquí, y el conjunto completo de enlaces entre páginas se descarga en un solo archivo, [graph.json](/graph.json).

## Ayúdanos a mejorarla

Ethereum Classic no tiene dueño, y esta web está abierta a que cualquiera la cambie. Las publicaciones y las páginas de la wiki tienen un lápiz para editarlas y una bandera para informar de un problema. El código y todo el contenido están [en GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

Si trabajas con un agente de IA, este también puede abrir pull requests. En las próximas semanas publicaremos instrucciones escritas para agentes, que explican cómo añadir o corregir una página, comprobar el cambio y enviarlo a revisión.

Si falta tu proyecto, o nos hemos equivocado en algo sobre él, dínoslo.

## Feliz Año Nuevo

Ethereum Classic empieza 2027 con dos actualizaciones en camino, cinco clientes para ejecutarlas y una nueva casa en la web. Nos gustan sus posibilidades.

¡Feliz Año Nuevo, y adelante! 🐐
