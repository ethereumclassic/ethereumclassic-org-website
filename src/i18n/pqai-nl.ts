import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Campagne voor clientdiversiteit 2027",
  description:
    "Wat PQAI is, wanneer de forks Wasp en Stinger op Ethereum Classic gepland staan, en hoe je elk van de vijf clients installeert, bijwerkt en volgt.",
  dek: "Ethereum Classic krijgt binnenkort twee protocolupgrades, Wasp en Stinger, die het post-kwantum- en AI-veilig maken.",
  goal: "Op dit moment draait het grootste deel van het netwerk Core-Geth, dus het netwerk wordt veiliger als de meeste operators overstappen op een andere client. Deze pagina volgt de weg naar een gelijke verdeling over vijf clients, met instructies om elk ervan te draaien.",
  newTab: "(opent in een nieuw tabblad)",
  timeline: {
    label: "De weg naar beide forks",
    today: { name: "Nu", when: "Spiral-regels" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Draait, open voor iedereen",
        testnet: "Begin februari 2027",
        mainnet: "Q1 2027",
      },
      stinger: { fork: "Q2 2027" },
    },
  },
  choose: "Kies een client",
  what: {
    heading: "Wat is PQAI?",
    lead: "PQAI staat voor post-kwantum en AI. Het is het plan om accounts op Ethereum Classic over te zetten op handtekeningen die een kwantumcomputer niet kan vervalsen.",
    items: {
      risk: {
        title: "Het risico",
        text: "Elk account ondertekent met ECDSA. Een kwantumcomputer die groot genoeg is, kan het breken, en AI wordt ingezet om snellere aanvallen te zoeken.",
      },
      operators: {
        title: "Node-operators",
        text: "Draai je een node, werk die dan vóór elke fork bij. Heb je alleen ETC in bezit, dan hoef je nog niets te doen.",
      },
      wasp: {
        title: "Wasp komt eerst",
        text: "[Wasp](/wasp/) laat een bestaand adres contractcode uitvoeren, wat de weg vrijmaakt voor Stinger, en zet de base fee vast op nul. Alle node-operators moeten vóór de fork upgraden naar een nieuwe release. Een node die dat niet doet, volgt het netwerk niet langer.",
      },
      stinger: {
        title: "Stinger voegt de nieuwe handtekening toe",
        text: "Met [Stinger](/stinger/) kan elk account overstappen op een handtekening die tegen kwantumcomputers bestand is, en toch zijn adres behouden.",
      },
    },
    learn: "Meer weten",
    more: {
      ecips: "ECIP's",
      discussion: "ECIP-discussie",
      calls: "Community calls",
      info: "PQAI-info",
    },
  },
  figure: {
    label: "Het aandeel van elke client, van begin 2027 tot het doel",
    nav: "Kies een client voor de instructies",
    today: "Nu",
    acceptable: "Doel",
    acceptableWhy:
      "Minder dan de helft, zodat een bug in één client niet het grootste deel van het netwerk kan meeslepen.",
    ideal: "Ideaal",
    idealShare: "Elke client op 20%",
    idealWhy: "Vijf gelijke delen. Valt een client uit, dan draait 80% van de nodes door.",
    nodes: "{count} nodes",
    share: "{name} op {share}",
  },
  draw: {
    heading: "Vind jouw client",
    plain:
      "Een van de vier die niet Core-Geth zijn als je een individuele gebruiker bent. Drie van de vijf als je een pool of een exchange met veel gebruikers draait.",
    roles: {
      solo: {
        name: "Ik ben een individuele gebruiker",
        about: "We raden één willekeurige minderheidsclient aan.",
        why: "Elke node die niet op Core-Geth draait, brengt het netwerk dichter bij een gelijke verdeling.",
      },
      pool: {
        name: "Ik draai een pool of exchange met veel gebruikers",
        about: "We raden drie willekeurige clients aan.",
        why: "Loopt er een niet synchroon, dan kun je snel overschakelen op de twee die het eens zijn.",
      },
    },
  },
  why: {
    heading: "Wees klaar vóór de fork",
    items: {
      update: {
        title: "Iedereen moet bijwerken",
        text: "De laatste hard fork was [Spiral](/spiral/), in februari 2024. Oude versies synchroniseren niet meer wanneer Wasp actief wordt.",
      },
      practise: {
        title: "Oefen nu",
        text: "Op dit moment ondersteunen de 5 clients Spiral, dus je kunt ruim vóór de volgende fork overschakelen, synchroniseren en bijwerken.",
      },
      follow: {
        title: "Volg de releases",
        text: "Wasp komt in een nieuwe versie die nog niet uit is. [Abonneer je](/feeds/pqai.xml) om ervan te horen, en upgrade zodra die klaar is.",
      },
    },
  },
  pick: {
    heading: "Kies een client",
    methods: { source: "Broncode", binary: "Binary", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Nog geen broncode",
      binary: "Nog geen binary",
      nix: "Nog geen werkend Nix-pakket",
      docker: "Nog geen Docker-image",
    },
    docs: "Installatie-instructies van {name}",
    guide: "Stapsgewijze handleiding van Kevin Lord",
    options: { mordor: "Mordor-testnet", mine: "Mining", ports: "Naast een andere client" },
    install: "Installeren",
    installStart: "Installeren en starten",
    start: "Starten",
    update: {
      binary:
        "Om bij te werken stop je de node, installeer je opnieuw en start je hem. De ketengegevens blijven staan.",
      source: "Om bij te werken stop je de node, voer je dit uit en start je hem",
      nix: "Om bij te werken vul je de nieuwe versie en hash in, die hier allebei al staan, en voer je dit uit",
      docker:
        "Om bij te werken voer je dit uit en installeer je opnieuw. De ketengegevens blijven staan.",
    },
    mining:
      "Vul het adres in waarop je betaald wilt worden. Miners halen werk op via de RPC-poort, die alleen deze machine kan bereiken.",
    release: "Release",
    maintainedBy: "Beheerd door",
    noRelease: "Nog geen",
    follow: "Updates volgen",
    feed: "Releases van {name}, via RSS",
    email: "E-mail van GitHub",
    emailHow: "Kies op de repository Watch, Custom, Releases.",
    all: "Alle vijf en de forkdata, via RSS",
    more: "Meer",
    page: "Over",
    docsSite: "Docs",
    repo: "GitHub",
    copy: "Kopiëren",
    copied: "Gekopieerd",
    manual: "Er is hier geen commando voor {tag}. Haal het van de releasepagina.",
    clients: {
      "core-geth": {
        about:
          "Een versie van go-ethereum voor Ethereum Classic en andere Proof-of-Work-ketens, geschreven in Go.",
        wasp: "Op een branch",
        notes: {
          source: "Vereist Git, Go en een C-compiler.",
        },
      },
      fukuii: {
        about:
          "Een onafhankelijke client geschreven in Scala, een voortzetting van Mantis van Input Output.",
        wasp: "In de release, uitgeschakeld",
        feedNote: "Die bevat ook nightly builds.",
        notes: {
          binary:
            "Vereist Java 25 of nieuwer. Gegevens van vóór 1.0 gaan niet open, dus die nodes synchroniseren opnieuw.",
          source: "Vereist Git, Java 25 en sbt.",
          docker: "RPC antwoordt alleen binnen de container.",
        },
        mining:
          "Vul het adres in waarop je betaald wilt worden. Miners gebruiken RPC op poort 8546, of Stratum op 8008, waar elke miner met een eigen adres inlogt.",
      },
      "geth-classic": {
        about:
          "Kort voor Go Ethereum Classic. Actuele go-ethereum, geschreven in Go, met de regels van Ethereum Classic.",
        wasp: "Op een branch",
        notes: {
          source:
            "Vereist Git, Go 1.25 of nieuwer en een C-compiler. Op een machine waarop Core-Geth draaide, neemt de client die gegevens over, dus stop eerst Core-Geth en bewaar een kopie.",
          binary:
            "Op een machine waarop Core-Geth draaide, neemt de client die gegevens over, dus stop eerst Core-Geth en bewaar een kopie.",
          nix: "Op een machine waarop Core-Geth draaide, neemt de client die gegevens over, dus stop eerst Core-Geth en bewaar een kopie.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "De Nethermind-client, geschreven in C#, met een plugin die de regels van Ethereum Classic toevoegt.",
        wasp: "Op een branch",
        notes: {
          source:
            "Dit bouwt alleen de plugin, voor een Nethermind die je vanuit de binary hebt geïnstalleerd. Vereist Git en de .NET SDK.",
        },
      },
      retc: {
        about:
          "De Reth-client, geschreven in Rust, met Proof of Work en de regels van Ethereum Classic toegevoegd.",
        wasp: "Op een branch",
        notes: {
          binary:
            "Het project noemt de client experimenteel. Vereist een x86-64-processor met AVX2, glibc 2.34 of nieuwer en, om de download te controleren, de GitHub CLI. De eerste synchronisatie speelt de hele keten opnieuw af of start vanaf een snapshot met `retc download`.",
          source:
            "Het project noemt de client experimenteel. Vereist Git en Rust 1.100 of nieuwer. De eerste synchronisatie speelt de hele keten opnieuw af of start vanaf een snapshot met `retc download`.",
        },
      },
    },
  },
};
