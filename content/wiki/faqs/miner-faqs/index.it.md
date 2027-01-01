---
title: Domande frequenti per miner
summary: Domande frequenti per chi vuole minare la blockchain Proof of Work di Ethereum Classic.
translation: machine
---

> Non trovi qui la risposta alla tua domanda? Prova a chiedere sul server [discord](/channels/) della comunità ETC. In particolare, potrebbe interessarti il canale `#trading` del Discord di ETC.

Sei un miner o vuoi imparare a minare ETC? Questa pagina fa per te.

## Che hardware mi serve per minare ETC? {#what-hardware-do-i-need-to-mine-etc}

Le due principali categorie di hardware per minare Ethereum Classic sono le GPU e gli ASIC, e in ciascuna ci sono molte opzioni. Una breve guida per scegliere cosa usare si trova nella sezione [hardware per il mining](/mining-hardware-guide/).

## Che software posso usare per minare ETC? {#what-software-can-i-use-to-mine-etc}

A seconda del sistema operativo ci sono diverse opzioni. Consulta la sezione [software di mining](/mining-software/) per trovare gli strumenti giusti per te. Online trovi anche video tutorial cercando "How to mine Ethereum Classic".

## Prima minavo ETH. Cosa devo fare per passare a ETC? {#switching-from-mining-eth}

Ethereum ha smesso di usare il mining proof-of-work con il Merge del 2022-09-15. ETC usa Etchash, una versione di Ethash con la durata dell'epoca raddoppiata (ECIP-1099, attiva dal blocco 11,700,000), quindi le stesse GPU e gli stessi ASIC funzionano, e per passare basta puntare il miner verso un pool che supporta ETC.

## Cos'è un mining pool? {#what-is-a-mining-pool}

Ethereum Classic ha un hashrate elevato, quindi è molto improbabile che un piccolo miner solitario abbia la fortuna di minare un blocco da solo. Per questo, a meno di avere una grande attività di mining, chi mina da solo di solito entra in un mining pool per ricevere ricompense più piccole e più regolari, proporzionali all'hashrate che fornisce.

## Quali mining pool supportano ETC? {#which-mining-pools-support-etc}

Trovi un elenco dei pool che supportano Ethereum Classic nella sezione [mining pool](/mining-pools/), e i dati sulle dimensioni di questi pool nella sezione [monitor di rete](/network-monitors/).

## Qual è il mining pool migliore? {#which-mining-pool-is-best}

Cerca un pool con commissioni basse e abbastanza grande da trovare blocchi con una certa regolarità. Non è detto che convenga entrare nel pool più grande, perché distribuire l'hashrate tra pool diversi aiuta a mantenere decentralizzato Ethereum Classic.

## Minare ETC è redditizio? {#is-it-profitable-to-mine-etc}

Oggi la maggior parte dell'hashrate di ETC viene da ASIC Etchash, che minano in modo molto più efficiente delle GPU. Se il mining conviene dipende dall'efficienza e dalla scala del tuo hardware e, soprattutto, da quanto paghi l'elettricità.

