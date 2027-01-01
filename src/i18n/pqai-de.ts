import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Initiative für Client-Vielfalt 2027",
  description:
    "Was PQAI ist, wann die Forks Wasp und Stinger auf Ethereum Classic anstehen und wie Sie jeden der fünf Clients installieren, aktualisieren und verfolgen.",
  dek: "Ethereum Classic durchläuft bald zwei Protokoll-Upgrades, Wasp und Stinger, um Post-Quanten- und KI-sicher zu werden.",
  goal: "Derzeit läuft auf dem größten Teil des Netzwerks Core-Geth. Das Netzwerk wird also sicherer, wenn die meisten Betreiber zu einem alternativen Client wechseln. Diese Seite verfolgt den Weg zu einer gleichmäßigen Verteilung auf fünf Clients, mit Anleitungen zum Betrieb jedes einzelnen.",
  newTab: "(öffnet in neuem Tab)",
  timeline: {
    label: "Der Weg zu beiden Forks",
    today: { name: "Heute", when: "Spiral-Regeln" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Läuft, offen für alle",
        testnet: "Anfang Februar 2027",
        mainnet: "Q1 2027",
      },
      stinger: { fork: "Q2 2027" },
    },
  },
  choose: "Client wählen",
  what: {
    heading: "Was ist PQAI?",
    lead: "PQAI steht für Post-Quanten und KI. Es ist der Plan, die Konten von Ethereum Classic auf Signaturen umzustellen, die ein Quantencomputer nicht fälschen kann.",
    items: {
      risk: {
        title: "Das Risiko",
        text: "Jedes Konto signiert mit ECDSA. Ein ausreichend großer Quantencomputer könnte das Verfahren brechen, und mit KI wird nach schnelleren Angriffen gesucht.",
      },
      operators: {
        title: "Node-Betreiber",
        text: "Wenn Sie einen Node betreiben, aktualisieren Sie ihn vor jeder Fork. Wenn Sie nur ETC halten, gibt es noch nichts zu tun.",
      },
      wasp: {
        title: "Zuerst kommt Wasp",
        text: "[Wasp](/wasp/) lässt eine bestehende Adresse Contract-Code ausführen, was den Boden für Stinger bereitet, und legt die Base Fee auf null fest. Alle Node-Betreiber müssen vor der Fork auf ein neues Release aktualisieren. Ein Node, der das nicht tut, folgt dem Netzwerk nicht mehr.",
      },
      stinger: {
        title: "Stinger bringt die neue Signatur",
        text: "Mit [Stinger](/stinger/) kann jedes Konto zu einer Signatur wechseln, die Quantencomputern standhalten soll, und seine Adresse behalten.",
      },
    },
    learn: "Mehr erfahren",
    more: {
      ecips: "ECIPs",
      discussion: "ECIP-Diskussion",
      calls: "Community Calls",
      info: "PQAI-Infos",
    },
  },
  figure: {
    label: "Der Anteil jedes Clients, von Anfang 2027 bis zum Ziel",
    nav: "Client wählen, um seine Anleitung zu sehen",
    today: "Heute",
    acceptable: "Ziel",
    acceptableWhy:
      "Unter der Hälfte, damit ein Fehler in einem Client nicht den größten Teil des Netzwerks mitreißen kann.",
    ideal: "Ideal",
    idealShare: "Jeder Client bei 20 %",
    idealWhy: "Fünf gleich große Teile. Fällt ein Client aus, laufen 80 % der Nodes weiter.",
    nodes: "{count} Nodes",
    share: "{name} mit {share}",
  },
  draw: {
    heading: "Finden Sie Ihren Client",
    plain:
      "Als Einzelnutzer einen der vier, die nicht Core-Geth sind. Wenn Sie einen Pool oder eine Börse mit vielen Nutzern betreiben, drei beliebige der fünf.",
    roles: {
      solo: {
        name: "Ich bin Einzelnutzer",
        about: "Empfohlen wird ein zufälliger Minderheits-Client.",
        why: "Jeder Node abseits von Core-Geth bringt das Netzwerk einer gleichmäßigen Verteilung näher.",
      },
      pool: {
        name: "Ich betreibe einen Pool oder eine Börse mit vielen Nutzern",
        about: "Empfohlen werden drei zufällige Clients.",
        why: "Ist einer nicht synchron, können Sie schnell zu den beiden wechseln, die übereinstimmen.",
      },
    },
  },
  why: {
    heading: "Vor der Fork bereit sein",
    items: {
      update: {
        title: "Alle müssen aktualisieren",
        text: "Die letzte Hard Fork war [Spiral](/spiral/) im Februar 2024. Alte Versionen synchronisieren nicht mehr, sobald Wasp aktiviert wird.",
      },
      practise: {
        title: "Jetzt üben",
        text: "Heute unterstützen die 5 Clients Spiral. Sie können also in aller Ruhe vor der nächsten Fork wechseln, synchronisieren und aktualisieren.",
      },
      follow: {
        title: "Releases verfolgen",
        text: "Wasp kommt mit einer neuen Version, die noch nicht erschienen ist. [Abonnieren](/feeds/pqai.xml) Sie den Feed, um davon zu erfahren, und aktualisieren Sie, sobald sie bereitsteht.",
      },
    },
  },
  pick: {
    heading: "Client wählen",
    methods: { source: "Quellcode", binary: "Binary", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Noch kein Quellcode",
      binary: "Noch kein Binary",
      nix: "Noch kein funktionierendes Nix-Paket",
      docker: "Noch kein Docker-Image",
    },
    docs: "Installationsanleitung für {name}",
    guide: "Schritt-für-Schritt-Leitfaden von Kevin Lord",
    options: { mordor: "Mordor-Testnet", mine: "Mining", ports: "Neben anderem Client" },
    install: "Installieren",
    installStart: "Installieren und starten",
    start: "Starten",
    update: {
      binary:
        "Zum Aktualisieren den Node stoppen, erneut installieren und starten. Die Chain-Daten bleiben erhalten.",
      source: "Zum Aktualisieren den Node stoppen, dies ausführen und ihn starten",
      nix: "Zum Aktualisieren die neue Version und den Hash eintragen, beide sind hier schon ausgefüllt, und ausführen",
      docker:
        "Zum Aktualisieren dies ausführen und erneut installieren. Die Chain-Daten bleiben erhalten.",
    },
    mining:
      "Tragen Sie die Adresse ein, an die ausgezahlt werden soll. Miner holen ihre Arbeit über den RPC-Port ab, den nur dieser Rechner erreichen kann.",
    release: "Release",
    maintainedBy: "Maintainer",
    noRelease: "Noch keines",
    follow: "Updates verfolgen",
    feed: "Releases von {name} per RSS",
    email: "E-Mail von GitHub",
    emailHow: "Wählen Sie im Repository Watch, Custom, Releases.",
    all: "Alle fünf und die Fork-Termine per RSS",
    more: "Mehr",
    page: "Info",
    docsSite: "Doku",
    repo: "GitHub",
    copy: "Kopieren",
    copied: "Kopiert",
    manual:
      "Für {tag} gibt es hier keinen Befehl. Sie finden das Release auf seiner Release-Seite.",
    clients: {
      "core-geth": {
        about:
          "Eine Version von go-ethereum für Ethereum Classic und andere Proof-of-Work-Chains, geschrieben in Go.",
        wasp: "Auf einem Branch",
        notes: {
          source: "Benötigt Git, Go und einen C-Compiler.",
        },
      },
      fukuii: {
        about: "Ein unabhängiger Client in Scala, der Mantis von Input Output weiterführt.",
        wasp: "Im Release, abgeschaltet",
        feedNote: "Er enthält auch Nightly-Builds.",
        notes: {
          binary:
            "Benötigt Java 25 oder neuer. Daten aus Versionen vor 1.0 lassen sich nicht öffnen, solche Nodes synchronisieren daher neu.",
          source: "Benötigt Git, Java 25 und sbt.",
          docker: "RPC antwortet nur innerhalb des Containers.",
        },
        mining:
          "Tragen Sie die Adresse ein, an die ausgezahlt werden soll. Miner nutzen RPC auf Port 8546 oder Stratum auf 8008, wo sich jeder Miner mit einer eigenen Adresse anmeldet.",
      },
      "geth-classic": {
        about:
          "Kurz für Go Ethereum Classic. Das aktuelle go-ethereum, geschrieben in Go, mit den Regeln von Ethereum Classic.",
        wasp: "Auf einem Branch",
        notes: {
          source:
            "Benötigt Git, Go 1.25 oder neuer und einen C-Compiler. Auf einem Rechner, auf dem Core-Geth lief, übernimmt er diese Daten. Stoppen Sie daher zuerst Core-Geth und legen Sie eine Kopie an.",
          binary:
            "Auf einem Rechner, auf dem Core-Geth lief, übernimmt er diese Daten. Stoppen Sie daher zuerst Core-Geth und legen Sie eine Kopie an.",
          nix: "Auf einem Rechner, auf dem Core-Geth lief, übernimmt er diese Daten. Stoppen Sie daher zuerst Core-Geth und legen Sie eine Kopie an.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "Der Client Nethermind, geschrieben in C#, mit einem Plugin, das die Regeln von Ethereum Classic ergänzt.",
        wasp: "Auf einem Branch",
        notes: {
          source:
            "Damit wird nur das Plugin gebaut, für ein Nethermind, das Sie aus dem Binary installiert haben. Benötigt Git und das .NET SDK.",
        },
      },
      retc: {
        about:
          "Der Client Reth, geschrieben in Rust, ergänzt um Proof of Work und die Regeln von Ethereum Classic.",
        wasp: "Auf einem Branch",
        notes: {
          binary:
            "Das Projekt bezeichnet ihn als experimentell. Benötigt einen x86-64-Prozessor mit AVX2, glibc 2.34 oder neuer und zum Prüfen des Downloads die GitHub CLI. Die erste Synchronisierung spielt die gesamte Chain erneut ab oder startet mit `retc download` von einem Snapshot.",
          source:
            "Das Projekt bezeichnet ihn als experimentell. Benötigt Git und Rust 1.100 oder neuer. Die erste Synchronisierung spielt die gesamte Chain erneut ab oder startet mit `retc download` von einem Snapshot.",
        },
      },
    },
  },
};
