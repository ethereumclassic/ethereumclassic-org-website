---
title: Gli attacchi replay colpiscono gli exchange
summary: A partire dal fork della DAO del 2016-07-20, le transazioni firmate per una catena venivano replicate sull'altra, e Yunbi ha dichiarato di aver perso 40,000 ETC.
aliases: [Attacchi replay]
caption: I prelievi su una catena vengono copiati sull'altra.
translation: machine
---

Dopo il [[dao-fork]] del 2016-07-20 entrambe le catene giravano sugli stessi client, quindi una transazione trasmessa su una poteva essere inclusa sull'altra ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Il 2016-07-29 CoinDesk riferì di trader che usavano [[coinbase]] per ottenere ETC “gratis” con procedure rese pubbliche. Yunbi disse di aver perso 40,000 ETC a causa della vulnerabilità ai replay e che avrebbe assorbito la perdita. BTC-e disse che le sue riserve di ETC erano state svuotate quando gli utenti avevano spostato i fondi su [[poloniex]], e dichiarò che “ethereum classic nelle circostanze attuali è una truffa”. Poloniex e [[kraken]] generarono nuovi indirizzi perché gli utenti non inviassero su entrambe le catene ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Zsolt Felföldi, che lavorava al client Go di Ethereum, disse a CoinDesk che “separare queste due reti non è mai stato davvero previsto”. [[arvicco]] disse che chi aveva fatto il fork “è tenuto a realizzare una separazione netta” e non doveva “scaricare il peso su chi è ancora nel consenso” ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). Il CEO di [[bittrex]] Bill Shihara disse che “alcuni exchange hanno perso i token dei loro utenti a causa dell'attacco replay” ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). In un AMA su Reddit riportato da Bitcoinist il 2016-08-11, Rob-coinbase del team di sicurezza di Coinbase scrisse che “circa 40 mila USD in ETC sono stati oggetto di un attacco replay contro di noi”, poi interamente recuperati per i clienti ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

ETC fu aggiornato per risolvere il replay delle transazioni il 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)), con l'aggiornamento [[die-hard]].
