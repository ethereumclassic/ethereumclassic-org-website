---
title: Il futuro di Classic
summary: Una panoramica della direzione futura dello sviluppo e di come si prendono le decisioni nell'ecosistema di Ethereum Classic, in base alla sua storia e ai suoi principi.
translation: machine
---

A differenza di molti altri progetti blockchain, Ethereum Classic non ha un comitato organizzativo centrale che prende le decisioni, quindi ciò che entra nel protocollo viene stabilito da un sistema organico, meritocratico ed emergente, non dall'alto. Questo approccio non è pensato per produrre fin da subito una crescita esplosiva: il compromesso è fatto a favore della sostenibilità a lungo termine, e la perseveranza di Ethereum Classic lo ha messo in una posizione forte per la sua prossima fase di crescita, quando gli effetti di rete inizieranno a far crescere l'adozione a valanga.

In questa sezione spiegheremo questo processo, daremo uno sguardo d'insieme allo stato attuale di ETC e parleremo brevemente di alcuni possibili aggiornamenti oggi in discussione che potrebbero essere all'orizzonte per ETC.

## Il processo di aggiornamento

Ethereum Classic, come Bitcoin, non ha una roadmap nel senso tradizionale dello sviluppo software, ma un processo che permette di introdurre buone funzionalità se e quando arrivano e vengono approvate dalla comunità.

### Gli ECIP

Il [processo degli Ethereum Classic Improvement Proposal (ECIP)](/ecips/) è il modo in cui gli aggiornamenti di Ethereum Classic vengono discussi e valutati con rigore dalla sua comunità di sviluppatori. Il processo è aperto, e chiunque può contribuire scrivendo un ECIP che un giorno potrebbe entrare in Ethereum Classic.

### Muoversi piano e non rompere niente

Di solito, per introdurre nuove funzionalità serve un sostegno schiacciante, o almeno nessuna opposizione significativa da parte della comunità di Ethereum Classic, e questo rende ETC, come BTC, piuttosto prudente nel suo sviluppo tecnologico. Senza un gruppo centrale che orienti le decisioni sugli aggiornamenti, il rischio di una scissione della catena in caso di forte opposizione fa sì che gli hard fork su ETC tendano a essere sicuri, graduali e soprattutto non contesi.

Invece della mentalità "move fast and break things", che può causare danni economici se qualcosa va storto, gli aggiornamenti importanti vengono di solito ponderati, affinati e testati a lungo prima di entrare nel protocollo, così che si possa raggiungere un vero consenso _prima_ di un fork.

Inoltre si fa attenzione a garantire, per quanto possibile, che i contratti pubblicati già nel 2015 possano continuare a funzionare fedelmente per sempre, e che _Code is Law_ venga rispettato.

Questo non significa che ETC non sappia innovare quando se ne presenta l'occasione. Un esempio è il [fork Thanos](/thanos/), che ha sfruttato la crescita del DAG di Ethereum per aumentare la sicurezza, permettendo a una categoria di GPU altrimenti abbandonata di minare ETC. Per Ethereum Classic è stato un aggiornamento facile, vantaggioso per tutti.

### Innovazione ereditata

Ethereum Classic mantiene la compatibilità con la Ethereum Virtual Machine, e così eredita tutte le innovazioni che nascono sulle altre catene EVM, tra cui sistemi di contratti, strumenti per sviluppatori, librerie e altri concetti generali finanziati e sviluppati soprattutto per quelle catene.

Gli Optimistic Rollup, una promettente tecnologia di Layer 2 che migliora la scalabilità tramite transazioni fuori dalla catena, ne sono un ottimo esempio. Grazie alla natura del software libero e open source, milioni di dollari di ricerca e sviluppo sono stati spesi da progetti e team senza alcun legame con Ethereum Classic. Grazie alla compatibilità EVM generale, questa innovazione ha aumentato indirettamente l'utilità e il valore di ETC.

### Ethereum come testnet

Un vantaggio di questo approccio è che Ethereum Classic può restare a guardare mentre altre catene si prendono il rischio di introdurre nuove funzionalità. Solo dopo che si sono dimostrate sicure ed efficaci, le buone funzionalità possono essere introdotte con un rischio e uno sforzo di sviluppo minimi.

In questo senso le altre catene EVM si possono vedere come testnet incentivate di Ethereum Classic, con test molto più rigorosi di quelli che potrebbe offrire una testnet tradizionale.

