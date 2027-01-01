---
title: Los ataques de repetición golpean a los exchanges
summary: Desde el fork de la DAO del 2016-07-20, las transacciones firmadas para una cadena se reproducían en la otra, y Yunbi informó de que había perdido 40,000 ETC.
caption: Las retiradas en una cadena se copian en la otra.
translation: machine
---

Tras el [[dao-fork]] del 2016-07-20, ambas cadenas funcionaban con los mismos clientes, de modo que una transacción difundida en una podía incluirse en la otra ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). El 2016-07-29, CoinDesk informó de que había operadores que usaban [[coinbase]] para obtener ETC «gratis» siguiendo pasos públicos. Yunbi dijo que había perdido 40,000 ETC por la vulnerabilidad de repetición y que asumiría la pérdida. BTC-e dijo que sus reservas de ETC se habían vaciado a medida que los usuarios movían fondos a [[poloniex]], y declaró que «ethereum classic, en las circunstancias actuales, es una estafa». Poloniex y [[kraken]] generaron direcciones nuevas para que los usuarios no enviaran en ambas cadenas ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Zsolt Felföldi, que trabajaba en el cliente en Go de Ethereum, dijo a CoinDesk que «nunca se planeó realmente separar estas dos redes». [[arvicco]] dijo que quienes hicieron el fork «están obligados a establecer una separación limpia» y no deberían «trasladar la carga a quienes siguen en consenso» ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). El director ejecutivo de [[bittrex]], Bill Shihara, dijo que «algunos exchanges perdieron los tokens de sus usuarios por el ataque de repetición» ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). En un AMA de Reddit del que Bitcoinist informó el 2016-08-11, Rob-coinbase, del equipo de seguridad de Coinbase, escribió que «aproximadamente $40k USD en ETC sufrieron un ataque de repetición contra nosotros», ya recuperados por completo para los clientes ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

ETC se actualizó para resolver la repetición de transacciones el 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)), con la actualización [[die-hard]].
