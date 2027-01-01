import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Akcija za raznolikost klijenata 2027.",
  description:
    "Što je PQAI, kada se na Ethereum Classicu očekuju forkovi Wasp i Stinger te kako instalirati, ažurirati i pratiti svaki od pet klijenata.",
  dek: "Ethereum Classic uskoro će proći kroz dvije nadogradnje protokola, Wasp i Stinger, kako bi bio siguran u postkvantno doba i doba umjetne inteligencije.",
  goal: "Trenutačno većina mreže pokreće Core-Geth, pa će mreža biti sigurnija ako većina operatora prijeđe na alternativni klijent. Ova stranica prati prijelaz na ravnomjernu podjelu među pet klijenata, uz upute za pokretanje svakog od njih.",
  newTab: "(otvara se u novoj kartici)",
  timeline: {
    label: "Put do oba forka",
    today: { name: "Danas", when: "Pravila Spirala" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Radi, otvoren svima",
        testnet: "Početak veljače 2027.",
        mainnet: "1. tromjesečje 2027.",
      },
      stinger: { fork: "2. tromjesečje 2027." },
    },
  },
  choose: "Odaberite klijent",
  what: {
    heading: "Što je PQAI?",
    lead: "PQAI je kratica za post-quantum and AI (postkvantno doba i umjetna inteligencija). To je plan prelaska računa na Ethereum Classicu na potpise koje kvantno računalo ne može krivotvoriti.",
    items: {
      risk: {
        title: "Rizik",
        text: "Svaki račun potpisuje pomoću ECDSA. Dovoljno veliko kvantno računalo moglo bi ga probiti, a umjetna inteligencija koristi se u potrazi za bržim napadima.",
      },
      operators: {
        title: "Operatori čvorova",
        text: "Ako pokrećete čvor, ažurirajte ga prije svakog forka. Ako samo držite ETC, zasad ne trebate ništa poduzimati.",
      },
      wasp: {
        title: "Prvo dolazi Wasp",
        text: "[Wasp](/wasp/) omogućuje postojećoj adresi izvršavanje koda ugovora, čime se priprema teren za Stinger, i fiksira osnovnu naknadu na nulu. Svi operatori čvorova morat će prije forka nadograditi na novo izdanje. Čvor koji to ne učini prestat će pratiti mrežu.",
      },
      stinger: {
        title: "Stinger dodaje novi potpis",
        text: "[Stinger](/stinger/) omogućuje svakom računu prelazak na potpis otporan na kvantna računala, pri čemu račun zadržava svoju adresu.",
      },
    },
    learn: "Saznajte više",
    more: {
      ecips: "ECIP-ovi",
      discussion: "Rasprava o ECIP-u",
      calls: "Pozivi zajednice",
      info: "O PQAI-ju",
    },
  },
  figure: {
    label: "Udio svakog klijenta, od početka 2027. do cilja",
    nav: "Odaberite klijent za upute",
    today: "Danas",
    acceptable: "Cilj",
    acceptableWhy:
      "Manje od polovice, pa greška u jednom klijentu ne može povući većinu mreže za sobom.",
    ideal: "Idealno",
    idealShare: "Svaki klijent na 20%",
    idealWhy: "Pet jednakih dijelova. Ako bilo koji klijent zakaže, 80% čvorova nastavlja raditi.",
    nodes: "Čvorovi: {count}",
    share: "{name}, udio {share}",
  },
  draw: {
    heading: "Pronađite svoj klijent",
    plain:
      "Jedan od četiri klijenta koji nisu Core-Geth ako ste samostalni korisnik. Bilo koja tri od pet ako vodite pool ili mjenjačnicu s mnogo korisnika.",
    roles: {
      solo: {
        name: "Koristim samostalno",
        about: "Preporučuje se jedan nasumično odabran manjinski klijent.",
        why: "Svaki čvor koji napusti Core-Geth približava mrežu ravnomjernoj podjeli.",
      },
      pool: {
        name: "Vodim pool ili mjenjačnicu s mnogo korisnika",
        about: "Preporučuju se tri nasumično odabrana klijenta.",
        why: "Ako jedan izgubi sinkronizaciju, možete brzo prijeći na dva koja se slažu.",
      },
    },
  },
  why: {
    heading: "Spremni prije forka",
    items: {
      update: {
        title: "Svi moraju ažurirati",
        text: "Posljednji hard fork bio je [Spiral](/spiral/), u veljači 2024. Stare verzije neće se sinkronizirati kada se Wasp aktivira.",
      },
      practise: {
        title: "Vježbajte već sada",
        text: "Danas tih 5 klijenata podržava Spiral, pa se možete prebaciti, sinkronizirati i ažurirati puno prije sljedećeg forka.",
      },
      follow: {
        title: "Pratite izdanja",
        text: "Wasp dolazi u novoj verziji koja još nije objavljena. [Pretplatite se](/feeds/pqai.xml) kako biste saznali za nju, a kada bude spremna, nadogradite.",
      },
    },
  },
  pick: {
    heading: "Odaberite klijent",
    methods: { source: "Izvor", binary: "Binarno", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Izvorni kôd još nije dostupan",
      binary: "Binarna datoteka još nije dostupna",
      nix: "Još nema ispravnog Nix paketa",
      docker: "Još nema Docker slike",
    },
    docs: "Upute za instalaciju klijenta {name}",
    guide: "Vodič Kevina Lorda korak po korak",
    options: { mordor: "Testnet Mordor", mine: "Rudarenje", ports: "Uz drugi klijent" },
    install: "Instaliraj",
    installStart: "Instaliraj i pokreni",
    start: "Pokreni",
    update: {
      binary:
        "Za ažuriranje zaustavite čvor, ponovno instalirajte i pokrenite ga. Podaci lanca ostaju.",
      source: "Za ažuriranje zaustavite čvor, izvršite ovo pa ga ponovno pokrenite",
      nix: "Za ažuriranje unesite novu verziju i hash, oboje je ovdje već ispunjeno, i pokrenite",
      docker: "Za ažuriranje pokrenite ovo i ponovno instalirajte. Podaci lanca ostaju.",
    },
    mining:
      "Unesite adresu na koju želite primati isplate. Rudari dohvaćaju posao s RPC porta, kojem može pristupiti samo ovo računalo.",
    release: "Izdanje",
    maintainedBy: "Održava",
    noRelease: "Još nema",
    follow: "Pratite novosti",
    feed: "Izdanja klijenta {name} putem RSS-a",
    email: "E-pošta s GitHuba",
    emailHow: "U repozitoriju odaberite Watch, Custom, Releases.",
    all: "Svih pet i datumi forkova putem RSS-a",
    more: "Više",
    page: "Opis",
    docsSite: "Upute",
    repo: "GitHub",
    copy: "Kopiraj",
    copied: "Kopirano",
    manual: "Ovdje nema naredbe za {tag}. Preuzmite ga sa stranice izdanja.",
    clients: {
      "core-geth": {
        about:
          "Verzija go-ethereuma za Ethereum Classic i druge lance s dokazom rada, napisana u jeziku Go.",
        wasp: "Na grani",
        notes: {
          source: "Potrebni su Git, Go i prevoditelj za C.",
        },
      },
      fukuii: {
        about:
          "Neovisni klijent napisan u jeziku Scala, nastavak klijenta Mantis tvrtke Input Output.",
        wasp: "U izdanju, isključeno",
        feedNote: "Sadrži i noćne buildove.",
        notes: {
          binary:
            "Potrebna je Java 25 ili novija. Podaci iz verzija prije 1.0 ne mogu se otvoriti, pa se takvi čvorovi ponovno sinkroniziraju.",
          source: "Potrebni su Git, Java 25 i sbt.",
          docker: "RPC odgovara samo unutar kontejnera.",
        },
        mining:
          "Unesite adresu na koju želite primati isplate. Rudari koriste RPC na portu 8546 ili Stratum na 8008, gdje se svaki rudar prijavljuje vlastitom adresom.",
      },
      "geth-classic": {
        about:
          "Skraćeno od Go Ethereum Classic. Aktualni go-ethereum, napisan u jeziku Go, s pravilima Ethereum Classica.",
        wasp: "Na grani",
        notes: {
          source:
            "Potrebni su Git, Go 1.25 ili noviji i prevoditelj za C. Na računalu na kojem je radio Core-Geth, Getc preuzima njegove podatke, stoga najprije zaustavite Core-Geth i sačuvajte kopiju.",
          binary:
            "Na računalu na kojem je radio Core-Geth, Getc preuzima njegove podatke, stoga najprije zaustavite Core-Geth i sačuvajte kopiju.",
          nix: "Na računalu na kojem je radio Core-Geth, Getc preuzima njegove podatke, stoga najprije zaustavite Core-Geth i sačuvajte kopiju.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "Klijent Nethermind, napisan u jeziku C#, s dodatkom koji donosi pravila Ethereum Classica.",
        wasp: "Na grani",
        notes: {
          source:
            "Ovime se gradi samo dodatak, za Nethermind instaliran iz binarne datoteke. Potrebni su Git i .NET SDK.",
        },
      },
      retc: {
        about:
          "Klijent Reth, napisan u jeziku Rust, s dodanim dokazom rada i pravilima Ethereum Classica.",
        wasp: "Na grani",
        notes: {
          binary:
            "Projekt ga naziva eksperimentalnim. Potrebni su procesor x86-64 s podrškom za AVX2, glibc 2.34 ili noviji i, za provjeru preuzimanja, GitHub CLI. Prva sinkronizacija ponovno izvršava cijeli lanac ili kreće od snimke pomoću `retc download`.",
          source:
            "Projekt ga naziva eksperimentalnim. Potrebni su Git i Rust 1.100 ili noviji. Prva sinkronizacija ponovno izvršava cijeli lanac ili kreće od snimke pomoću `retc download`.",
        },
      },
    },
  },
};
