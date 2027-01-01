import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Identité visuelle et kit presse",
  description:
    "Les logos, les couleurs et les polices d’Ethereum Classic, avec les fichiers à télécharger et leurs règles d’utilisation.",
  lede: "Logos, couleurs et polices d’Ethereum Classic. Tout ce qui se trouve ici peut être téléchargé et utilisé gratuitement.",
  logos: {
    heading: "Les logos",
    onLight: "Sur fond clair",
    onDark: "Sur fond sombre",
    neoLogo: {
      name: "Neo Logo",
      credit: "D’après le symbole plein de b3n de 2016, recréé par Istora en 2026",
      text: "Le Neo Logo remonte à b3n, qui l’a dessiné en 2016 pour le premier ethereumclassic.org, où il est resté dix ans dans l’en-tête. Istora l’a redessiné en 2026 avec des proportions plus nettes. Il est plat et accepte toutes les couleurs, il fonctionne donc sur fond clair ou sombre et en petite taille. Ce site l’utilise dans l’en-tête, le pied de page et ses icônes.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "D’après la gemme à facettes de 2016, recréée par lal en 2026",
      text: "Le Lal Logo est la gemme verte à facettes que l’on voit sur les plateformes d’échange et les sites de cours. lal en a refait un tracé vectoriel propre en 2026, à partir des images du logo qu’Ethereum Classic publie déjà. Il existe en une seule version, en couleurs, pour les cas où l’on veut la gemme verte classique, comme les autocollants, les pièces et les produits dérivés. Son ajout au Media Kit est proposé dans la {pr}.",
      pr: "pull request 19",
      licence:
        "Tracé vectoriel refait d’après le logo d’Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), modifié et reconstruit par l’équipe du studio de lal (brolal).",
    },
  },
  downloads: {
    label: "Téléchargements",
    svgGreen: "SVG, vert du Media Kit",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, noir",
    svgWhite: "SVG, blanc",
    pngBlack: "PNG, noir, 2048 px",
    pngWhite: "PNG, blanc, 2048 px",
    svgFull: "SVG, en couleurs",
    pngFull: "PNG, en couleurs, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Histoire",
    intro:
      "Le premier logo d’Ethereum Classic était une gemme verte au milieu d’un réseau de points et de lignes. Le 2016-07-19, la veille du fork, il était déjà sur ethereumclassic.org ([commit 968f048](firstLogo)). Quelques semaines plus tard, la gemme a été dessinée seule, une fois avec des facettes et une fois en aplat. Le Lal Logo vient du premier de ces dessins et le Neo Logo du second. Tous les anciens fichiers sont encore dans le [Media Kit d’Ethereum Classic](mediaKit).",
    firstLogo: {
      alt: "Le premier logo d’Ethereum Classic",
      caption: "Le premier logo, juillet 2016",
    },
    neoLogo: {
      heading: "D’où vient le Neo Logo",
      origin:
        "Le Neo Logo est né en 2016 sous la main de b3n. dax-classix a placé le symbole plat de b3n dans l’en-tête du nouveau site ethereumclassic.org le 2016-08-12 ([commit 7de9714](flatHeader)) et, deux jours plus tard, les crédits du site attribuaient à b3n « Logo Design & Graphics » ([commit b903161](flatCredit)). Le 2016-08-23, arvicco a ajouté au Media Kit la planche graphique de b3n ([etc.svg](designSheet)). Elle montre le symbole seul, dans un cercle et avec le nom, et b3n l’a signée avec cette note.",
      picture: {
        alt: "La planche graphique de b3n, avec le logo plat seul, dans un cercle et avec le nom, signée b3n",
        caption: "La planche graphique de b3n, août 2016",
      },
      kept: "Le site a gardé ce symbole dans son en-tête lors de ses refontes de 2019 et 2021 ([icons.js](flatIcons)).",
      redrawn:
        "Istora a redessiné le symbole en octobre 2026 pour en faire le Neo Logo. Le nouveau dessin est symétrique de gauche à droite et un peu plus large, sa largeur valant 0,618 fois sa hauteur, soit le nombre d’or. C’est le logo de ce site depuis le 2027-01-01.",
    },
    lalLogo: {
      heading: "D’où vient le Lal Logo",
      origin:
        "En juillet 2016, la gemme à facettes occupait le centre du premier logo. Le 2016-08-23, arvicco l’a ajoutée seule au Media Kit, sans le réseau qui l’entourait ([commit 19e45d1](gemAlone)). Le Media Kit ne dit pas qui l’a dessinée.",
      picture: {
        alt: "La gemme à facettes de 2016 en quatre verts, avec le nom Ethereum Classic en dessous",
        caption: "La gemme d’origine, août 2016",
      },
      rebuilt:
        "lal a refait la gemme en vectoriel en 2026, à partir d’images qu’Ethereum Classic publie déjà ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Le premier logo, la gemme dans son réseau de points et de lignes",
    logoEtc: "La gemme à facettes d’origine, en vert, noir et blanc",
    logoWebsite: "Le logo plat de l’ancien site",
    logoMatte: "La planche graphique de b3n pour le logo plat, 2016",
    guide: "La charte graphique du logo de 2025 (PDF)",
  },
  variants: {
    heading: "Variantes du Neo Logo",
    text: "Le Neo Logo peut être dessiné de trois façons. Plein est un aplat unique, Tons a une pièce supérieure plus claire et un chevron plus foncé, et Contour est une simple ligne. Choisissez une couleur, les aperçus et les téléchargements s’y adaptent.",
    colour: "Couleur",
    custom: "Couleur personnalisée",
    showing: "Le Neo Logo est affiché dans la couleur {name}, {hex}.",
    noScript:
      "Les fichiers sont dans le vert du Media Kit. Activez JavaScript pour choisir une autre couleur.",
    modes: {
      solid: "Plein",
      tones: "Tons",
      outline: "Contour",
    },
    swatches: {
      mediaKit: "Vert du Media Kit",
      accentDark: "Vert d’accent, mode sombre",
      accentLight: "Vert d’accent, mode clair",
      ink: "Encre",
      paper: "Papier",
      white: "Blanc",
      gold: "Or",
      purple: "Violet",
      custom: "Personnalisée",
    },
  },
  usage: {
    heading: "Utiliser les logos",
    text: "Utilisez le Neo Logo dans la plupart des cas. Il peut prendre n’importe quelle couleur et convient donc aux sites web, aux applications, aux documents et à tout ce qui a un mode clair et un mode sombre. Utilisez le Lal Logo quand vous voulez la gemme verte classique telle quelle, par exemple sur un autocollant, une pièce ou un produit dérivé.",
    rules: [
      "Gardez le Neo Logo plat et d’une seule couleur à la fois. Le vert, le noir et le blanc sont les choix habituels. N’y ajoutez pas de facettes.",
      "Utilisez le Lal Logo uniquement avec son fichier en couleurs. Ne changez pas ses couleurs, ne le réduisez pas à un aplat et n’en faites pas un contour.",
      "Ne mettez de dégradé à l’intérieur d’aucun des deux logos. Un léger halo autour ne pose pas de problème.",
      "Laissez un espace libre autour du logo, au moins la moitié de sa largeur de chaque côté.",
      "Ne descendez pas en dessous de 24 px de haut à l’écran ou de 8 mm à l’impression, sinon les pièces commencent à se confondre.",
      "Utilisez les fichiers tels quels. Ne redessinez pas le logo, ne l’étirez pas, ne le faites pas pivoter, ne l’inclinez pas et n’y ajoutez ni contour ni ombre portée.",
      "Ne placez pas le logo sur une image chargée ni à l’intérieur d’une autre forme.",
      "N’utilisez pas le logo pour laisser entendre qu’un produit ou une entreprise parle au nom d’Ethereum Classic.",
    ],
    terms:
      "Les deux logos sont libres d’utilisation, à condition d’en citer les auteurs. La licence et le crédit à indiquer figurent sur la page {legal}.",
    legal: "Mentions légales",
  },
  colours: {
    heading: "Couleurs",
    text: "Voici les couleurs du site, données en OKLCH avec leurs valeurs hexadécimales. Le mode sombre est le principal et le mode clair sert aux longues lectures. Chaque surface n’utilise qu’une couleur d’accent. Le violet et l’or représentent Ethereum et Bitcoin, les deux chaînes dont descend Ethereum Classic, et ne servent que pour les lignes et les contours.",
    token: "Token",
    dark: "Sombre",
    light: "Clair",
    copy: "Copier",
    copied: "Copié",
    copyLabel: "Copier {value}",
    names: {
      ink: ["Encre", "Le fond"],
      deep: ["Profond", "Les surfaces surélevées"],
      accent: ["Accent", "Les liens, les mises en évidence et le symbole"],
      head: ["Titre", "Les titres et le symbole sur fond encre"],
      mediaKit: [
        "Vert du Media Kit",
        "Le vert de la gemme de 2016, couleur par défaut des variantes",
      ],
      purple: ["Violet", "Le côté Ethereum, pour les traits uniquement"],
      gold: ["Or", "Le côté Bitcoin, pour les traits uniquement"],
      fault: ["Erreur", "Les erreurs uniquement"],
    },
  },
  type: {
    heading: "Typographie",
    text: "Le site utilise quatre familles de polices, toutes open source et hébergées sur le site lui-même. Leur licence figure sur la page {legal}.",
    legal: "Mentions légales",
    roles: {
      display: "{family}, Titrage, les titres.",
      text: "{family}, Texte, tout ce que vous lisez.",
      wordmark: "{family}, Logo typographique, Poppins Light.",
      figures: "{family}, Chiffres, les nombres et les étiquettes.",
    },
  },
  mediaKit: {
    heading: "Le Media Kit complet",
    text: "Le dépôt {repo} sur GitHub contient les fichiers d’origine, ainsi que des logos typographiques, le bouton Powered by ETC, des visuels de conférences et les anciennes chartes graphiques. Les logos de cette page viennent de ces parties du dépôt :",
    repo: "ethereumclassic/Media_Kit",
  },
};
