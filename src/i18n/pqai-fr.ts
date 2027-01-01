import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Campagne 2027 pour la diversité des clients",
  description:
    "Ce qu’est PQAI, quand les forks Wasp et Stinger sont prévus sur Ethereum Classic, et comment installer, mettre à jour et suivre chacun des cinq clients.",
  dek: "Ethereum Classic connaîtra bientôt deux mises à niveau du protocole, Wasp et Stinger, qui le mettront à l’abri des menaces de l’informatique quantique et de l’IA.",
  goal: "Aujourd’hui, la majeure partie du réseau fait tourner Core-Geth. Le réseau sera donc plus sûr si la plupart des opérateurs passent à un autre client. Cette page suit la transition vers une répartition égale entre cinq clients, avec les instructions pour faire tourner chacun d’eux.",
  newTab: "(s’ouvre dans un nouvel onglet)",
  timeline: {
    label: "Le chemin vers les deux forks",
    today: { name: "Actuel", when: "Règles Spiral" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "En service, ouvert à tous",
        testnet: "Début février 2027",
        mainnet: "T1 2027",
      },
      stinger: { fork: "T2 2027" },
    },
  },
  choose: "Choisir un client",
  what: {
    heading: "Qu’est-ce que PQAI ?",
    lead: "PQAI est l’abréviation de « post-quantum and AI » (post-quantique et IA). C’est le plan visant à faire passer les comptes d’Ethereum Classic à des signatures qu’un ordinateur quantique ne peut pas falsifier.",
    items: {
      risk: {
        title: "Le risque",
        text: "Chaque compte signe avec ECDSA. Un ordinateur quantique assez puissant pourrait le casser, et l’IA sert à chercher des attaques plus rapides.",
      },
      operators: {
        title: "Opérateurs de nœuds",
        text: "Si vous faites tourner un nœud, mettez-le à jour avant chaque fork. Si vous détenez seulement des ETC, il n’y a encore rien à faire.",
      },
      wasp: {
        title: "Wasp arrive en premier",
        text: "[Wasp](/wasp/) permet à une adresse existante d’exécuter du code de contrat, ce qui prépare le terrain pour Stinger, et fixe les frais de base à zéro. Tous les opérateurs de nœuds devront passer à une nouvelle version avant le fork. Un nœud qui ne le fait pas cessera de suivre le réseau.",
      },
      stinger: {
        title: "Stinger ajoute la nouvelle signature",
        text: "[Stinger](/stinger/) permet à chaque compte de passer à une signature conçue pour résister aux ordinateurs quantiques, tout en conservant son adresse.",
      },
    },
    learn: "En savoir plus",
    more: {
      ecips: "ECIP",
      discussion: "Discussion des ECIP",
      calls: "Appels communautaires",
      info: "Infos PQAI",
    },
  },
  figure: {
    label: "La part de chaque client, du début de 2027 à l’objectif",
    nav: "Choisissez un client pour voir ses instructions",
    today: "Aujourd’hui",
    acceptable: "Objectif",
    acceptableWhy:
      "Moins de la moitié, pour qu’un bug dans un client ne puisse pas entraîner avec lui la majeure partie du réseau.",
    ideal: "Idéal",
    idealShare: "Chaque client à 20 %",
    idealWhy: "Cinq parts égales. Si un client tombe en panne, 80 % des nœuds continuent.",
    nodes: "{count} nœuds",
    share: "{name} à {share}",
  },
  draw: {
    heading: "Trouvez votre client",
    plain:
      "Pour un usage personnel, l’un des quatre clients autres que Core-Geth. Pour un pool ou une plateforme d’échange avec de nombreux utilisateurs, trois des cinq, au choix.",
    roles: {
      solo: {
        name: "Pour mon usage personnel",
        about: "Un client minoritaire tiré au hasard est recommandé.",
        why: "Chaque nœud qui quitte Core-Geth rapproche le réseau d’une répartition égale.",
      },
      pool: {
        name: "Je gère un pool ou une plateforme d’échange avec de nombreux utilisateurs",
        about: "Trois clients tirés au hasard sont recommandés.",
        why: "Si l’un est désynchronisé, vous pouvez vite basculer vers les deux qui concordent.",
      },
    },
  },
  why: {
    heading: "Soyez prêt avant le fork",
    items: {
      update: {
        title: "Tout le monde doit mettre à jour",
        text: "Le dernier hard fork a été [Spiral](/spiral/), en février 2024. Les anciennes versions ne se synchroniseront plus à l’activation de Wasp.",
      },
      practise: {
        title: "Entraînez-vous dès maintenant",
        text: "Aujourd’hui, les 5 clients prennent en charge Spiral. Vous pouvez donc changer de client, synchroniser et mettre à jour bien avant le prochain fork.",
      },
      follow: {
        title: "Suivez les versions",
        text: "Wasp arrive dans une nouvelle version qui n’est pas encore sortie. [Abonnez-vous](/feeds/pqai.xml) pour en être informé, et mettez à niveau dès qu’elle est prête.",
      },
    },
  },
  pick: {
    heading: "Choisir un client",
    methods: { source: "Source", binary: "Binaire", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Pas encore de code source",
      binary: "Pas encore de binaire",
      nix: "Pas encore de paquet Nix fonctionnel",
      docker: "Pas encore d’image Docker",
    },
    docs: "Instructions d’installation de {name}",
    guide: "Le guide pas à pas de Kevin Lord",
    options: { mordor: "Testnet Mordor", mine: "Minage", ports: "En parallèle" },
    install: "Installer",
    installStart: "Installer et démarrer",
    start: "Démarrer",
    update: {
      binary:
        "Pour mettre à jour, arrêtez le nœud, refaites l’installation et redémarrez-le. Les données de la chaîne sont conservées.",
      source: "Pour mettre à jour, arrêtez le nœud, exécutez ceci et redémarrez-le",
      nix: "Pour mettre à jour, indiquez la nouvelle version et le hash, tous deux remplis ici, puis exécutez",
      docker:
        "Pour mettre à jour, exécutez ceci et refaites l’installation. Les données de la chaîne sont conservées.",
    },
    mining:
      "Indiquez l’adresse à payer. Les mineurs récupèrent le travail sur le port RPC, que seule cette machine peut atteindre.",
    release: "Version",
    maintainedBy: "Maintenu par",
    noRelease: "Aucune",
    follow: "Suivre les mises à jour",
    feed: "Versions de {name}, par RSS",
    email: "E-mail de GitHub",
    emailHow: "Sur le dépôt, choisissez Watch, Custom, Releases.",
    all: "Les cinq clients et les dates des forks, par RSS",
    more: "Plus",
    page: "À propos",
    docsSite: "Docs",
    repo: "GitHub",
    copy: "Copier",
    copied: "Copié",
    manual:
      "Il n’y a pas de commande pour {tag} ici. Récupérez cette version sur sa page de publication.",
    clients: {
      "core-geth": {
        about:
          "Une version de go-ethereum pour Ethereum Classic et d’autres chaînes à preuve de travail, écrite en Go.",
        wasp: "Sur une branche",
        notes: {
          source: "Nécessite Git, Go et un compilateur C.",
        },
      },
      fukuii: {
        about: "Un client indépendant écrit en Scala, qui prolonge Mantis d’Input Output.",
        wasp: "Dans la version, désactivé",
        feedNote: "Il inclut aussi les builds nocturnes.",
        notes: {
          binary:
            "Nécessite Java 25 ou plus récent. Les données antérieures à la 1.0 ne s’ouvrent pas, ces nœuds doivent donc se synchroniser à nouveau.",
          source: "Nécessite Git, Java 25 et sbt.",
          docker: "Le RPC ne répond qu’à l’intérieur du conteneur.",
        },
        mining:
          "Indiquez l’adresse à payer. Les mineurs utilisent le RPC sur le port 8546, ou Stratum sur le 8008, où chaque mineur se connecte avec sa propre adresse.",
      },
      "geth-classic": {
        about:
          "Abréviation de Go Ethereum Classic. La version actuelle de go-ethereum, écrite en Go, avec les règles d’Ethereum Classic.",
        wasp: "Sur une branche",
        notes: {
          source:
            "Nécessite Git, Go 1.25 ou plus récent et un compilateur C. Sur une machine qui faisait tourner Core-Geth, il reprend les données de ce dernier. Arrêtez donc d’abord Core-Geth et gardez une copie de ces données.",
          binary:
            "Sur une machine qui faisait tourner Core-Geth, il reprend les données de ce dernier. Arrêtez donc d’abord Core-Geth et gardez une copie de ces données.",
          nix: "Sur une machine qui faisait tourner Core-Geth, il reprend les données de ce dernier. Arrêtez donc d’abord Core-Geth et gardez une copie de ces données.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "Le client Nethermind, écrit en C#, avec un plugin qui ajoute les règles d’Ethereum Classic.",
        wasp: "Sur une branche",
        notes: {
          source:
            "Ceci compile uniquement le plugin, pour un Nethermind installé à partir du binaire. Nécessite Git et le SDK .NET.",
        },
      },
      retc: {
        about:
          "Le client Reth, écrit en Rust, auquel ont été ajoutées la preuve de travail et les règles d’Ethereum Classic.",
        wasp: "Sur une branche",
        notes: {
          binary:
            "Le projet le qualifie d’expérimental. Nécessite un processeur x86-64 avec AVX2, glibc 2.34 ou plus récent et, pour vérifier le téléchargement, GitHub CLI. La première synchronisation rejoue toute la chaîne ou part d’un instantané avec `retc download`.",
          source:
            "Le projet le qualifie d’expérimental. Nécessite Git et Rust 1.100 ou plus récent. La première synchronisation rejoue toute la chaîne ou part d’un instantané avec `retc download`.",
        },
      },
    },
  },
};