## Uno sguardo avanti

Questa sezione è stata scritta nel gennaio 2022, prima che Ethereum passasse alla Proof of Stake con [[merge|The Merge]] il 2022-09-15.

Nel momento in cui scriviamo, il 2022 è appena iniziato, ed ETC apre l'anno con un'ondata di attività. Una lunga serie di nuove [app](/apps/) e di nuovi utenti si è aggregata in modo organico, e l'ecosistema di ETC inizia a mostrare segni di effetti di rete, che faranno crescere l'adozione a valanga man mano che la rete diventa più utile e preziosa.

La crescita recente si deve in parte a un esercito sempre più numeroso di creatori di contenuti e influencer di Ethereum Classic, che hanno creato [video](/videos/) e meme e spinto l'adozione attraverso i social.

### The Merge

La catena mainnet di Ethereum™, pur con qualche piccolo ritardo, sembra sempre più vicina a completare la migrazione dalla Proof of Work alla Proof of Stake, nota come _The Merge_. Per Ethereum Classic sarà un evento estremamente rilevante, perché è probabile che i miner con GPU rimasti senza casa cercheranno altre catene da minare, ed Ethereum Classic è una scelta ovvia.

La migrazione dei miner da ETH a ETC porterà probabilmente una nuova ondata di interesse verso l'ecosistema di Ethereum Classic, aumenterà la sicurezza della rete e accelererà l'adozione e il valore della rete.

Inoltre, se durante o dopo "The Merge" ci fossero problemi a breve termine, magari per problemi imprevisti di teoria dei giochi o per exploit del protocollo dovuti alla complessità aggiuntiva, Ethereum Classic sarà pronto a offrire una catena di riserva che resta sul collaudato protocollo Ethereum di oggi. Nel lungo periodo, il passaggio alla Proof of Stake porterà probabilmente a un'ulteriore centralizzazione della mainnet di Ethereum™, rendendola vulnerabile ad altri tipi di attacchi sociali, ai quali ETC resterà immune.

### Versionamento della EVM

Dato che Ethereum Classic punta a mantenere _Code is Law_ per molti decenni, se non per secoli, una funzionalità molto utile sarà il _versionamento_ dei contratti pubblicati. Offre diversi vantaggi importanti per il funzionamento e la manutenzione a lungo termine di Ethereum Classic, in particolare rende molto più facile mantenere _Code is Law_ lasciando comunque la flessibilità di aggiornare in futuro l'esecuzione dei contratti.

Invece di preoccuparsi che una modifica al protocollo, come un nuovo prezzo del gas, possa rompere i vecchi contratti, con il versionamento il codice pubblicato avrebbe la garanzia di girare sempre su una versione compatibile della EVM, in base al numero del blocco in cui è stato pubblicato. Inoltre i contratti futuri potrebbero scegliere funzionalità che altrimenti romperebbero i vecchi contratti, e così Ethereum Classic potrebbe offrire nuove tecnologie come schemi di firma, aggiungere o modificare il comportamento degli opcode e così via, senza toccare le applicazioni esistenti.

Pur girando su una versione diversa della EVM, i contratti futuri potrebbero comunque comunicare con i vecchi contratti tramite la stessa API (o una tradotta), mantenendo l'interoperabilità. Il versionamento non sembra avere svantaggi evidenti, a parte la complessità aggiuntiva necessaria per implementarlo.

### Layer 2

È sempre più chiaro che l'unico modo ragionevole per far scalare le blockchain è a livelli. Con il Lightning Network di Bitcoin all'avanguardia in questo nuovo campo promettente, Ethereum segue con gli State Channel, gli Optimistic Rollup, gli zk-Rollup e altre tecnologie emergenti.

Il Layer 2 promette garanzie adeguate di decentralizzazione e trustlessness, con una capacità di transazioni molto maggiore, gestendo lo stato fuori dalla catena e usando la catena di base per regolarlo. In teoria in molti sistemi di Layer 2 non c'è un limite massimo al numero di transazioni al secondo, e possono soddisfare esigenze d'uso su scala di civiltà.

Con la EVM di Ethereum Classic e il suo impegno verso una Proof of Work che finirà per dominare il mining con ETCHash, sarà una delle poche scelte per un livello di base di grado sovrano capace di sostenere tutta la gamma di soluzioni L2.
