---
title: Nel 2027 con un sito NeoClassic
summary: Il sito di Ethereum Classic è stato ricostruito, con una nuova identità NeoClassic, un tracker per gli aggiornamenti PQAI, una cronologia dal blocco 0, grafici che risalgono al 2015 e una pagina per ogni ECIP.
imageAlt: La nuova homepage con il tema scuro, una statua verde retinata della Giustizia che regge la bilancia accanto alle parole Code is Law
translation: machine
---

Abbiamo ricostruito ethereumclassic.org da zero. Sulla nuova homepage ti accoglie la Giustizia, e scorrendo passi davanti al suo piedistallo, alla spada, alla bilancia e alla benda, uno per ogni principio alla base di Ethereum Classic. Sotto trovi le ultime notizie, la storia della catena disegnata come un circuito stampato e i dati della rete in tempo reale.

I vecchi post, video e guide sono venuti con noi, e i vecchi indirizzi portano alle nuove pagine.

## Segui gli aggiornamenti PQAI

Per il 2027 sono previsti due aggiornamenti della rete. [Wasp](/wasp/) è atteso sulla mainnet nel primo trimestre e permette ai normali account di eseguire codice dei contratti. [Stinger](/stinger/) è atteso nel secondo, e permette agli account di passare a firme che un computer quantistico non può falsificare.

Per entrambi ogni nodo deve aggiornarsi, quindi è un buon anno anche per cambiare client. Core-Geth gira sul 92% dei 487 nodi che contiamo, perciò un suo bug colpirebbe gran parte della rete. La [pagina PQAI](/pqai/) segue il passaggio a una divisione equa tra cinque client. Scegline uno e ti dà i comandi per installarlo, avviarlo e aggiornarlo.

![La pagina PQAI, con il calendario degli aggiornamenti a sinistra e a destra un diagramma in cui la quota di nodi di Core-Geth si restringe dal 92% di oggi a un obiettivo del 49%](./pqai.webp)

## Leggi la storia dal blocco 0

