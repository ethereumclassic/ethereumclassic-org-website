---
title: Usare MetaMask con ETC
summary: Come aggiungere la rete Ethereum Classic (chain ID 61) a MetaMask tramite Chainlist o una rete personalizzata, per poi detenere ETC e usare le app di ETC.
translation: machine
---

In MetaMask apri Reti e aggiungi una rete personalizzata. Scegli dall’elenco un RPC funzionante della rete principale e verifica i dati prima di salvare. Le schermate risalgono al 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (facoltativo): `ETC`
- Block Explorer URL (facoltativo): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Questo articolo è stato [creato da Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Per altri tutorial su Ethereum Classic, teoria e concetti sulle criptovalute, visita [etherplan.com](https://etherplan.com).

## Passo 1: accedi a MetaMask

Il primo passo è accedere per sbloccare MetaMask.

![Passo 1](./01.png)

## Passo 2: guarda la schermata iniziale

Vedrai la tua solita schermata iniziale. In questo caso la rete predefinita è Ethereum (ETH) e il tuo account viene mostrato come al solito. Quando usi altre reti, saranno mostrate come predefinite allo sblocco di MetaMask se sono state le ultime usate.

Nel mio caso, la rete iniziale è Ethereum e ho un saldo pari a zero nel mio account ETH `0x48c1...EfF3`.

![Passo 2](./02.png)

## Passo 3: apri il menu a tendina delle reti

Il passo successivo è aprire il menu a tendina delle reti. Puoi farlo cliccando sulla barra in cui vedi la rete predefinita.

Come si vede sopra, l'elenco predefinito delle reti contiene la mainnet di Ethereum e le sue testnet più popolari.

“Local Host 8545” sarebbe una connessione a un nodo Ethereum, se ne avessi uno in funzione sul tuo computer.

“Custom RPC” è l'opzione per aggiungere reti personalizzate, in questo caso ETC.

“RPC” significa “remote procedure call” (chiamata di procedura remota), il termine per il protocollo che le macchine usano perché un programma possa chiamarne altri su macchine remote.

![Passo 3](./03.png)

## Passo 4: seleziona Custom RPC

Il passo successivo, quindi, è cliccare su “Custom RPC”.

![Passo 4](./04.png)

## Passo 5: guarda il modulo per la nuova rete

Dopo aver selezionato “Custom RPC” vedrai il modulo per aggiungere una rete. In alto c'è un messaggio di sicurezza, e sotto cinque opzioni con campi vuoti per inserire la nuova rete che vuoi usare:

- Network Name: il nome della rete che vuoi aggiungere.
- New RPC URL: un URL per l'RPC della rete che vuoi aggiungere.
- Chain ID: l'ID per inviare e indirizzare le transazioni alla rete che vuoi aggiungere.
- Currency Symbol (facoltativo): il simbolo della valuta della rete che vuoi aggiungere. Per esempio, “ETH” è il simbolo di Ethereum ed “ETC” è il simbolo di Ethereum Classic.
- Block Explorer URL (facoltativo): MetaMask ha link a explorer della blockchain per ogni rete, per controllare la storia degli account, le nuove transazioni inviate e i saldi, quindi qui aggiungeresti un block explorer per la rete che vuoi aggiungere.

![Passo 5](./05.png)

## Passo 6: inserisci le informazioni della rete Ethereum Classic

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (facoltativo): `ETC`
- Block Explorer URL (facoltativo): `https://etc.blockscout.com`

## Passo 7: trova Ethereum Classic nel menu a tendina delle reti

Una volta aggiunto ETC, lo vedrai nell'elenco delle reti del menu a tendina.

![Passo 7](./07.png)

## Passo 8: puoi vedere lo stesso account, ma su ETC

Se vai al tuo account, noterai che è lo stesso del tuo account ETH. Nel mio caso è lo stesso account `0x48c1...EfF3`.

Questo succede perché ETH ed ETC usano lo stesso formato di account, quindi gli account di Ethereum si possono usare anche su Ethereum Classic.

Ti ricorderai che avevo un saldo pari a zero nel mio account ETH, ma ora nello stesso account si vede un saldo di 1 ETC, su Ethereum Classic. Questo perché per questa dimostrazione ho inviato 1 ETC a questo account sulla rete Ethereum Classic.

Nota anche che ora nella barra delle reti compare la rete ETC, e per il saldo viene usato il simbolo “ETC”.

![Passo 8](./08.png)

## Passo 9: puoi tornare a Ethereum con lo stesso account

Dato che le due reti usano lo stesso formato di account, puoi tornare alla mainnet di Ethereum e vedrai di nuovo il tuo account ETH con lo stesso numero.

![Passo 9](./09.png)

## Passo 10: puoi tornare a Ethereum Classic con lo stesso account

Per usare la rete ETC, seleziona di nuovo Ethereum Classic nel menu a tendina delle reti, dove rivedrai i tuoi saldi in ETC.

![Passo 10](./10.png)

//

Ti auguro buona fortuna nell'investire in ETC e nell'usarlo!

---

**Code is Law**

## Dettagli attuali della rete

Gli screenshot qui sopra risalgono a marzo 2021, e da allora i menu di MetaMask sono cambiati. Le pagine di supporto di MetaMask oggi descrivono due strade. Una è "Add a custom network" sotto Networks. L'altra è collegare il wallet su Chainlist e cliccare "Add Chain". MetaMask precisa di non gestire i dati di Chainlist, quindi controlla i dettagli prima di approvare. La voce di Ethereum Classic su Chainlist usa il chain ID 61 (0x3d) e il simbolo ETC, e indica https://etc.blockscout.com come explorer Blockscout. Il vecchio indirizzo blockscout.com/etc/mainnet del passo 6 si è spostato lì. Le reti aggiunte nell'estensione non si sincronizzano con MetaMask Mobile, quindi aggiungi ETC su ogni dispositivo.
