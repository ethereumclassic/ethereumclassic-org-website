---
title: Preguntas frecuentes de usuarios
summary: Preguntas frecuentes para quienes buscan ayuda con el uso diario de Ethereum Classic.
translation: machine
---

> ¿No encuentras aquí la respuesta a tu pregunta? Prueba a preguntar en el servidor de [Discord](/channels/) de la comunidad de ETC.

Si quieres enviar y recibir ETC, usar alguna de las aplicaciones desplegadas en Ethereum Classic o te preocupa cómo usarlo de forma segura, esta página es para ti.

## ¿Puedo usar Ethereum Classic (ETC) igual que Ethereum (ETH)? {#can-i-use-etc-like-eth}

Sí. Para el usuario final, Ethereum Classic funciona prácticamente igual que Ethereum. Solo tienes que asegurarte de que la billetera, la aplicación, el exchange o el servicio que uses admita Classic.

Como Ethereum Classic es tecnológicamente muy parecido a Ethereum, comparte con él un conjunto de guías de usuario, tutoriales y explicaciones paso a paso que sirven para las dos cadenas. Por eso recomendamos leer las [guías de la comunidad en Ethereum.org](https://ethereum.org/en/learn/).

También puedes usar MetaMask con Ethereum Classic.

## ¿Cómo uso ETC con MetaMask? {#how-do-i-use-etc-with-metamask}

Puedes añadir Ethereum Classic a MetaMask desde el sitio web [ChainList.org](https://chainlist.org/chain/61). Si quieres configurar MetaMask a mano para que use un nodo RPC de Ethereum Classic personalizado, consulta la guía de [MetaMask](/using-metamask-with-etc/).

## ¿Por qué no veo mis ETC al usar una billetera de hardware con MetaMask? {#hardware-wallet-etc-missing-in-metamask}

Un [problema conocido](https://github.com/MetaMask/metamask-extension/issues/16272) de MetaMask, abierto desde el 2022-10-25, hace que no reconozca los ETC creados con Ledger Live (y con algunas otras billeteras de hardware). Puedes sortearlo enviando los ETC desde Ledger Live a la billetera de MetaMask que configuraste con el mismo dispositivo.

## Envié ETC a mi dirección de ETH por error. ¿Cómo puedo recuperarlos? {#recover-etc-sent-to-an-eth-address}

Paso 1: no te preocupes. Mientras los hayas enviado a una cuenta que controlas o que generaste tú, lo más seguro es que puedas recuperar tus fondos.

Según el software o el exchange que uses, hay distintos métodos de recuperación, así que no podemos enumerarlos todos aquí. Busca en internet «[nombre del servicio] recover lost ETC». Puede que tengas que contactar con el soporte del servicio que usas.

Por ejemplo, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## ¿Por qué falla mi transacción con MetaMask? {#why-is-my-metamask-transaction-failing}

Para evitar que una transacción se cree varias veces, cada transacción de Ethereum Classic incluye un número llamado nonce, que aumenta cada vez que envías una transacción.

A veces, sobre todo si envías una transacción con una comisión de gas baja, se queda atascada en la mempool. MetaMask puede entonces asignar un nonce equivocado a las transacciones siguientes.

Puedes obligar a MetaMask a usar el nonce correcto consultando el nonce de tu última transacción correcta en [Blockscout](https://etc.blockscout.com/), sumándole 1 y [fijando el nonce a mano en MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). El campo de nonce personalizado está desactivado por defecto, y la página de MetaMask explica cómo activarlo.

## ¿Cómo puedo ver mis transacciones de Ethereum Classic? {#how-to-view-my-transactions}

El explorador de Ethereum Classic más popular y completo es [Blockscout](https://etc.blockscout.com/), pero en la sección de [exploradores de bloques](/explorers/) hay varias alternativas.

::see-also{ids="blockscout"}

## ¿Cómo puedo conseguir ETC? {#how-can-i-get-etc}

Ethereum Classic cotiza en prácticamente todos los grandes [exchanges](/exchanges/) de criptomonedas, donde puedes comprar ETC con dinero fiat o cambiarlo por otras criptomonedas.

Si tienes una tarjeta gráfica razonablemente moderna, también puedes [minarlo](/mining/) tú mismo.

## ¿Qué billetera me recomendáis para usar con Ethereum Classic? {#which-wallet-to-use}

Hay muchos tipos de billetera según el uso que quieras darle. Consulta la sección de [billeteras](/wallets/) para más información.

## ¿Qué aplicaciones funcionan en la red de Ethereum Classic? {#what-apps-run-on-etc}

De todo, desde exchanges centralizados hasta DEX, DeFi, NFT, puentes entre cadenas y más. Consulta la sección de [servicios](/services/) para saber más.

## ¿Tiene Ethereum Classic DeFi? {#does-ethereum-classic-have-defi}

Sí. En Ethereum Classic existe un ecosistema de finanzas descentralizadas pequeño pero en crecimiento. Consulta la categoría de aplicaciones de [finanzas](/apps/) para ver las novedades.

## ¿Puedo hacer staking con mis ETC? {#can-i-stake-my-etc}

No, al menos no como lo harías en una blockchain de prueba de participación. ETC es una blockchain de prueba de trabajo, así que para aportar seguridad a la red solo puedes minar, no hacer staking.

Puede que algunos [protocolos de préstamo](/apps/) te permitan prestar tus ETC a cambio de un rendimiento, pero no forman parte del protocolo de Ethereum Classic y conllevan riesgo de contraparte.

## He oído que Ethereum Classic sufrió ataques del 51%. ¿Es seguro usarlo? {#is-etc-safe-after-51-attacks}

En 2020 Ethereum Classic tenía un hashrate históricamente muy bajo, lo que provocó una serie de ataques del 51%. Se cree que los atacantes alquilaron hashrate y atacaron a exchanges con dobles gastos, y que estos perdieron en total unos 10 millones de dólares en ETC.

En respuesta, los clientes de Ethereum Classic y el ecosistema en general aplicaron varias contramedidas, como tiempos de confirmación más largos en los exchanges, ECIP-1099 y MESS. Desde que estas contramedidas están en marcha no ha habido más ataques del 51%.

Además, desde que Ethereum pasó a la prueba de participación en 2022, ETC se convirtió en la mayor cadena minable con GPU, y su hashrate se ha multiplicado entre 50 y 100 veces desde el último ataque del 51%. Esto hace muy improbable que haya un conjunto de hashrate disponible para alquilar y lanzar otro ataque del 51%, y aunque lo hubiera, hacerlo sería prohibitivamente caro y sin ninguna garantía de éxito.

Como en todas las blockchains de prueba de trabajo, la posibilidad de un ataque del 51% es una parte necesaria del diseño del protocolo. A medida que pase el tiempo y Ethereum Classic siga sin sufrir ataques de este tipo, los participantes podrán confiar cada vez más en que los ataques del 51% son cosa del pasado.

En cualquier caso, a un atacante del 51% no le compensa atacar a pequeños poseedores, y no puede «robar» tus ETC. Lo habitual es que ataque a los exchanges con dobles gastos de retiradas. Históricamente, los exchanges han podido absorber estos ataques de escala relativamente pequeña y han aplicado las contramedidas descritas.

MESS ya no está activo por defecto. [[ecip-1110]] lo desactivó en Core-Geth con la actualización [[spiral]], en el bloque 19,250,000, el 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## ¿Por qué tarda tanto en llegar un depósito de ETC? {#how-many-confirmations}

Después de los ataques del 51% de 2020, algunos exchanges fijaron tiempos de depósito largos para Ethereum Classic, y el 2020-08-08 Coinbase elevó su tiempo de confirmación de ETC a unas dos semanas. Las esperas largas protegen al exchange de los dobles gastos, pero los usuarios esperan más a que se les abonen los depósitos.

El hashrate de ETC se ha multiplicado entre 50 y 100 veces desde aquellos ataques, lo que da margen a los exchanges para pedir menos confirmaciones.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## ¿Qué es una blockchain? {#what-is-a-blockchain}

Una blockchain es un tipo especial de base de datos distribuida. Su característica más importante es que nadie la controla. No hay nadie en quien todos deban confiar para gestionarla, y por eso se dice que no requiere confianza (trustless). Los usuarios envían tareas en _transacciones_ que se agrupan en _bloques_, y los bloques se enlazan entre sí para formar _cadenas_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## ¿Qué es el ether? {#what-is-ether}

El ether es la criptomoneda nativa de Ethereum Classic y cotiza en los exchanges con el ticker ETC. Se crea ether nuevo como recompensa para los mineros, que validan las transacciones y los cálculos que se ejecutan en la EVM de Ethereum Classic.

Ether y ETC designan la criptomoneda nativa que se usa para pagar tareas como instalar nuevos contratos inteligentes.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## ¿Qué es el gas? {#what-is-gas}

El gas es la unidad que mide el trabajo de cálculo que necesita una transacción, como desplegar un contrato inteligente. Cada transacción paga su gas en ETC, lo que disuade del spam y reparte los recursos de la red.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
