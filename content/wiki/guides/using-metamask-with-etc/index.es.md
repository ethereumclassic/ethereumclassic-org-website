---
title: Usar MetaMask con ETC
summary: Cómo añadir la red Ethereum Classic (chain ID 61) a MetaMask con Chainlist o con una red personalizada, y después guardar ETC y usar aplicaciones de ETC.
translation: machine
---

En MetaMask, abre Redes y añade una red personalizada. Elige un RPC de la red principal que funcione y verifica los datos antes de guardar. Las capturas son de 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (opcional): `ETC`
- Block Explorer URL (opcional): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Este artículo lo [creó Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Para más tutoriales, teoría y conceptos de criptomonedas sobre Ethereum Classic, visita [etherplan.com](https://etherplan.com).

## Paso 1: inicia sesión en MetaMask

El primer paso es iniciar sesión para desbloquear tu MetaMask.

![Paso 1](./01.png)

## Paso 2: mira la pantalla inicial

Verás tu pantalla inicial de siempre. En este caso la red predeterminada es Ethereum (ETH) y tu cuenta aparece como de costumbre. A medida que uses otras redes, aparecerá como predeterminada al desbloquear MetaMask la última que hayas usado.

En mi caso, aparece Ethereum como red inicial, y tengo saldo cero en mi cuenta de ETH `0x48c1...EfF3`.

![Paso 2](./02.png)

## Paso 3: abre el menú desplegable de redes

El siguiente paso es abrir el menú desplegable de redes. Puedes hacerlo pulsando en la barra donde ves la red predeterminada.

Como se ve arriba, la lista predeterminada de redes contiene la mainnet de Ethereum y sus testnets más populares.

«Local Host 8545» sería una conexión a un nodo de Ethereum si tuvieras uno funcionando en tu máquina.

«Custom RPC» es la opción para añadir redes personalizadas, en este caso ETC.

«RPC» significa «remote procedure call» (llamada a procedimiento remoto), el término para el protocolo que usan las máquinas para que unos programas llamen a otros en máquinas remotas.

![Paso 3](./03.png)

## Paso 4: selecciona Custom RPC

Así que el siguiente paso es pulsar en «Custom RPC».

![Paso 4](./04.png)

## Paso 5: mira el formulario de nueva red

Después de seleccionar «Custom RPC» verás el formulario para añadir una red. Tiene un mensaje de seguridad arriba y cinco opciones con campos vacíos para introducir la nueva red que quieres usar:

- Network Name: el nombre de la red que quieres añadir.
- New RPC URL: una URL para la RPC de la red que quieres añadir.
- Chain ID: el identificador con el que enviar y dirigir las transacciones a la red que quieres añadir.
- Currency Symbol (opcional): el símbolo de la moneda de la red que quieres añadir. Por ejemplo, «ETH» es el símbolo de Ethereum y «ETC» el de Ethereum Classic.
- Block Explorer URL (opcional): MetaMask tiene enlaces a exploradores de blockchain por red para consultar el historial de las cuentas, las nuevas transacciones enviadas y los saldos, así que aquí añadirías un explorador de bloques para la red que quieres añadir.

![Paso 5](./05.png)

## Paso 6: introduce la información de la red Ethereum Classic

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (opcional): `ETC`
- Block Explorer URL (opcional): `https://etc.blockscout.com`

## Paso 7: mira Ethereum Classic en el menú desplegable de redes

Una vez añadido ETC, verás en el menú desplegable de redes que se ha sumado a la lista de redes.

![Paso 7](./07.png)

## Paso 8: puedes ver tu misma cuenta, pero en ETC

Si vas a tu cuenta, verás que es la misma que tu cuenta de ETH. En mi caso, es la misma cuenta `0x48c1...EfF3`.

Esto se debe a que ETH y ETC usan el mismo formato de cuenta, así que las cuentas de Ethereum también se pueden usar en Ethereum Classic.

De hecho, quizá recuerdes que tenía saldo cero en mi cuenta de ETH, pero ahora se ve un saldo de 1 ETC en la misma cuenta, en Ethereum Classic. Es porque envié 1 ETC a esta cuenta en la red Ethereum Classic para esta demostración.

Fíjate también en que ahora es la red ETC la que aparece en la barra de redes, y en que el saldo se muestra con el símbolo «ETC».

![Paso 8](./08.png)

## Paso 9: puedes volver a Ethereum con la misma cuenta

Como las dos redes usan el mismo formato de cuenta, puedes volver a la mainnet de Ethereum y verás de nuevo tu cuenta de ETH con el mismo número.

![Paso 9](./09.png)

## Paso 10: puedes volver a Ethereum Classic con la misma cuenta

Para usar la red ETC, vuelve a seleccionar Ethereum Classic en el menú desplegable de redes, donde verás otra vez tus saldos de ETC.

![Paso 10](./10.png)

//

¡Te deseo éxito invirtiendo en ETC y usándolo!

---

**Code is Law**

## Datos actuales de la red

Las capturas de pantalla de arriba son de marzo de 2021, y los menús de MetaMask han cambiado desde entonces. Las páginas de ayuda de MetaMask describen ahora dos vías. Una es «Add a custom network», en Networks. La otra es conectar la billetera en Chainlist y pulsar «Add Chain». MetaMask advierte de que no mantiene los datos de Chainlist, así que comprueba los datos antes de aprobar. La entrada de Ethereum Classic en Chainlist usa el chain ID 61 (0x3d) y el símbolo ETC, e incluye https://etc.blockscout.com como explorador Blockscout. La antigua dirección blockscout.com/etc/mainnet del paso 6 se ha trasladado allí. Las redes añadidas en la extensión no se sincronizan con MetaMask Mobile, así que añade ETC en cada dispositivo.
