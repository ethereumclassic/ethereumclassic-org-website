import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Marca y kit de prensa",
  description:
    "Los logotipos, colores y tipografías de Ethereum Classic, con archivos para descargar y las normas para usarlos.",
  lede: "Logotipos, colores y tipografías de Ethereum Classic. Todo lo que hay aquí se puede descargar y usar gratis.",
  logos: {
    heading: "Los logotipos",
    onLight: "Sobre fondo claro",
    onDark: "Sobre fondo oscuro",
    neoLogo: {
      name: "Neo Logo",
      credit: "A partir del símbolo sólido de b3n de 2016, recreado por Istora en 2026",
      text: "El Neo Logo tiene su origen en b3n, que lo dibujó en 2016 para el primer ethereumclassic.org, donde estuvo diez años en la cabecera. Istora lo redibujó en 2026 con proporciones más limpias. Es plano y admite cualquier color, así que funciona sobre fondos claros y oscuros y en tamaños pequeños. Este sitio lo usa en la cabecera, en el pie de página y en sus iconos.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "A partir de la gema facetada de 2016, recreada por lal en 2026",
      text: "El Lal Logo es la gema verde facetada que se ve en los exchanges y en las webs de precios. lal la rehízo en 2026 como un vector limpio, a partir de las imágenes del logotipo que Ethereum Classic ya publica. Tiene una sola versión, a todo color, para los casos en que se busca la gema verde clásica, como pegatinas, monedas y merchandising. Su inclusión en el Media Kit está propuesta en la {pr}.",
      pr: "pull request 19",
      licence:
        "Vector rehecho a partir del logotipo de Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), modificado y reconstruido por el equipo del estudio de lal (brolal).",
    },
  },
  downloads: {
    label: "Descargas",
    svgGreen: "SVG, verde del Media Kit",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, negro",
    svgWhite: "SVG, blanco",
    pngBlack: "PNG, negro, 2048 px",
    pngWhite: "PNG, blanco, 2048 px",
    svgFull: "SVG, a todo color",
    pngFull: "PNG, a todo color, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Historia",
    intro:
      "El primer logotipo de Ethereum Classic era una gema verde dentro de una red de puntos y líneas. El 2016-07-19, el día antes del fork, ya estaba en ethereumclassic.org ([commit 968f048](firstLogo)). Unas semanas después la gema se dibujó sola, una vez con facetas y otra como forma plana. El Lal Logo viene del primero de esos dibujos y el Neo Logo, del segundo. Todos los archivos antiguos siguen en el [Media Kit de Ethereum Classic](mediaKit).",
    firstLogo: {
      alt: "El primer logotipo de Ethereum Classic",
      caption: "El primer logotipo, julio de 2016",
    },
    neoLogo: {
      heading: "De dónde viene el Neo Logo",
      origin:
        "El Neo Logo nació de la mano de b3n en 2016. dax-classix puso el símbolo plano de b3n en la cabecera del nuevo ethereumclassic.org el 2016-08-12 ([commit 7de9714](flatHeader)), y dos días después los créditos del sitio atribuían a b3n «Logo Design & Graphics» ([commit b903161](flatCredit)). El 2016-08-23 arvicco añadió al Media Kit la lámina de diseño de b3n ([etc.svg](designSheet)). Muestra el símbolo solo, en un círculo y acompañado del nombre, y lleva la firma de b3n con esta nota.",
      picture: {
        alt: "Lámina de diseño de b3n, con el logotipo plano solo, en un círculo y acompañado del nombre, firmada por b3n",
        caption: "Lámina de diseño de b3n, agosto de 2016",
      },
      kept: "El sitio mantuvo ese símbolo en la cabecera cuando se rehízo en 2019 y en 2021 ([icons.js](flatIcons)).",
      redrawn:
        "Istora redibujó el símbolo en octubre de 2026 y lo convirtió en el Neo Logo. El nuevo dibujo es simétrico de izquierda a derecha y un poco más ancho. Su anchura es 0,618 veces su altura, la proporción áurea. Es el logotipo de este sitio desde el 2027-01-01.",
    },
    lalLogo: {
      heading: "De dónde viene el Lal Logo",
      origin:
        "En julio de 2016 la gema facetada ocupaba el centro del primer logotipo. El 2016-08-23 arvicco la añadió sola al Media Kit, sin la red que la rodeaba ([commit 19e45d1](gemAlone)). El Media Kit no dice quién la dibujó.",
      picture: {
        alt: "La gema facetada de 2016 en cuatro tonos de verde, con el nombre Ethereum Classic debajo",
        caption: "La gema original, agosto de 2016",
      },
      rebuilt:
        "lal rehízo la gema como vector en 2026, a partir de imágenes que Ethereum Classic ya publica ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "El primer logotipo, la gema en su red de puntos y líneas",
    logoEtc: "La gema facetada original, en verde, negro y blanco",
    logoWebsite: "El logotipo plano del sitio web antiguo",
    logoMatte: "La lámina de diseño de b3n de 2016 para el logotipo plano",
    guide: "La guía de marca del logotipo de 2025 (PDF)",
  },
  variants: {
    heading: "Variantes del Neo Logo",
    text: "El Neo Logo se puede dibujar de tres maneras. Sólido es un único relleno plano, Tonos tiene la pieza superior más clara y el chevrón más oscuro, y Contorno es una sola línea. Elige un color y las vistas previas y las descargas cambiarán con él.",
    colour: "Color",
    custom: "Color personalizado",
    showing: "Se muestra el Neo Logo en el color {name}, {hex}.",
    noScript:
      "Los archivos están en el verde del Media Kit. Activa JavaScript para elegir otro color.",
    modes: {
      solid: "Sólido",
      tones: "Tonos",
      outline: "Contorno",
    },
    swatches: {
      mediaKit: "Verde del Media Kit",
      accentDark: "Verde de acento, modo oscuro",
      accentLight: "Verde de acento, modo claro",
      ink: "Tinta",
      paper: "Papel",
      white: "Blanco",
      gold: "Dorado",
      purple: "Morado",
      custom: "Personalizado",
    },
  },
  usage: {
    heading: "Cómo usar los logotipos",
    text: "Usa el Neo Logo para casi todo. Puede ir en cualquier color, así que encaja en sitios web, aplicaciones, documentos y todo lo que tenga modo claro y modo oscuro. Usa el Lal Logo cuando quieras la gema verde clásica tal cual, por ejemplo en una pegatina, una moneda o merchandising.",
    rules: [
      "Mantén el Neo Logo plano y en un solo color cada vez. Lo habitual es verde, negro o blanco. No le añadas facetas.",
      "Usa el Lal Logo solo con su archivo a todo color. No le cambies los colores, no lo reduzcas a un color plano ni lo conviertas en un contorno.",
      "No pongas un degradado dentro de ninguno de los dos logotipos. Un resplandor suave alrededor sí vale.",
      "Deja espacio libre alrededor del logotipo, al menos la mitad de su anchura por cada lado.",
      "No bajes de 24 px de alto en pantalla ni de 8 mm en impresión, o las piezas empezarán a juntarse.",
      "Usa los archivos tal como están. No redibujes, estires, gires ni inclines el logotipo, y no le añadas un trazo ni una sombra paralela.",
      "No coloques el logotipo sobre una imagen recargada ni dentro de otra forma.",
      "No uses el logotipo para dar a entender que un producto o una empresa habla en nombre de Ethereum Classic.",
    ],
    terms:
      "Los dos logotipos se pueden usar gratis si se cita la autoría. La licencia y el crédito que hay que incluir están en la página {legal}.",
    legal: "Legal",
  },
  colours: {
    heading: "Colores",
    text: "Estos son los colores del sitio, en OKLCH y con sus valores hexadecimales al lado. El modo oscuro es el principal y el claro es para lecturas largas. Cada superficie usa un solo color de acento. El morado y el dorado representan a Ethereum y a Bitcoin, las dos cadenas de las que desciende Ethereum Classic, y se usan solo en líneas y contornos.",
    token: "Token",
    dark: "Oscuro",
    light: "Claro",
    copy: "Copiar",
    copied: "Copiado",
    copyLabel: "Copiar {value}",
    names: {
      ink: ["Tinta", "El fondo"],
      deep: ["Profundo", "Superficies elevadas"],
      accent: ["Acento", "Enlaces, resaltados y el símbolo"],
      head: ["Título", "Los títulos y el símbolo sobre tinta"],
      mediaKit: [
        "Verde del Media Kit",
        "El verde de la gema de 2016, el color inicial de las variantes",
      ],
      purple: ["Morado", "El lado de Ethereum, solo en trazos"],
      gold: ["Dorado", "El lado de Bitcoin, solo en trazos"],
      fault: ["Error", "Solo para errores"],
    },
  },
  type: {
    heading: "Tipografía",
    text: "El sitio usa cuatro familias tipográficas, todas de código abierto y alojadas en el propio sitio. Su licencia está en la página {legal}.",
    legal: "Legal",
    roles: {
      display: "{family}, Display, los títulos.",
      text: "{family}, Texto, todo lo que se lee.",
      wordmark: "{family}, Logotipo de texto, Poppins Light.",
      figures: "{family}, Cifras, números y etiquetas.",
    },
  },
  mediaKit: {
    heading: "El Media Kit completo",
    text: "El repositorio {repo} de GitHub tiene los archivos originales, además de logotipos de texto, el botón Powered by ETC, material gráfico de conferencias y las guías de marca anteriores. Los logotipos de esta página vienen de estas partes del repositorio:",
    repo: "ethereumclassic/Media_Kit",
  },
};
