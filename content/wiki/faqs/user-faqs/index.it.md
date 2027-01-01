---
title: Domande frequenti per utenti
summary: Domande frequenti per chi cerca aiuto nell'uso quotidiano di Ethereum Classic.
translation: machine
---

> Non trovi qui la risposta alla tua domanda? Prova a chiedere sul server [discord](/channels/) della comunità ETC.

Se vuoi inviare e ricevere ETC, usare una delle applicazioni pubblicate su Ethereum Classic, o ti preoccupa come usarlo in sicurezza, questa pagina fa per te.

## Posso usare Ethereum Classic (ETC) come Ethereum (ETH)? {#can-i-use-etc-like-eth}

Sì, per l'utente finale Ethereum Classic funziona quasi esattamente come Ethereum. Devi solo assicurarti che il wallet, l'applicazione, l'exchange o l'altro servizio che usi supporti Classic.

Dal punto di vista tecnico Ethereum Classic è molto simile a Ethereum, e condivide con esso molte guide per gli utenti, tutorial e spiegazioni passo passo che valgono per entrambe le catene. Per questo consigliamo di leggere le [guide della comunità su Ethereum.org](https://ethereum.org/en/learn/).

Puoi usare anche MetaMask con Ethereum Classic.

## Come uso ETC con MetaMask? {#how-do-i-use-etc-with-metamask}

Puoi aggiungere Ethereum Classic a MetaMask dal sito [ChainList.org](https://chainlist.org/chain/61). Se vuoi configurare MetaMask a mano per usare un nodo RPC di Ethereum Classic personalizzato, puoi seguire la guida [MetaMask](/using-metamask-with-etc/).

## Perché non vedo i miei ETC quando uso un hardware wallet con MetaMask? {#hardware-wallet-etc-missing-in-metamask}

Un [problema noto](https://github.com/MetaMask/metamask-extension/issues/16272) di MetaMask, aperto dal 2022-10-25, è che non riconosce gli ETC creati con Ledger Live (e con alcuni altri hardware wallet). Puoi aggirarlo inviando gli ETC da Ledger Live al wallet MetaMask che hai configurato con lo stesso dispositivo.

## Ho inviato per errore ETC al mio indirizzo ETH, come posso recuperarli? {#recover-etc-sent-to-an-eth-address}

Passo 1: niente panico. Se li hai inviati a un account che controlli o che hai generato tu, probabilmente puoi recuperare i tuoi fondi.

A seconda del software o dell'exchange che usi, i metodi di recupero sono diversi, quindi non possiamo elencarli tutti qui. Cerca online "[nome del servizio] recuperare ETC persi". Potresti dover contattare l'assistenza del servizio che usi.

Per esempio, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Perché la mia transazione fallisce con MetaMask? {#why-is-my-metamask-transaction-failing}

Per evitare che una transazione venga creata più volte, ogni transazione di Ethereum Classic contiene un numero chiamato nonce, che aumenta ogni volta che invii una transazione.

A volte, soprattutto se invii una transazione con una commissione del gas bassa, la transazione può restare bloccata nella mempool. MetaMask può allora impostare un nonce sbagliato per le transazioni successive.

Puoi obbligare MetaMask a usare il nonce corretto controllando il nonce della tua ultima transazione riuscita su [Blockscout](https://etc.blockscout.com/), aumentandolo di 1 e [impostando il nonce a mano in MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Il campo del nonce personalizzato è disattivato per impostazione predefinita, e la pagina di MetaMask spiega come attivarlo.

## Come posso vedere le mie transazioni su Ethereum Classic? {#how-to-view-my-transactions}

L'explorer di Ethereum Classic più usato e completo è [Blockscout](https://etc.blockscout.com/), ma ci sono diverse alternative nella sezione [block explorer](/explorers/).

::see-also{ids="blockscout"}

## Come posso ottenere ETC? {#how-can-i-get-etc}

Ethereum Classic è quotato su quasi tutti i principali [exchange](/exchanges/) di criptovalute, dove puoi comprare ETC con valuta fiat o scambiarlo con altre criptovalute.

Se hai una scheda grafica abbastanza moderna, puoi anche [minarlo](/mining/) da solo.

## Quale wallet mi consigliate di usare con Ethereum Classic? {#which-wallet-to-use}

Esistono molti tipi di wallet, a seconda dell'uso che ne fai. Per maggiori informazioni guarda la sezione [wallet](/wallets/).

## Quali app girano sulla rete Ethereum Classic? {#what-apps-run-on-etc}

Di tutto, dagli exchange centralizzati ai DEX, dalla DeFi agli NFT, fino ai bridge cross-chain e altro ancora. Per saperne di più guarda la sezione [servizi](/services/).

## Ethereum Classic ha la DeFi? {#does-ethereum-classic-have-defi}

Sì. Su Ethereum Classic esiste un ecosistema di finanza decentralizzata piccolo ma in crescita. Per gli aggiornamenti guarda la categoria di app [finanza](/apps/).

## Posso fare staking dei miei ETC? {#can-i-stake-my-etc}

No, almeno non come faresti su una blockchain Proof of Stake. ETC è una blockchain Proof of Work, quindi per dare sicurezza alla rete puoi solo minare, non fare staking.

Esistono alcuni [protocolli di prestito](/apps/) che ti permettono di prestare i tuoi ETC in cambio di un rendimento, ma non fanno parte del protocollo di Ethereum Classic e comportano un rischio di controparte.

## Ho sentito che Ethereum Classic ha subito attacchi del 51%. È sicuro usarlo? {#is-etc-safe-after-51-attacks}

Nel 2020 Ethereum Classic aveva un hashrate storicamente molto basso, e questo portò a una serie di attacchi del 51%. Si ritiene che gli attaccanti abbiano noleggiato hashrate e preso di mira gli exchange con attacchi di doppia spesa, causando perdite complessive di circa 10 milioni di dollari in ETC.

In risposta, i client di Ethereum Classic e il resto dell'ecosistema hanno introdotto diverse contromisure, come tempi di conferma più lunghi sugli exchange, ECIP-1099 e MESS. Da quando queste contromisure sono in vigore non ci sono stati altri attacchi del 51%.

Inoltre, da quando Ethereum è passato alla Proof of Stake nel 2022, ETC è diventata la più grande catena minabile con GPU, e il suo hashrate è cresciuto da 50 a 100 volte rispetto all'ultimo attacco del 51%. Per questo è estremamente improbabile che ci sia abbastanza hashrate da noleggiare per un altro attacco del 51%, e anche se ci fosse, farlo costerebbe una cifra proibitiva senza alcuna garanzia di successo.

Come per tutte le blockchain Proof of Work, la possibilità di un attacco del 51% è una parte necessaria del design del protocollo. Man mano che il tempo passa ed Ethereum Classic non subisce più attacchi di questo tipo, chi partecipa alla rete può essere sempre più sicuro che gli attacchi del 51% appartengano al passato.

In ogni caso, per chi lancia un attacco del 51% non ha senso economico prendere di mira i piccoli possessori, e non può "rubare" i tuoi ETC. Di solito colpisce gli exchange, spendendo due volte i prelievi. In passato gli exchange sono riusciti ad assorbire questi attacchi di scala relativamente piccola e hanno introdotto le contromisure descritte sopra.

MESS non è più attivo per impostazione predefinita. [[ecip-1110]] lo ha disattivato in Core-Geth con l'aggiornamento [[spiral]], al blocco 19,250,000 il 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Perché ci vuole così tanto per depositare ETC? {#how-many-confirmations}

Dopo gli attacchi del 51% del 2020, alcuni exchange hanno fissato tempi di deposito lunghi per Ethereum Classic, e il 2020-08-08 Coinbase ha portato il tempo di conferma di ETC a circa due settimane. Le attese lunghe proteggono un exchange dalle doppie spese, ma gli utenti aspettano di più prima che i depositi vengano accreditati.

Da quegli attacchi l'hashrate di ETC è cresciuto da 50 a 100 volte, il che permette agli exchange di richiedere meno conferme.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Cos'è una blockchain? {#what-is-a-blockchain}

Una blockchain è un tipo particolare di database distribuito. La sua caratteristica più importante è che nessuno la controlla! Non c'è nessuno di cui tutti devono fidarsi perché la gestisca. Per questo si dice che le blockchain sono trustless. Gli utenti inviano operazioni sotto forma di _transazioni_, che vengono raggruppate in _blocchi_, collegati tra loro a formare _catene_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Cos'è l'ether? {#what-is-ether}

L'ether è la criptovaluta nativa di Ethereum Classic, scambiata sugli exchange con il ticker ETC. Nuovo ether viene creato come ricompensa per i miner, che convalidano le transazioni e i calcoli eseguiti sulla EVM di Ethereum Classic.

Ether ed ETC indicano la criptovaluta nativa usata per pagare operazioni come l'installazione di nuovi smart contract.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Cos'è il gas? {#what-is-gas}

Il gas è l'unità che misura il lavoro di calcolo richiesto da una transazione, come la pubblicazione di uno smart contract. Ogni transazione paga il suo gas in ETC, e questo scoraggia lo spam e distribuisce le risorse della rete.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
