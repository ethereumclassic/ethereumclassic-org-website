import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Marchio e kit per la stampa",
  description:
    "I loghi, i colori e i font di Ethereum Classic, con i file da scaricare e le regole per usarli.",
  lede: "Loghi, colori e font di Ethereum Classic. Tutto quello che trovi qui si può scaricare e usare gratis.",
  logos: {
    heading: "I loghi",
    onLight: "Su sfondo chiaro",
    onDark: "Su sfondo scuro",
    neoLogo: {
      name: "Neo Logo",
      credit: "Dal simbolo pieno di b3n del 2016, ricreato da Istora nel 2026",
      text: "Il Neo Logo risale a b3n, che lo ha disegnato nel 2016 per il primo ethereumclassic.org, dove è rimasto nell'intestazione per dieci anni. Istora lo ha ridisegnato nel 2026 con proporzioni più pulite. È piatto e può avere qualsiasi colore, quindi funziona su sfondi chiari e scuri e in piccole dimensioni. Questo sito lo usa nell'intestazione, nel piè di pagina e nelle icone.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "Dalla gemma sfaccettata del 2016, ricreata da lal nel 2026",
      text: "Il Lal Logo è la gemma verde sfaccettata che si vede sugli exchange e sui siti di quotazioni. lal l'ha ricostruita nel 2026 come vettoriale pulito, partendo dalle immagini del logo che Ethereum Classic già pubblica. Esiste in una sola versione, a colori, per quando serve la classica gemma verde, per esempio su adesivi, monete e merchandising. L'aggiunta al Media Kit è proposta nella {pr}.",
      pr: "pull request 19",
      licence:
        "Vettoriale ricostruito dal logo di Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), modificato e ricostruito dal team dello studio di lal (brolal).",
    },
  },
  downloads: {
    label: "Download",
    svgGreen: "SVG, verde del Media Kit",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, nero",
    svgWhite: "SVG, bianco",
    pngBlack: "PNG, nero, 2048 px",
    pngWhite: "PNG, bianco, 2048 px",
    svgFull: "SVG, a colori",
    pngFull: "PNG, a colori, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Storia",
    intro:
      "Il primo logo di Ethereum Classic era una gemma verde dentro una rete di punti e linee. Il 2016-07-19, il giorno prima del fork, era già su ethereumclassic.org ([commit 968f048](firstLogo)). Qualche settimana dopo la gemma è stata disegnata da sola, una volta con le sfaccettature e una volta come forma piatta. Il Lal Logo viene dal primo di quei disegni e il Neo Logo dal secondo. I vecchi file sono ancora tutti nel [Media Kit di Ethereum Classic](mediaKit).",
    firstLogo: {
      alt: "Il primo logo di Ethereum Classic",
      caption: "Il primo logo, luglio 2016",
    },
    neoLogo: {
      heading: "Da dove viene il Neo Logo",
      origin:
        "Il Neo Logo nasce con b3n nel 2016. dax-classix ha messo il simbolo piatto di b3n nell'intestazione del nuovo ethereumclassic.org il 2016-08-12 ([commit 7de9714](flatHeader)) e due giorni dopo i riconoscimenti del sito attribuivano a b3n “Logo Design & Graphics” ([commit b903161](flatCredit)). Il 2016-08-23 arvicco ha aggiunto al Media Kit la tavola grafica di b3n ([etc.svg](designSheet)). Mostra il simbolo da solo, in un cerchio e con il logotipo, e b3n l'ha firmata con questa nota.",
      picture: {
        alt: "La tavola grafica di b3n, con il logo piatto da solo, in un cerchio e con il logotipo, firmata b3n",
        caption: "La tavola grafica di b3n, agosto 2016",
      },
      kept: "Il sito ha tenuto quel simbolo nell'intestazione anche nei rifacimenti del 2019 e del 2021 ([icons.js](flatIcons)).",
      redrawn:
        "Istora ha ridisegnato il simbolo nell'ottobre 2026, e così è nato il Neo Logo. Il nuovo disegno è simmetrico tra destra e sinistra e un po' più largo, con una larghezza pari a 0,618 volte l'altezza, la sezione aurea. È il logo di questo sito dal 2027-01-01.",
    },
    lalLogo: {
      heading: "Da dove viene il Lal Logo",
      origin:
        "Nel luglio 2016 la gemma sfaccettata stava al centro del primo logo. Il 2016-08-23 arvicco l'ha aggiunta al Media Kit da sola, senza la rete intorno ([commit 19e45d1](gemAlone)). Il Media Kit non dice chi l'ha disegnata.",
      picture: {
        alt: "La gemma sfaccettata del 2016 in quattro verdi, con sotto il logotipo Ethereum Classic",
        caption: "La gemma originale, agosto 2016",
      },
      rebuilt:
        "lal ha ricostruito la gemma in vettoriale nel 2026, partendo da immagini che Ethereum Classic già pubblica ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Il primo logo, la gemma nella sua rete di punti e linee",
    logoEtc: "La gemma sfaccettata originale, in verde, nero e bianco",
    logoWebsite: "Il logo piatto del vecchio sito",
    logoMatte: "La tavola grafica di b3n del 2016 per il logo piatto",
    guide: "La guida all'uso del logo del 2025 (PDF)",
  },
  variants: {
    heading: "Varianti del Neo Logo",
    text: "Il Neo Logo si può disegnare in tre modi. Pieno è un'unica campitura piatta, Toni ha il pezzo in alto più chiaro e lo chevron più scuro, e Contorno è una sola linea. Scegli un colore e le anteprime e i download si adeguano.",
    colour: "Colore",
    custom: "Colore personalizzato",
    showing: "Il Neo Logo è mostrato nel colore {name}, {hex}.",
    noScript:
      "I file sono nel verde del Media Kit. Attiva JavaScript per scegliere un altro colore.",
    modes: {
      solid: "Pieno",
      tones: "Toni",
      outline: "Contorno",
    },
    swatches: {
      mediaKit: "Verde del Media Kit",
      accentDark: "Verde d'accento, tema scuro",
      accentLight: "Verde d'accento, tema chiaro",
      ink: "Inchiostro",
      paper: "Carta",
      white: "Bianco",
      gold: "Oro",
      purple: "Viola",
      custom: "Personalizzato",
    },
  },
  usage: {
    heading: "Usare i loghi",
    text: "Usa il Neo Logo per quasi tutto. Può avere qualsiasi colore, quindi va bene per siti web, app, documenti e tutto ciò che ha un tema chiaro e uno scuro. Usa il Lal Logo quando vuoi la classica gemma verde così com'è, per esempio su un adesivo, una moneta o del merchandising.",
    rules: [
      "Tieni il Neo Logo piatto e in un solo colore alla volta. Di solito è verde, nero o bianco. Non aggiungere sfaccettature.",
      "Usa il Lal Logo solo con il suo file a colori. Non cambiarne i colori, non ridurlo a un colore piatto e non trasformarlo in un contorno.",
      "Non mettere sfumature dentro nessuno dei due loghi. Un alone leggero intorno va bene.",
      "Lascia spazio libero intorno al logo, almeno metà della sua larghezza su ogni lato.",
      "Non scendere sotto i 24 px di altezza sullo schermo o gli 8 mm in stampa, altrimenti i pezzi cominciano a fondersi.",
      "Usa i file così come sono. Non ridisegnare, deformare, ruotare o inclinare il logo e non aggiungere tracce o ombre esterne.",
      "Non mettere il logo su un'immagine affollata o dentro un'altra forma.",
      "Non usare il logo per far credere che un prodotto o un'azienda parli a nome di Ethereum Classic.",
    ],
    terms:
      "Entrambi i loghi si possono usare gratis citandone gli autori. La licenza e il testo da riportare sono nella pagina {legal}.",
    legal: "Note legali",
  },
  colours: {
    heading: "Colori",
    text: "Questi sono i colori del sito, in OKLCH e con i valori esadecimali accanto. Il tema scuro è quello principale e il tema chiaro è per le letture lunghe. Ogni superficie usa un solo colore d'accento. Il viola e l'oro rappresentano Ethereum e Bitcoin, le due chain da cui discende Ethereum Classic, e si usano solo per linee e contorni.",
    token: "Token",
    dark: "Scuro",
    light: "Chiaro",
    copy: "Copia",
    copied: "Copiato",
    copyLabel: "Copia {value}",
    names: {
      ink: ["Inchiostro", "Lo sfondo"],
      deep: ["Profondo", "Le superfici in rilievo"],
      accent: ["Accento", "I link, le evidenziazioni e il simbolo"],
      head: ["Titolo", "I titoli e il simbolo su inchiostro"],
      mediaKit: [
        "Verde del Media Kit",
        "Il verde della gemma del 2016, predefinito per le varianti",
      ],
      purple: ["Viola", "Il lato Ethereum, solo per i tratti"],
      gold: ["Oro", "Il lato Bitcoin, solo per i tratti"],
      fault: ["Errore", "Solo per gli errori"],
    },
  },
  type: {
    heading: "Tipografia",
    text: "Il sito usa quattro famiglie di font, tutte open source e ospitate sul sito stesso. La loro licenza è nella pagina {legal}.",
    legal: "Note legali",
    roles: {
      display: "{family}, Display, i titoli.",
      text: "{family}, Testo, tutto quello che leggi.",
      wordmark: "{family}, Logotipo, Poppins Light.",
      figures: "{family}, Cifre, numeri ed etichette.",
    },
  },
  mediaKit: {
    heading: "Il Media Kit completo",
    text: "Il repository {repo} su GitHub contiene i file originali, oltre ai logotipi, al pulsante Powered by ETC, alla grafica per le conferenze e alle guide al marchio precedenti. I loghi di questa pagina vengono da queste parti del repository:",
    repo: "ethereumclassic/Media_Kit",
  },
};
