---
title: Reti
summary: La mainnet di Ethereum Classic, la testnet Mordor e le testnet che le hanno precedute, con i chain ID, e come avviare una rete privata tutta tua per lo sviluppo.
sections:
  - title: Reti attive
  - title: "Testnet dismesse"
    description: Testnet che non sono più attive o che i client mantenuti non supportano più. Sono elencate come documentazione, e i loro chain ID compaiono ancora in vecchie impostazioni dei wallet e file di deployment.
translation: machine
---

Ethereum Classic ha una mainnet, con chain ID 61, e una testnet pubblica, [[mordor]], con chain ID 63. Mordor si mina con Etchash come la mainnet e riceve ogni aggiornamento prima di essa, quindi è il posto giusto per provare un contratto in pubblico prima che vada in produzione. La sua moneta non ha valore e si ottiene dai faucet, oppure minandola in proprio con `geth --mordor --mine` in Core-Geth.

Per il lavoro di tutti i giorni una testnet pubblica è troppo lenta. Una catena privata sul tuo computer mina un blocco nel momento in cui invii una transazione, e si può buttare via e riavviare in pochi secondi. [[local-devnet]] spiega come avviarne una con Core-Geth o con un simulatore locale, impostata con le stesse regole della EVM della mainnet.

ETC mantiene la sua EVM allineata a quella di Ethereum, a parte qualche caso limite, quindi i contratti che funzionano su una testnet di Ethereum si comportano allo stesso modo su ETC. La differenza emerge dove un aggiornamento di Ethereum non è ancora stato adottato su ETC. Fai i test su Mordor prima di un rilascio sulla mainnet per individuare questi casi.

Prima di Mordor c'erano diverse testnet di ETC in contemporanea. Mordor è stata lanciata il 2019-10-04 per sostituire Morden, Kensington e Nazgul ([post di lancio](/blog/2019-10-04-mordor-testnet-launch/)), e Kotti, una rete proof-of-authority, è rimasta attiva accanto a essa fino al 2023.

Se un faucet non funziona, chiedi dei fondi di testnet nel canale dev-general del [Discord](/channels/) di Ethereum Classic. [[chainlist|Chainlist]] aggiunge Mordor a un wallet web3 con i suoi endpoint RPC e gli explorer ([Mordor su Chainlist](https://chainlist.org/chain/63)).
