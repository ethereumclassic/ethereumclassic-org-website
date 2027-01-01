import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Marke und Pressekit",
  description:
    "Die Logos, Farben und Schriften von Ethereum Classic, mit Dateien zum Herunterladen und den Regeln für ihre Verwendung.",
  lede: "Logos, Farben und Schriften für Ethereum Classic. Alles hier können Sie kostenlos herunterladen und verwenden.",
  logos: {
    heading: "Die Logos",
    onLight: "Auf hellem Grund",
    onDark: "Auf dunklem Grund",
    neoLogo: {
      name: "Neo Logo",
      credit:
        "Ursprünglich die flächige Bildmarke von b3n aus dem Jahr 2016, 2026 neu gezeichnet von Istora",
      text: "Das Neo Logo geht auf b3n zurück. Die Zeichnung entstand 2016 für die erste Website ethereumclassic.org und blieb dort zehn Jahre lang im Header. Istora hat sie 2026 mit klareren Proportionen neu gezeichnet. Das Logo ist flach und kann jede Farbe annehmen, deshalb funktioniert es auf hellem und dunklem Grund und auch in kleinen Größen. Diese Website verwendet es im Header, im Footer und für ihre Icons.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "Ursprünglich der facettierte Edelstein von 2016, 2026 neu aufgebaut von lal",
      text: "Das Lal Logo ist der facettierte grüne Edelstein, den man von Börsen und Kursseiten kennt. lal hat ihn 2026 als saubere Vektorgrafik neu aufgebaut, nach den Logobildern, die Ethereum Classic bereits veröffentlicht. Es gibt ihn in einer einzigen Version, in voller Farbe, für alles, wo der klassische grüne Edelstein gewünscht ist, etwa Sticker, Münzen und Merchandise. Für das Media Kit ist er in {pr} vorgeschlagen.",
      pr: "Pull Request 19",
      licence:
        "Vektorgrafik nach dem Logo von Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), verändert und neu aufgebaut vom Studioteam von lal (brolal).",
    },
  },
  downloads: {
    label: "Downloads",
    svgGreen: "SVG, Media-Kit-Grün",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, schwarz",
    svgWhite: "SVG, weiß",
    pngBlack: "PNG, schwarz, 2048 px",
    pngWhite: "PNG, weiß, 2048 px",
    svgFull: "SVG, farbig",
    pngFull: "PNG, farbig, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Geschichte",
    intro:
      "Das erste Logo von Ethereum Classic war ein grüner Edelstein in einem Netz aus Punkten und Linien. Spätestens am 2016-07-19, einen Tag vor der Fork, stand es auf ethereumclassic.org ([Commit 968f048](firstLogo)). Einige Wochen später wurde der Edelstein für sich allein gezeichnet, einmal mit Facetten und einmal als flache Form. Aus der ersten dieser Zeichnungen ging das Lal Logo hervor, aus der zweiten das Neo Logo. Die alten Dateien liegen alle noch im [Ethereum Classic Media Kit](mediaKit).",
    firstLogo: {
      alt: "Das erste Logo von Ethereum Classic",
      caption: "Das erste Logo, Juli 2016",
    },
    neoLogo: {
      heading: "Woher das Neo Logo kommt",
      origin:
        "Das Neo Logo stammt ursprünglich von b3n aus dem Jahr 2016. Am 2016-08-12 setzte dax-classix die flache Bildmarke von b3n in den Header der neuen Website ethereumclassic.org ([Commit 7de9714](flatHeader)), und zwei Tage später führten die Credits der Website b3n für „Logo Design & Graphics“ auf ([Commit b903161](flatCredit)). Am 2016-08-23 nahm arvicco das Entwurfsblatt von b3n ins Media Kit auf ([etc.svg](designSheet)). Es zeigt die Bildmarke allein, in einem Kreis und mit der Wortmarke, dazu die Signatur von b3n und diese Notiz.",
      picture: {
        alt: "Das Entwurfsblatt von b3n, das flache Logo allein, in einem Kreis und mit der Wortmarke, signiert von b3n",
        caption: "Das Entwurfsblatt von b3n, August 2016",
      },
      kept: "Auch nach den Neubauten der Website 2019 und 2021 blieb diese Bildmarke im Header ([icons.js](flatIcons)).",
      redrawn:
        "Im Oktober 2026 zeichnete Istora die Bildmarke als Neo Logo neu. Die neue Zeichnung ist links und rechts symmetrisch und eine Spur breiter. Ihre Breite beträgt das 0,618-Fache der Höhe, das ist der Goldene Schnitt. Seit dem 2027-01-01 ist sie das Logo dieser Website.",
    },
    lalLogo: {
      heading: "Woher das Lal Logo kommt",
      origin:
        "Der facettierte Edelstein saß im Juli 2016 in der Mitte des ersten Logos. Am 2016-08-23 nahm arvicco ihn einzeln ins Media Kit auf, ohne das Netz darum herum ([Commit 19e45d1](gemAlone)). Von wem die Zeichnung stammt, steht im Media Kit nicht.",
      picture: {
        alt: "Der facettierte Edelstein von 2016 in vier Grüntönen, darunter die Wortmarke von Ethereum Classic",
        caption: "Der ursprüngliche Edelstein, August 2016",
      },
      rebuilt:
        "2026 baute lal den Edelstein als Vektorgrafik neu auf, nach Bildern, die Ethereum Classic bereits veröffentlicht ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Das erste Logo, der Edelstein in seinem Netz aus Punkten und Linien",
    logoEtc: "Der ursprüngliche facettierte Edelstein in Grün, Schwarz und Weiß",
    logoWebsite: "Das flache Logo der alten Website",
    logoMatte: "Das Entwurfsblatt von b3n für das flache Logo, 2016",
    guide: "Die Logo-Richtlinien von 2025 (PDF)",
  },
  variants: {
    heading: "Varianten des Neo Logo",
    text: "Das Neo Logo lässt sich auf drei Arten zeichnen. „Vollfläche“ ist eine einzige Farbfläche, „Farbtöne“ hat ein helleres Oberteil und einen dunkleren Winkel, und „Kontur“ besteht aus einer einzigen Linie. Wählen Sie eine Farbe, dann passen sich Vorschau und Downloads an.",
    colour: "Farbe",
    custom: "Eigene Farbe",
    showing: "Das Neo Logo in der Farbe „{name}“, {hex}.",
    noScript:
      "Die Dateien sind in Media-Kit-Grün. Schalten Sie JavaScript ein, um eine andere Farbe zu wählen.",
    modes: {
      solid: "Vollfläche",
      tones: "Farbtöne",
      outline: "Kontur",
    },
    swatches: {
      mediaKit: "Media-Kit-Grün",
      accentDark: "Akzentgrün, dunkler Modus",
      accentLight: "Akzentgrün, heller Modus",
      ink: "Tinte",
      paper: "Papier",
      white: "Weiß",
      gold: "Gold",
      purple: "Violett",
      custom: "Eigene",
    },
  },
  usage: {
    heading: "Die Logos verwenden",
    text: "Nehmen Sie für die meisten Zwecke das Neo Logo. Es kann jede Farbe haben und passt damit zu Websites, Apps, Dokumenten und allem, was einen hellen und einen dunklen Modus hat. Das Lal Logo ist richtig, wenn Sie den klassischen grünen Edelstein unverändert zeigen möchten, zum Beispiel auf einem Sticker, einer Münze oder Merchandise.",
    rules: [
      "Lassen Sie das Neo Logo flach und immer nur in einer Farbe. Üblich sind Grün, Schwarz und Weiß. Fügen Sie keine Facetten hinzu.",
      "Verwenden Sie das Lal Logo nur aus der farbigen Datei. Färben Sie es nicht um, reduzieren Sie es nicht auf eine Farbe und machen Sie keine Kontur daraus.",
      "Legen Sie in keines der Logos einen Farbverlauf. Ein weiches Leuchten darum herum ist in Ordnung.",
      "Lassen Sie rund um das Logo Platz frei, auf jeder Seite mindestens die Hälfte seiner Breite.",
      "Bleiben Sie am Bildschirm bei mindestens 24 px Höhe und im Druck bei mindestens 8 mm, sonst laufen die Teile ineinander.",
      "Verwenden Sie die Dateien, wie sie sind. Zeichnen Sie das Logo nicht nach, verzerren, drehen oder neigen Sie es nicht und geben Sie ihm weder Kontur noch Schlagschatten.",
      "Setzen Sie das Logo nicht auf ein unruhiges Bild oder in eine andere Form.",
      "Erwecken Sie mit dem Logo nicht den Eindruck, ein Produkt oder Unternehmen spreche für Ethereum Classic.",
    ],
    terms:
      "Beide Logos sind mit Namensnennung frei verwendbar. Die Lizenz und die nötige Namensnennung stehen auf der Seite {legal}.",
    legal: "Rechtliches",
  },
  colours: {
    heading: "Farben",
    text: "Das sind die Farben der Website, angegeben in OKLCH und daneben als Hex-Werte. Im Mittelpunkt steht der dunkle Modus, der helle ist für langes Lesen gedacht. Jede Fläche verwendet nur eine Akzentfarbe. Violett und Gold stehen für Ethereum und Bitcoin, die beiden Chains, von denen Ethereum Classic abstammt, und kommen nur für Linien und Konturen vor.",
    token: "Token",
    dark: "Dunkel",
    light: "Hell",
    copy: "Kopieren",
    copied: "Kopiert",
    copyLabel: "{value} kopieren",
    names: {
      ink: ["Tinte", "Der Hintergrund"],
      deep: ["Tief", "Erhabene Flächen"],
      accent: ["Akzent", "Links, Hervorhebungen und die Bildmarke"],
      head: ["Titel", "Überschriften und die Bildmarke auf Tinte"],
      mediaKit: ["Media-Kit-Grün", "Das Grün des Edelsteins von 2016, Standardfarbe der Varianten"],
      purple: ["Violett", "Die Ethereum-Seite, nur für Linien"],
      gold: ["Gold", "Die Bitcoin-Seite, nur für Linien"],
      fault: ["Fehler", "Nur für Fehlermeldungen"],
    },
  },
  type: {
    heading: "Typografie",
    text: "Die Website verwendet vier Schriftfamilien, alle Open Source und selbst gehostet. Ihre Lizenz steht auf der Seite {legal}.",
    legal: "Rechtliches",
    roles: {
      display: "{family}, Display, die Überschriften.",
      text: "{family}, Text, alles, was Sie lesen.",
      wordmark: "{family}, Wortmarke, Poppins Light.",
      figures: "{family}, Ziffern, Zahlen und Beschriftungen.",
    },
  },
  mediaKit: {
    heading: "Das vollständige Media Kit",
    text: "Im Repository {repo} auf GitHub liegen die Originaldateien, dazu Wortmarken, der Button „Powered by ETC“, Konferenzgrafiken und die älteren Markenrichtlinien. Die Logos auf dieser Seite stammen aus diesen Teilen:",
    repo: "ethereumclassic/Media_Kit",
  },
};
