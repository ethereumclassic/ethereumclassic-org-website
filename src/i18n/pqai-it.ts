import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Campagna 2027 per la diversità dei client",
  description:
    "Che cos'è PQAI, quando sono previsti i fork Wasp e Stinger su Ethereum Classic e come installare, aggiornare e seguire ciascuno dei cinque client.",
  dek: "Ethereum Classic affronterà presto due aggiornamenti del protocollo, Wasp e Stinger, per diventare sicura contro computer quantistici e IA.",
  goal: "Oggi la maggior parte della rete usa Core-Geth, quindi la rete sarà più sicura se la maggior parte degli operatori passa a un client alternativo. Questa pagina segue il percorso verso una ripartizione equa tra cinque client, con le istruzioni per eseguire ciascuno.",
  newTab: "(si apre in una nuova scheda)",
  timeline: {
    label: "Il percorso verso i due fork",
    today: { name: "Oggi", when: "Regole Spiral" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Attiva, aperta a tutti",
        testnet: "Inizio febbraio 2027",
        mainnet: "1º trimestre 2027",
      },
      stinger: { fork: "2º trimestre 2027" },
    },
  },
  choose: "Scegli un client",
  what: {
    heading: "Che cos'è PQAI?",
    lead: "PQAI sta per post-quantistico e IA. È il piano per portare gli account di Ethereum Classic a firme che un computer quantistico non può falsificare.",
    items: {
      risk: {
        title: "Il rischio",
        text: "Ogni account firma con ECDSA. Un computer quantistico abbastanza grande potrebbe violarlo, e l'IA viene usata per cercare attacchi più veloci.",
      },
      operators: {
        title: "Operatori di nodi",
        text: "Se gestisci un nodo, aggiornalo prima di ogni fork. Se possiedi soltanto ETC, per ora non c'è nulla da fare.",
      },
      wasp: {
        title: "Prima arriva Wasp",
        text: "[Wasp](/wasp/) permette a un indirizzo esistente di eseguire il codice di un contratto, preparando il terreno per Stinger, e fissa la base fee a zero. Tutti gli operatori di nodi dovranno passare a una nuova versione prima del fork. Un nodo che non lo fa smetterà di seguire la rete.",
      },
      stinger: {
        title: "Stinger aggiunge la nuova firma",
        text: "[Stinger](/stinger/) permette a ogni account di passare a una firma costruita per resistere ai computer quantistici mantenendo il proprio indirizzo.",
      },
    },
    learn: "Approfondisci",
    more: {
      ecips: "ECIP",
      discussion: "Discussione sugli ECIP",
      calls: "Call della comunità",
      info: "Informazioni su PQAI",
    },
  },
  figure: {
    label: "La quota di ciascun client, dall'inizio del 2027 all'obiettivo",
    nav: "Scegli un client per le sue istruzioni",
    today: "Oggi",
    acceptable: "Obiettivo",
    acceptableWhy:
      "Meno della metà, così un bug in un solo client non può trascinare con sé la maggior parte della rete.",
    ideal: "Ideale",
    idealShare: "Ogni client al 20%",
    idealWhy: "Cinque parti uguali. Se un client si guasta, l'80% dei nodi va avanti.",
    nodes: "{count} nodi",
    share: "{name}: {share}",
  },
  draw: {
    heading: "Trova il tuo client",
    plain:
      "Uno dei quattro diversi da Core-Geth se sei un utente singolo. Tre qualsiasi dei cinque se gestisci una pool o un exchange con molti utenti.",
    roles: {
      solo: {
        name: "Sono un utente singolo",
        about: "È consigliato un client di minoranza scelto a caso.",
        why: "Ogni nodo che lascia Core-Geth avvicina la rete a una ripartizione equa.",
      },
      pool: {
        name: "Gestisco una pool o un exchange con molti utenti",
        about: "Sono consigliati tre client scelti a caso.",
        why: "Se uno perde la sincronizzazione, puoi passare rapidamente ai due che concordano.",
      },
    },
  },
  why: {
    heading: "Preparati prima del fork",
    items: {
      update: {
        title: "Tutti devono aggiornare",
        text: "L'ultimo hard fork è stato [Spiral](/spiral/), nel febbraio 2024. Le vecchie versioni non si sincronizzeranno quando Wasp si attiverà.",
      },
      practise: {
        title: "Esercitati ora",
        text: "Oggi i 5 client supportano Spiral, quindi puoi cambiare client, sincronizzare e aggiornare con largo anticipo sul prossimo fork.",
      },
      follow: {
        title: "Segui le versioni",
        text: "Wasp arriva in una nuova versione che non è ancora uscita. [Iscriviti](/feeds/pqai.xml) per saperlo, e aggiorna quando è pronta.",
      },
    },
  },
  pick: {
    heading: "Scegli un client",
    methods: { source: "Sorgente", binary: "Binario", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Sorgente non ancora disponibile",
      binary: "Binario non ancora disponibile",
      nix: "Nessun pacchetto Nix funzionante per ora",
      docker: "Immagine Docker non ancora disponibile",
    },
    docs: "Istruzioni di installazione di {name}",
    guide: "La guida passo passo di Kevin Lord",
    options: { mordor: "Testnet Mordor", mine: "Mining", ports: "Accanto a un altro client" },
    install: "Installa",
    installStart: "Installa e avvia",
    start: "Avvia",
    update: {
      binary: "Per aggiornare, ferma il nodo, reinstalla e avvialo. I dati della catena restano.",
      source: "Per aggiornare, ferma il nodo, esegui questo e avvialo",
      nix: "Per aggiornare, inserisci la nuova versione e l'hash, entrambi già compilati qui, ed esegui",
      docker: "Per aggiornare, esegui questo e reinstalla. I dati della catena restano.",
    },
    mining:
      "Inserisci l'indirizzo che deve ricevere il pagamento. I miner prelevano il lavoro dalla porta RPC, raggiungibile solo da questa macchina.",
    release: "Versione",
    maintainedBy: "Curato da",
    noRelease: "Ancora nessuna",
    follow: "Segui gli aggiornamenti",
    feed: "Versioni di {name}, via RSS",
    email: "Email da GitHub",
    emailHow: "Nel repository, scegli Watch, Custom, Releases.",
    all: "Tutti e cinque e le date dei fork, via RSS",
    more: "Altro",
    page: "Scheda",
    docsSite: "Guide",
    repo: "GitHub",
    copy: "Copia",
    copied: "Copiato",
    manual: "Qui non c'è un comando per {tag}. Scarica la versione dalla relativa pagina.",
    clients: {
      "core-geth": {
        about:
          "Una versione di go-ethereum per Ethereum Classic e altre catene Proof of Work, scritta in Go.",
        wasp: "Su un branch",
        notes: {
          source: "Richiede Git, Go e un compilatore C.",
        },
      },
      fukuii: {
        about: "Un client indipendente scritto in Scala, che prosegue Mantis di Input Output.",
        wasp: "Nella versione, disattivato",
        feedNote: "Include anche le build notturne.",
        notes: {
          binary:
            "Richiede Java 25 o successivo. I dati precedenti alla 1.0 non si aprono, quindi quei nodi devono sincronizzarsi di nuovo.",
          source: "Richiede Git, Java 25 e sbt.",
          docker: "RPC risponde solo all'interno del container.",
        },
        mining:
          "Inserisci l'indirizzo che deve ricevere il pagamento. I miner usano RPC sulla porta 8546, oppure Stratum sulla 8008, dove ogni miner accede con un proprio indirizzo.",
      },
      "geth-classic": {
        about:
          "Abbreviazione di Go Ethereum Classic. L'attuale go-ethereum, scritto in Go, con le regole di Ethereum Classic.",
        wasp: "Su un branch",
        notes: {
          source:
            "Richiede Git, Go 1.25 o successivo e un compilatore C. Su una macchina che eseguiva Core-Geth, Getc ne riprende i dati, quindi prima ferma Core-Geth e fai una copia dei dati.",
          binary:
            "Su una macchina che eseguiva Core-Geth, Getc ne riprende i dati, quindi prima ferma Core-Geth e fai una copia dei dati.",
          nix: "Su una macchina che eseguiva Core-Geth, Getc ne riprende i dati, quindi prima ferma Core-Geth e fai una copia dei dati.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "Il client Nethermind, scritto in C#, con un plugin che aggiunge le regole di Ethereum Classic.",
        wasp: "Su un branch",
        notes: {
          source:
            "Compila solo il plugin, per un Nethermind installato dal binario. Richiede Git e .NET SDK.",
        },
      },
      retc: {
        about:
          "Il client Reth, scritto in Rust, con l'aggiunta della Proof of Work e delle regole di Ethereum Classic.",
        wasp: "Su un branch",
        notes: {
          binary:
            "Il progetto lo definisce sperimentale. Richiede un processore x86-64 con AVX2, glibc 2.34 o successivo e, per verificare il download, GitHub CLI. La prima sincronizzazione riesegue l'intera catena o parte da uno snapshot con `retc download`.",
          source:
            "Il progetto lo definisce sperimentale. Richiede Git e Rust 1.100 o successivo. La prima sincronizzazione riesegue l'intera catena o parte da uno snapshot con `retc download`.",
        },
      },
    },
  },
};