Alcuni utenti scelgono di minare in perdita, perché così ottengono ETC "freschi" per transazioni senza alcuna provenienza.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Qual è l'algoritmo di mining di Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic usa l'algoritmo di mining [Etchash](https://github.com/eth-classic/etchash), una versione dell'Ethash di Ethereum che raddoppia la durata dell'epoca, così il DAG cresce a metà velocità ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), attiva dall'aggiornamento Thanos al blocco 11,700,000 del 2020-11-28). L'hardware usato per minare ETH prima del merge può minare anche ETC.

## Qual è la ricompensa per blocco di Ethereum Classic? {#what-is-the-block-reward}

La principale fonte di guadagno per i miner è la ricompensa base fissa stabilita da ECIP-1017. Ogni 5 milioni di blocchi la ricompensa scende del 20%, in modo simile all'halving di Bitcoin, e dal blocco 25,000,001 del 2026-07-22 è di 1,6384 ETC per blocco.

Ci sono anche altre 3 fonti di guadagno che i miner dovrebbero considerare quando calcolano la redditività, e che dipendono soprattutto dall'uso della rete:

- Commissioni sulle transazioni
- Tasso di uncle
- MEV (Miner Extractable Value)

## L'algoritmo di mining di Ethereum Classic è resistente agli ASIC? {#is-etchash-asic-resistant}

Ethash è stato progettato in origine per essere vincolato dalla memoria, con l'obiettivo di rendere non conveniente l'uso di ASIC (come quelli progettati per l'algoritmo SHA256 di Bitcoin).

Col tempo ci si è resi conto che [la resistenza agli ASIC non esiste](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Prima o poi qualsiasi algoritmo di mining, se è redditizio, spinge i progettisti di chip a trovare ottimizzazioni per quell'algoritmo, ed è quello che è successo con Ethash (e che Etchash ha ereditato).

Oggi diversi produttori vendono ASIC per Etchash. La serie Antminer E9 di [[bitmain|Bitmain]] è stata messa in vendita a luglio 2022, e [[jasminer|Jasminer]] produce le serie X4 e X16. A parità di hashrate consumano meno energia di una GPU.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Quale percentuale della ricompensa per blocco di ETC va ai miner? {#how-much-reward-goes-to-miners}

Il 100%. A differenza di molti altri progetti, che destinano una percentuale delle ricompense a un sistema di tesoreria centralizzato, ETC resta del tutto neutrale su questo punto. Nel 2021 una [proposta di tesoreria](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) di questo tipo è stata respinta dalla comunità ETC.

::see-also{ids="ecip-1098 ecip-1017"}

## Ethereum Classic sta passando all'algoritmo di mining SHA3? {#is-etc-switching-to-sha3}

No. ECIP-1049, la proposta del 2019 di passare l'algoritmo di mining di ETC a Keccak-256 (SHA3), è stata ritirata.

Prima che Ethereum passasse alla Proof of Stake c'era un dibattito aperto sul passaggio di ETC a SHA3, in parte per difendersi da "The Flood", l'hashrate inutilizzato che dopo il merge si sarebbe potuto usare per un attacco del 51% alla catena.

Dopo The Merge, invece di essere attaccata, ETC è diventata il "superpredatore" della famiglia di algoritmi di mining Ethash, e un attacco del 51% è diventato molto più difficile. Passare a un algoritmo SHA3 del tutto nuovo sacrificherebbe questa posizione sicura, e il tema non è più in discussione.

::see-also{ids="ecip-1049"}

## In futuro ETC passerà alla Proof of Stake? {#will-etc-switch-to-proof-of-stake}

Qualsiasi modifica a Ethereum Classic è tecnicamente *possibile*, ma un passaggio alla Proof of Stake è in pratica insostenibile, perché si è formato un consenso sulla superiorità della Proof of Work in termini di resistenza alla censura. Qualsiasi proposta di introdurre la Proof of Stake su Ethereum Classic verrebbe prima derisa e, se imposta nel codice dei client, provocherebbe una scissione della catena in due. Qualunque cosa succeda, ci sarà una versione di Ethereum Classic rimasta sulla Proof of Work, e questo rende in gran parte inutili i tentativi di introdurre la PoS.

Puoi leggere di più nella sezione [Proof of Work](/why-proof-of-work/).

## Cos'è un uncle? {#what-is-an-uncle}

Più miner competono per aggiungere blocchi alla blockchain, e inevitabilmente alcuni perdono la gara. La blockchain fa riferimento ai blocchi perdenti per diventare più sicura. Questi blocchi perdenti che contribuiscono alla sicurezza della blockchain si chiamano _uncle_ (zii). Il nome viene dal fatto che i blocchi hanno blocchi _parent_ (genitori) che li precedono. I blocchi perdenti non sono genitori, ma sono comunque imparentati con i genitori. Per questo sono come degli zii.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
