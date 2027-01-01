import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Huisstijl en perskit",
  description:
    "De logo's, kleuren en lettertypen van Ethereum Classic, met bestanden om te downloaden en de regels voor het gebruik.",
  lede: "Logo's, kleuren en lettertypen voor Ethereum Classic. Alles hier mag je gratis downloaden en gebruiken.",
  logos: {
    heading: "De logo's",
    onLight: "Op licht",
    onDark: "Op donker",
    neoLogo: {
      name: "Neo Logo",
      credit:
        "Oorspronkelijk het effen beeldmerk van b3n uit 2016, in 2026 opnieuw getekend door Istora",
      text: "Het Neo Logo gaat terug op b3n en is in 2016 getekend voor de eerste ethereumclassic.org, waar het tien jaar in de header stond. Istora tekende het in 2026 opnieuw, met strakkere verhoudingen. Het is vlak en kan elke kleur krijgen, dus het werkt op een lichte en een donkere achtergrond en ook op klein formaat. Deze site gebruikt het in de header, de footer en de pictogrammen.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit:
        "Oorspronkelijk de gefacetteerde edelsteen uit 2016, in 2026 opnieuw gemaakt door lal",
      text: "Het Lal Logo is de gefacetteerde groene edelsteen die je op exchanges en koerssites ziet. lal bouwde hem in 2026 opnieuw op als strakke vector, op basis van de logoafbeeldingen die Ethereum Classic al publiceert. Er is één versie, in kleur, voor plekken waar de klassieke groene edelsteen gewenst is, zoals stickers, munten en merchandise. In {pr} is het logo voorgesteld voor de Media Kit.",
      pr: "pull request 19",
      licence:
        "Vector nagebouwd van het logo van Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), aangepast en opnieuw opgebouwd door het studioteam van lal (brolal).",
    },
  },
  downloads: {
    label: "Downloads",
    svgGreen: "SVG, Media Kit-groen",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, zwart",
    svgWhite: "SVG, wit",
    pngBlack: "PNG, zwart, 2048 px",
    pngWhite: "PNG, wit, 2048 px",
    svgFull: "SVG, in kleur",
    pngFull: "PNG, in kleur, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Geschiedenis",
    intro:
      "Het eerste logo van Ethereum Classic was een groene edelsteen in een web van stippen en lijnen. Uiterlijk op 2016-07-19, de dag voor de fork, stond het op ethereumclassic.org ([commit 968f048](firstLogo)). Een paar weken later werd de edelsteen los getekend, één keer met facetten en één keer als vlakke vorm. Het Lal Logo komt voort uit de eerste van die tekeningen en het Neo Logo uit de tweede. De oude bestanden staan allemaal nog in de [Ethereum Classic Media Kit](mediaKit).",
    firstLogo: {
      alt: "Het eerste logo van Ethereum Classic",
      caption: "Het eerste logo, juli 2016",
    },
    neoLogo: {
      heading: "Waar het Neo Logo vandaan komt",
      origin:
        "Het Neo Logo begon in 2016 bij b3n. Op 2016-08-12 zette dax-classix het vlakke beeldmerk van b3n in de header van de nieuwe ethereumclassic.org ([commit 7de9714](flatHeader)), en twee dagen later stond b3n in de colofon van de site vermeld voor “Logo Design & Graphics” ([commit b903161](flatCredit)). Op 2016-08-23 voegde arvicco het ontwerpblad van b3n toe aan de Media Kit ([etc.svg](designSheet)). Daarop staat het beeldmerk los, in een cirkel en met het woordmerk, ondertekend door b3n met deze toelichting.",
      picture: {
        alt: "Het ontwerpblad van b3n, het vlakke logo los, in een cirkel en met het woordmerk, ondertekend door b3n",
        caption: "Het ontwerpblad van b3n, augustus 2016",
      },
      kept: "Ook toen de site in 2019 en 2021 opnieuw werd gebouwd, bleef dat beeldmerk in de header staan ([icons.js](flatIcons)).",
      redrawn:
        "In oktober 2026 tekende Istora het beeldmerk opnieuw als het Neo Logo. De nieuwe tekening is links en rechts symmetrisch en een fractie breder. De breedte is 0,618 keer de hoogte, de gulden snede. Sinds 2027-01-01 is dit het logo van deze site.",
    },
    lalLogo: {
      heading: "Waar het Lal Logo vandaan komt",
      origin:
        "De gefacetteerde edelsteen stond in juli 2016 midden in het eerste logo. Op 2016-08-23 voegde arvicco hem los toe aan de Media Kit, zonder het web eromheen ([commit 19e45d1](gemAlone)). In de Media Kit staat niet wie hem heeft getekend.",
      picture: {
        alt: "De gefacetteerde edelsteen uit 2016 in vier tinten groen, met daaronder het woordmerk van Ethereum Classic",
        caption: "De oorspronkelijke edelsteen, augustus 2016",
      },
      rebuilt:
        "In 2026 bouwde lal de edelsteen opnieuw op als vector, op basis van afbeeldingen die Ethereum Classic al publiceert ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Het eerste logo, de edelsteen in zijn web van stippen en lijnen",
    logoEtc: "De oorspronkelijke gefacetteerde edelsteen, in groen, zwart en wit",
    logoWebsite: "Het vlakke logo van de oude website",
    logoMatte: "Het ontwerpblad van b3n uit 2016 voor het vlakke logo",
    guide: "De logorichtlijnen uit 2025 (PDF)",
  },
  variants: {
    heading: "Varianten van het Neo Logo",
    text: "Het Neo Logo kan op drie manieren worden getekend. Effen is één egaal kleurvlak, Tinten heeft een lichter bovenstuk en een donkerdere chevron, en Contour is één enkele lijn. Kies een kleur en de voorbeelden en downloads veranderen mee.",
    colour: "Kleur",
    custom: "Eigen kleur",
    showing: "Het Neo Logo in de kleur “{name}”, {hex}.",
    noScript:
      "De bestanden zijn in Media Kit-groen. Zet JavaScript aan om een andere kleur te kiezen.",
    modes: {
      solid: "Effen",
      tones: "Tinten",
      outline: "Contour",
    },
    swatches: {
      mediaKit: "Media Kit-groen",
      accentDark: "Accentgroen, donkere modus",
      accentLight: "Accentgroen, lichte modus",
      ink: "Inkt",
      paper: "Papier",
      white: "Wit",
      gold: "Goud",
      purple: "Paars",
      custom: "Eigen",
    },
  },
  usage: {
    heading: "De logo's gebruiken",
    text: "Gebruik voor de meeste dingen het Neo Logo. Het kan elke kleur hebben, dus het past bij websites, apps, documenten en alles met een lichte en een donkere modus. Gebruik het Lal Logo als je de klassieke groene edelsteen wilt zoals hij is, bijvoorbeeld op een sticker, een munt of merchandise.",
    rules: [
      "Houd het Neo Logo vlak en gebruik één kleur tegelijk. Groen, zwart en wit zijn gebruikelijk. Voeg geen facetten toe.",
      "Gebruik het Lal Logo alleen uit het kleurenbestand. Geef het geen andere kleuren, breng het niet terug tot één kleur en maak er geen contour van.",
      "Zet in geen van beide logo's een kleurverloop. Een zachte gloed eromheen mag wel.",
      "Houd ruimte vrij rond het logo, aan elke kant minstens de helft van de breedte.",
      "Ga niet kleiner dan 24 px hoog op een scherm of 8 mm in druk, anders lopen de delen in elkaar over.",
      "Gebruik de bestanden zoals ze zijn. Teken het logo niet na, rek het niet uit, draai het niet, zet het niet scheef en voeg geen lijn of slagschaduw toe.",
      "Plaats het logo niet op een drukke afbeelding of in een andere vorm.",
      "Wek met het logo niet de indruk dat een product of bedrijf namens Ethereum Classic spreekt.",
    ],
    terms:
      "Beide logo's zijn vrij te gebruiken met naamsvermelding. De licentie en de vereiste naamsvermelding staan op de pagina {legal}.",
    legal: "Juridisch",
  },
  colours: {
    heading: "Kleuren",
    text: "Dit zijn de kleuren van de site, in OKLCH met de hexwaarden ernaast. De donkere modus is de belangrijkste, de lichte is er om langer te lezen. Elk vlak gebruikt één accentkleur. Paars en goud staan voor Ethereum en Bitcoin, de twee ketens waarvan Ethereum Classic afstamt, en worden alleen gebruikt voor lijnen en contouren.",
    token: "Token",
    dark: "Donker",
    light: "Licht",
    copy: "Kopiëren",
    copied: "Gekopieerd",
    copyLabel: "{value} kopiëren",
    names: {
      ink: ["Inkt", "De achtergrond"],
      deep: ["Diep", "Verhoogde vlakken"],
      accent: ["Accent", "Links, markeringen en het beeldmerk"],
      head: ["Kop", "Koppen en het beeldmerk op inkt"],
      mediaKit: [
        "Media Kit-groen",
        "Het groen van de edelsteen uit 2016, standaard voor de varianten",
      ],
      purple: ["Paars", "De Ethereum-kant, alleen voor lijnen"],
      gold: ["Goud", "De Bitcoin-kant, alleen voor lijnen"],
      fault: ["Fout", "Alleen voor fouten"],
    },
  },
  type: {
    heading: "Typografie",
    text: "De site gebruikt vier lettertypefamilies, allemaal open source en zelf gehost. De licentie staat op de pagina {legal}.",
    legal: "Juridisch",
    roles: {
      display: "{family}, Display, de koppen.",
      text: "{family}, Tekst, alles wat je leest.",
      wordmark: "{family}, Woordmerk, Poppins Light.",
      figures: "{family}, Cijfers, getallen en labels.",
    },
  },
  mediaKit: {
    heading: "De volledige Media Kit",
    text: "De repository {repo} op GitHub bevat de originele bestanden, samen met woordmerken, de knop “Powered by ETC”, beeldmateriaal voor conferenties en de oudere huisstijlgidsen. De logo's op deze pagina komen uit deze onderdelen:",
    repo: "ethereumclassic/Media_Kit",
  },
};
