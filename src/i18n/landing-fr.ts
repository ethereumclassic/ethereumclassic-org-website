import type { LandingStrings } from "./landing";

const ordinal = (n: number) => (n === 1 ? "1re" : `${n}e`);

export const landing: LandingStrings = {
  title: "Code is Law",
  wordmark: "Ethereum Classic",
  start: "Continuer",
  description:
    "Ethereum Classic, la chaîne Ethereum originelle. La preuve de travail, les smart contracts, une offre plafonnée et un protocole qui ne choisit pas de gagnants.",
  statueLabel:
    "La Justice dessinée en points verts. La statue apparaît d’abord en entier, puis le défilement s’approche d’une partie après l’autre.",
  statueCredit: "Statue d’après le modèle Lady Justice de SR_STUDIO, CC BY 4.0",
  statueCreditUrl:
    "https://sketchfab.com/3d-models/lady-justice-with-scales-and-sword-3845e08853de4572960763b59f37890f",
  marquee: {
    label: "Chiffres du réseau",
    daysToNext: "env. {n} jours avant la prochaine réduction",
    ofCap: "{n} / {cap} ETC",
    capShare: "{n}",
    change: {
      up: "en hausse de {pct} % sur 24 heures",
      down: "en baisse de {pct} % sur 24 heures",
      flat: "stable sur 24 heures",
      basis: "Variation sur 24 h par rapport au {time}, {source}",
    },
  },
  figures: {
    pendingTransactions: "Transactions en attente (moyenne sur 24 h)",
    accounts: "Comptes ayant envoyé une transaction",
    blockTimeMax: "Temps de bloc le plus long (24 h)",
    priceUsd: "Prix (USD)",
    priceChange24h: "Variation du prix (24 h)",
    marketCapUsd: "Capitalisation (USD)",
    height: "Hauteur de bloc",
    difficulty: "Difficulté",
    totalDifficulty: "Travail cumulé",
    blockTime: "Temps de bloc",
    gasPrice: "Prix du gas conseillé",
    blockFullness: "Remplissage des blocs (24 h)",
    hashrate: "Hashrate",
    era: "Ère de récompense",
    blocksToNextEra: "Blocs avant la prochaine réduction",
    daysToNextEra: "Jours avant la prochaine réduction (est.)",
    blockReward: "Récompense de bloc",
    supply: "Offre",
    supplyCapShare: "Part du plafond émise",
    workShareOfEthFreeze: "Travail par rapport aux 58,75 ZH où Ethereum s’est arrêté",
    transactions24h: "Transactions (24 h)",
    transactionsTotal: "Transactions au total",
    addresses: "Adresses",
    nodes: "Nœuds",
    daysSinceGenesis: "Jours depuis la genèse",
    nodeCountries: "Pays avec des nœuds",
    nodeVersions: "Versions de clients en service",
  },
  figureTitle: {
    fetched: "{source}, relevé le {time}",
    stale: ", dernière valeur valide, la source ne répond plus depuis",
  },
  listSeparator: ", ",
  search: {
    heading: "Explorer Classic",
    examples: [
      "core-geth",
      "Thanos",
      "confirmations",
      "portefeuilles",
      "pools de minage",
      "code is law",
      "Spiral",
      "preuve de travail",
    ],
    example: "Essayez « core-geth » ou « confirmations »",
    more: [
      "Mordor",
      "ECIP-1017",
      "Gotham",
      "Atlantis",
      "Agharta",
      "Phoenix",
      "Mystique",
      "MetaMask",
      "monnaie saine",
      "décentralisation",
      "attaque 51 %",
      "explorateur de blocs",
    ],
    chipsLabel: "Exemples de recherche",
  },
  doors: {
    heading: "Pour commencer",
    setup: {
      title: "Installer un portefeuille",
      text: "Des portefeuilles web, mobiles et matériels qui gèrent l’ETC.",
    },
    get: {
      title: "Obtenir de l’ETC",
      text: "Les plateformes d’échange et les swaps qui listent l’ETC.",
    },
    node: {
      title: "Faire tourner un nœud",
      text: "Core-Geth, Besu et les autres clients, avec leurs modes de synchronisation.",
    },
    build: {
      title: "Développer",
      text: "La même EVM et les mêmes outils. Déployez avec Hardhat ou Foundry.",
    },
    mine: {
      title: "Miner de l’ETC",
      text: "Pools, logiciels et matériel pour miner avec Etchash.",
    },
    faqs: {
      title: "Lire les FAQ",
      text: "Des réponses pour les utilisateurs, les investisseurs, les mineurs et les développeurs.",
    },
    why: {
      title: "Pourquoi ETC ?",
      text: "D’où il vient, à quoi sert la décentralisation et pourquoi Code is Law.",
    },
    timeline: {
      title: "Voir la chronologie",
      text: "Les mises à niveau et les grands événements depuis 2014, et les forks à venir.",
    },
    community: {
      title: "Rejoindre la communauté",
      text: "Des canaux pour discuter, des équipes au travail et des événements où aller.",
    },
  },
  activity: {
    heading: "Dernières activités",
    all: "Toutes les actualités",
  },
  principles: {
    heading: "Ce que défend Ethereum Classic",
    plinth: {
      title: "La preuve de travail",
      text: "La preuve de travail rattache Ethereum Classic à la réalité physique. Les mineurs dépensent de l’énergie pour ajouter chaque bloc, avec [[le plus fort hashrate]] de toutes les blockchains EVM.",
    },
    sword: {
      title: "Les smart contracts",
      text: "Les contrats intelligents font respecter eux-mêmes leurs conditions. Ils s’exécutent exactement comme ils ont été programmés, sans interruption, censure ni ingérence d’un tiers. [[Le code, les portefeuilles et les outils écrits pour Ethereum]] sont pour la plupart compatibles.",
    },
    scales: {
      title: "Une monnaie saine",
      text: "Comme Bitcoin, Ethereum Classic distribue les nouvelles pièces selon un calendrier fixe. La récompense de bloc baisse de 20 % tous les cinq millions de blocs, si bien que [[l’offre ne dépassera jamais environ 210,7 millions d’ETC]].",
    },
    blindfold: {
      title: "La neutralité du protocole",
      text: "Fondé sur des principes cypherpunks, le protocole est aveugle à qui vous êtes. [[Les mêmes règles s’appliquent à tous]], et Ethereum Classic les a gardées en 2016, quand Ethereum a modifié l’état pour rembourser The DAO. Code is Law.",
    },
    decade: "Plus d’une décennie",
    decadeLine:
      "Au cours des {years} années écoulées {genesis}, les mineurs ont sécurisé {tx} transactions dans {blocks} blocs avec {hashes} hashs.",
    decadeShort:
      "Au cours des {years} années écoulées {genesis}, les mineurs ont sécurisé {blocks} blocs avec {hashes} hashs.",
    genesis: "depuis la genèse",
  },
  circuit: {
    heading: "Chronologie",
    sub: "Les grands événements d’Ethereum Classic, de la genèse à aujourd’hui.",
    more: "En savoir plus sur Classic",
    intro:
      "Ethereum Classic dessiné comme un circuit imprimé. Ethereum s’en va au bloc 1 920 000, chaque attaque à 51 % bifurque puis percute la piste, et les mises à niveau qu’Ethereum Classic a reprises d’Ethereum arrivent comme des fils de liaison.",
    hashrateUnit: "TH/s",
    hashrateAlt:
      "Le hashrate passe d’environ {from} {unit} en {fromYear} à {to} {unit} en {toYear}, avec un pic à {peak} {unit} en {peakMonth}.",
    hashratePeak: "Pic {value} {unit}",
    hashrateStart: "Hashrate {value} {unit}",
    block: (n: string) => `bloc ${n}`,
    range: (from: string, to: string) => `${from} à ${to}`,
    secondWave: "Deuxième vague d’attaques à 51 %",
    era: (n: number) => `${ordinal(n - 1)} réduction de la récompense`,
    reward: (reward: string) => `${reward} ETC`,
    expected: (date: string) => `prévu vers le ${date}`,
    head: "Bloc {n}",
    headLine: "toujours en cours de tracé, un bloc toutes les {seconds} secondes environ",
    now: "aujourd’hui",
  },
  numbers: {
    heading: "La chaîne en chiffres",
    trend: "{change} en {days} jours",
    more: "Plus de statistiques",
    mapLink: "Où tourne le réseau, sur la page des statistiques",
  },
  network: {
    heading: "Où tourne le réseau",
    lead: "{nodes} nœuds dans {countries} pays.",
    mapLabel:
      "Carte du monde en points avec un cercle par pays, dont la surface est proportionnelle au nombre de nœuds. Les pays qui comptent le plus de nœuds sont {list}.",
    country: "{name} {n}",
    countriesLabel: "Pays avec le plus de nœuds",
    regionsLabel: "Nœuds par continent",
    regions: {
      europe: "Europe",
      asia: "Asie",
      northAmerica: "Amérique du Nord",
      southAmerica: "Amérique du Sud",
      africa: "Afrique",
      oceania: "Océanie",
    },
    clientsHeading: "Diversité des clients",
    otherClients: "Autres logiciels",
    clientsLink: "Comparer les clients",
    releasesHeading: "Versions de {client}",
    releasesText:
      "Les versions que signalent les nœuds {client}. Les builds nommés portent le nom de leur opérateur à la place d’un numéro de version.",
    otherReleases: "Autres versions",
    namedBuilds: "Builds nommés",
  },
};