La [Cronologia](/timeline/) ha 235 voci, dal lancio di Frontier nel 2015 ai fork ancora in arrivo. Filtrala sui [fork](/timeline/?type=fork) per trovare un aggiornamento e il suo numero di blocco, oppure sugli incidenti per leggere di The DAO e degli attacchi al 51%. [Solo ETC](/timeline/?etc=1#timeline-view) tralascia ciò che è successo su Ethereum dopo la scissione.

![La cronologia filtrata sui fork, a partire da Frontier, Ice Age, Homestead e il DAO Fork](./timeline.webp)

## Controlla i numeri della catena

[Statistiche](/stats/) mostra la rete com'è adesso, con hashrate, offerta, commissioni, nodi e la data della prossima riduzione della ricompensa. I dati sulla catena vengono da nodi pubblici gestiti da fornitori diversi, e due di loro devono concordare prima che mostriamo un numero.

Ci sono anche 28 [grafici](/stats/charts/) su come si è arrivati fin qui. Il grafico dell'hashrate parte dal 2015-07-31, il giorno dopo la genesi, e il balzo del 2022 sono i miner arrivati da Ethereum dopo The Merge.

![Il grafico dell'hashrate dal 2015 alla fine del 2026, piatto fino al 2022, con picchi oltre i 300 TH/s nel 2022 e nel 2025](./hashrate-chart.webp)

Cerca anche Il giorno che darà ragione a ETC. Stima quando Ethereum Classic avrà alle spalle più lavoro totale di quanto ne avesse Ethereum quando ha abbandonato il mining. La stima di oggi cade a maggio 2033, e si sposta con l'hashrate.

## Consulta qualsiasi ECIP

Tutte le 99 Ethereum Classic Improvement Proposals hanno qui una pagina, con le persone che le hanno scritte e i fork che le hanno introdotte. La [tabella](/ecips/) si filtra per stato e tipo, così puoi vedere le [14 definitive](/ecips/?status=final) o scorrere le bozze.

![La tabella degli ECIP filtrata sulle 14 proposte definitive](./ecips.webp)

## Trova wallet, exchange e persone

Il sito ha pagine per 578 progetti che hanno supportato ETC nel corso degli anni. I [wallet](/wallets/), gli [exchange](/exchanges/) e le [app](/apps/) ancora attivi sono elencati in base a ciò che fanno. I 209 che hanno chiuso o abbandonato ETC conservano le loro pagine in [Dismessi](/retired/), e dove il sito di un progetto è sparito rimandiamo a una copia archiviata, se esiste.

[Persone](/people/) racconta chi ha costruito e finanziato Ethereum Classic e chi ne ha scritto, con link ai loro lavori. Tutto si collega nell'[Atlante](/atlas/), una mappa in cui ogni punto è una pagina e ogni linea è un link tra due di esse.

![L'Atlante, una mappa di punti colorati con gruppi attorno a Exchange, Wallet, Dismessi, Video e ETC Cooperative](./atlas.webp)

## Cerca senza Algolia

Premi `/` in qualsiasi pagina per cercare insieme nel wiki, nei post, nei video e nelle notizie. I risultati sono raggruppati per tipo, e un fork o un progetto che chiami per nome compare per primo. [Esplora](/explore/) ha la stessa ricerca, con sotto alcuni punti da cui partire.

![I risultati della ricerca per Thanos, con prima il fork, poi un evento, una persona e un programma di mining](./search.webp)

Il vecchio sito mandava le ricerche ad Algolia, un'azienda esterna. Non la usiamo più. La nuova ricerca si basa su [Pagefind](https://pagefind.app/), che crea un indice del sito ogni volta che pubblichiamo. Il tuo browser scarica dal nostro server le parti dell'indice che gli servono e fa la ricerca da solo, quindi quello che scrivi non viene inviato a un'altra azienda.

Così non abbiamo nemmeno una chiave di ricerca da proteggere. Dopo l'[incidente di sicurezza di novembre](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/) abbiamo dovuto considerare copiata quella di Algolia.

## Resta aggiornato sulle notizie

[Notizie](/news/) riunisce in un unico posto i nostri post, i video, le versioni dei client e la copertura sulla stampa. Per seguirci senza visitare il sito, iscriviti a uno dei [feed](/feeds/).

## Lingue, privacy e dati

Il sito è disponibile in 17 lingue, con tema chiaro e scuro. La maggior parte delle traduzioni è fatta da una macchina, e una pagina senza traduzione compare in inglese. Se qualcosa suona male nella tua lingua, mandaci una correzione.

Non impostiamo cookie e non usiamo script di tracciamento né pubblicità. I font arrivano dal nostro server, e un lettore video si carica solo quando premi play. I dettagli sono nella pagina [Note legali](/legal/).

Sviluppatori e agenti di IA possono aggiungere `.md` all'indirizzo di un post o di una pagina del wiki per averla in Markdown. [llms.txt](/llms.txt) elenca cosa c'è qui, e l'insieme dei link tra le pagine si scarica in un unico file, [graph.json](/graph.json).

## Aiutaci a migliorarlo

Ethereum Classic non è di nessuno, e chiunque può modificare questo sito. I post e le pagine del wiki hanno una matita per modificarli e una bandierina per segnalare un problema. Il codice e tutti i contenuti sono [su GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

Se lavori con un agente di IA, anche lui può aprire pull request. Nelle prossime settimane pubblicheremo istruzioni scritte per gli agenti, su come aggiungere o correggere una pagina, controllare la modifica e inviarla in revisione.

Se manca il tuo progetto, o abbiamo sbagliato qualcosa al riguardo, faccelo sapere.

## Buon anno

Ethereum Classic inizia il 2027 con due aggiornamenti in arrivo, cinque client per eseguirli e una nuova casa sul web. Siamo fiduciosi.

Buon anno, e avanti! 🐐
