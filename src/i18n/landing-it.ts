import type { LandingStrings } from "./landing";

const ordinals = ["Primo", "Secondo", "Terzo", "Quarto", "Quinto", "Sesto", "Settimo", "Ottavo"];

export const landing: LandingStrings = {
  title: "Code is Law",
  wordmark: "Ethereum Classic",
  start: "Avanti",
  description:
    "Ethereum Classic, la catena originale di Ethereum. Proof of work, smart contract, un'offerta fissa e un protocollo che non sceglie vincitori.",
  statueLabel:
    "La Giustizia disegnata con punti verdi. All'inizio la statua si vede per intero, e scorrendo ci si avvicina a una sua parte dopo l'altra.",
  statueCredit: "Modello della statua dalla Lady Justice di SR_STUDIO, CC BY 4.0",
  statueCreditUrl:
    "https://sketchfab.com/3d-models/lady-justice-with-scales-and-sword-3845e08853de4572960763b59f37890f",
  marquee: {
    label: "Dati della rete",
    daysToNext: "circa {n} giorni alla prossima riduzione",
    ofCap: "{n} / {cap} ETC",
    capShare: "{n}",
    change: {
      up: "in rialzo del {pct} per cento nelle ultime 24 ore",
      down: "in calo del {pct} per cento nelle ultime 24 ore",
      flat: "invariato nelle ultime 24 ore",
      basis: "variazione in 24 h rispetto al {time}, {source}",
    },
  },
  figures: {
    pendingTransactions: "Transazioni in sospeso (media di 24 h)",
    accounts: "Account che hanno inviato una transazione",
    blockTimeMax: "Tempo di blocco più lungo (24 h)",
    priceUsd: "Prezzo (USD)",
    priceChange24h: "Variazione del prezzo (24 h)",
    marketCapUsd: "Capitalizzazione (USD)",
    height: "Altezza del blocco",
    difficulty: "Difficoltà",
    totalDifficulty: "Lavoro cumulativo",
    blockTime: "Tempo di blocco",
    gasPrice: "Prezzo del gas consigliato",
    blockFullness: "Riempimento dei blocchi (24 h)",
    hashrate: "Hashrate",
    era: "Era",
    blocksToNextEra: "Blocchi alla prossima riduzione",
    daysToNextEra: "Giorni alla prossima riduzione (stima)",
    blockReward: "Ricompensa per blocco",
    supply: "Offerta",
    supplyCapShare: "Quota del tetto di offerta emessa",
    workShareOfEthFreeze: "Lavoro rispetto ai 58,75 ZH a cui Ethereum si è fermato",
    transactions24h: "Transazioni (24 h)",
    transactionsTotal: "Transazioni totali",
    addresses: "Indirizzi",
    nodes: "Nodi",
    daysSinceGenesis: "Giorni dalla genesi",
    nodeCountries: "Paesi con nodi",
    nodeVersions: "Versioni dei client in uso",
  },
  figureTitle: {
    fetched: "{source}, rilevato il {time}",
    stale: ", ultimo valore valido, la fonte non risponde da allora",
  },
  listSeparator: ", ",
  search: {
    heading: "Esplora Classic",
    examples: [
      "core-geth",
      "Thanos",
      "quante conferme",
      "wallet",
      "mining pool",
      "code is law",
      "Spiral",
      "proof of work",
    ],
    example: 'Prova "core-geth" o "quante conferme"',
    more: [
      "ECIP-1017",
      "Gotham",
      "faucet",
      "Atlantis",
      "Agharta",
      "Phoenix",
      "Mystique",
      "attacco 51%",
      "hard fork",
      "The DAO",
      "block explorer",
      "hardware wallet",
    ],
    chipsLabel: "Ricerche di esempio",
  },
  doors: {
    heading: "Da dove iniziare",
    setup: {
      title: "Prepara un wallet",
      text: "Wallet web, mobile e hardware che custodiscono ETC.",
    },
    get: { title: "Ottieni ETC", text: "Exchange e swap che quotano ETC." },
    node: {
      title: "Avvia un nodo",
      text: "Core-Geth, Besu e gli altri client, con le loro modalità di sincronizzazione.",
    },
    build: {
      title: "Sviluppa",
      text: "La stessa EVM e gli stessi strumenti. Pubblica con Hardhat o Foundry.",
    },
    mine: {
      title: "Mina ETC",
      text: "Pool, software e hardware per minare con Etchash.",
    },
    faqs: {
      title: "Leggi le domande frequenti",
      text: "Risposte per utenti, investitori, miner e sviluppatori.",
    },
    why: {
      title: "Scopri perché ETC",
      text: "Da dove viene, a cosa serve la decentralizzazione e perché Code is Law.",
    },
    timeline: {
      title: "Guarda la cronologia",
      text: "Gli aggiornamenti e i grandi eventi dal 2014, e i fork ancora in arrivo.",
    },
    community: {
      title: "Unisciti alla comunità",
      text: "Canali in cui parlare, team al lavoro ed eventi a cui andare.",
    },
  },
  activity: {
    heading: "Ultime novità",
    all: "Tutte le notizie",
  },
  principles: {
    heading: "I principi di Ethereum Classic",
    plinth: {
      title: "Proof of Work",
      text: "La Proof of Work lega Ethereum Classic alla realtà fisica. I miner spendono energia per aggiungere ogni blocco, con [[l'hashrate più alto]] tra tutte le blockchain EVM.",
    },
    sword: {
      title: "Smart contract",
      text: "Gli smart contract fanno rispettare da soli i propri termini. Funzionano esattamente come sono stati programmati, senza interruzioni, censura o interferenze di terzi. [[Il codice, i wallet e gli strumenti scritti per Ethereum]] sono in gran parte compatibili.",
    },
    scales: {
      title: "Moneta sana",
      text: "Come Bitcoin, Ethereum Classic distribuisce le nuove monete secondo un calendario fisso. La ricompensa per blocco scende del 20% ogni cinque milioni di blocchi, quindi [[l'offerta non supererà mai circa 210,7 milioni di ETC]].",
    },
    blindfold: {
      title: "Neutralità del protocollo",
      text: "Costruito sui principi cypherpunk, il protocollo è cieco rispetto a chi sei. [[Le stesse regole valgono per tutti]], ed Ethereum Classic le ha mantenute nel 2016, quando Ethereum ha modificato lo stato per rimborsare The DAO. Code is Law.",
    },
    decade: "Più di dieci anni",
    decadeLine:
      "Nei {years} anni trascorsi {genesis}, i miner hanno protetto {tx} transazioni in {blocks} blocchi con {hashes} hash.",
    decadeShort:
      "Nei {years} anni trascorsi {genesis}, i miner hanno protetto {blocks} blocchi con {hashes} hash.",
    genesis: "dalla genesi",
  },
  circuit: {
    heading: "Cronologia",
    sub: "I principali eventi di Ethereum Classic, dalla genesi a oggi.",
    more: "Altro su Classic",
    intro:
      "Ethereum Classic disegnato come un circuito stampato. Ethereum si stacca al blocco 1.920.000, ogni attacco del 51% si dirama e colpisce la traccia, e gli aggiornamenti che Ethereum Classic ha preso da Ethereum arrivano come ponticelli.",
    hashrateUnit: "TH/s",
    hashrateAlt:
      "Hashrate da circa {from} {unit} nel {fromYear} a {to} {unit} nel {toYear}, con un picco di {peak} {unit} a {peakMonth}.",
    hashratePeak: "Picco {value} {unit}",
    hashrateStart: "Hashrate {value} {unit}",
    block: (n: string) => `blocco ${n}`,
    range: (from: string, to: string) => `da ${from} a ${to}`,
    secondWave: "Seconda ondata di attacchi del 51%",
    era: (n: number) => `${ordinals[n - 2] ?? `${n - 1}°`} Fifthening`,
    reward: (reward: string) => `${reward} ETC`,
    expected: (date: string) => `previsto verso ${date}`,
    head: "Blocco {n}",
    headLine: "ancora in costruzione, un blocco ogni {seconds} secondi circa",
    now: "oggi",
  },
  numbers: {
    heading: "La catena in cifre",
    trend: "{change} in {days} giorni",
    more: "Altre statistiche",
    mapLink: "Dove gira la rete, nella pagina delle statistiche",
  },
  network: {
    heading: "Dove gira la rete",
    lead: "{nodes} nodi in {countries} paesi.",
    mapLabel:
      "Mappa del mondo a punti con un cerchio per paese, di area proporzionale ai nodi presenti. La maggior parte dei nodi gira in {list}.",
    country: "{name} {n}",
    countriesLabel: "Paesi con più nodi",
    regionsLabel: "Nodi per continente",
    regions: {
      europe: "Europa",
      asia: "Asia",
      northAmerica: "Nord America",
      southAmerica: "Sud America",
      africa: "Africa",
      oceania: "Oceania",
    },
    clientsHeading: "Diversità dei client",
    otherClients: "Altro software",
    clientsLink: "Confronta i client",
    releasesHeading: "Versioni di {client}",
    releasesText:
      "Le versioni dichiarate dai nodi {client}. Le build con nome riportano il nome del loro operatore al posto della versione.",
    otherReleases: "Altre versioni",
    namedBuilds: "Build con nome",
  },
};
