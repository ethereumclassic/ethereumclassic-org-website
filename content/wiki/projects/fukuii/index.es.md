---
summary: "Cliente de ejecución en Scala 3 de Chippr Robotics, continuación de Mantis de IOHK, que ejecuta de forma nativa Ethereum Classic y Mordor con prueba de trabajo Etchash."
translation: machine
---

Fukuii es la continuación de Mantis, el cliente en Scala que Input Output escribió para Ethereum Classic. Lo mantiene [[chippr-robotics]]. Tiene su propio código base, no se ha construido sobre go-ethereum, Reth, Nethermind ni Besu, y funciona con Java 25 o posterior.

La versión 1.0.0 se publicó el 2026-12-28. Almacena la cadena con una estructura nueva, así que un nodo que ejecutaba una versión anterior tiene que volver a sincronizarse una vez. La sincronización SNAP está activada por defecto en Ethereum Classic y Mordor. La versión incluye las reglas de Wasp de [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) desactivadas, sin bloque de activación en ninguna de las dos redes. Un nodo necesita una versión posterior antes del fork.

JSON-RPC escucha en 127.0.0.1:8546, no en el 8545 que usa la mayoría de los demás clientes. Los mineros pueden conectarse al nodo mediante Stratum, que está desactivado hasta que se activa en la configuración. El proyecto publica un tarball, un zip, un archivo Java, un paquete de Ubuntu, un instalador de Windows y una imagen de contenedor firmada. La [página de PQAI](/pqai/#fukuii) tiene los comandos.
