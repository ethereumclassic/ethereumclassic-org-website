import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Brend i materijali za medije",
  description:
    "Logotipi, boje i fontovi Ethereum Classica, s datotekama za preuzimanje i pravilima za njihovu upotrebu.",
  lede: "Logotipi, boje i fontovi Ethereum Classica. Sve se ovdje može besplatno preuzeti i koristiti.",
  logos: {
    heading: "Logotipi",
    onLight: "Na svijetloj podlozi",
    onDark: "Na tamnoj podlozi",
    neoLogo: {
      name: "Neo Logo",
      credit: "Izvorno b3nov puni znak iz 2016., nova izvedba Istora, 2026.",
      text: "Neo Logo potječe od b3na, iz crteža nastalog 2016. za prvi ethereumclassic.org, gdje je deset godina stajao u zaglavlju. Novi crtež iz 2026., s čišćim proporcijama, potpisuje Istora. Logotip je plošan i može biti u bilo kojoj boji, pa dobro izgleda na svijetlim i tamnim podlogama te u malim veličinama. Ovaj ga web koristi u zaglavlju, podnožju i ikonama.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "Izvorno fasetirani dragulj iz 2016., nova izvedba lal, 2026.",
      text: "Lal Logo je fasetirani zeleni dragulj koji viđate na mjenjačnicama i stranicama s cijenama. Čistu vektorsku verziju iz 2026. potpisuje lal, a izrađena je prema slikama logotipa koje Ethereum Classic već objavljuje. Postoji samo jedna verzija, u punoj boji, za mjesta na kojima želite klasični zeleni dragulj, kao što su naljepnice, kovanice i promotivni artikli. Za Media Kit predložen je u {pr}.",
      pr: "pull requestu 19",
      licence:
        "Vektor izrađen prema logotipu Ethereum Classica (Ethereum Classic Media Kit, CC BY 4.0), uz izmjene i ponovnu izradu lalova studijskog tima (brolal).",
    },
  },
  downloads: {
    label: "Preuzimanja",
    svgGreen: "SVG, zelena iz Media Kita",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, crna",
    svgWhite: "SVG, bijela",
    pngBlack: "PNG, crna, 2048 px",
    pngWhite: "PNG, bijela, 2048 px",
    svgFull: "SVG, puna boja",
    pngFull: "PNG, puna boja, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Povijest",
    intro:
      "Prvi logotip Ethereum Classica bio je zeleni dragulj u mreži točaka i linija. Na ethereumclassic.org bio je već 2016-07-19, dan prije forka ([commit 968f048](firstLogo)). Nekoliko tjedana poslije dragulj je nacrtan zasebno, jednom s fasetama i jednom kao plošni oblik. Iz prvog od tih crteža potječe Lal Logo, a iz drugog Neo Logo. Sve stare datoteke i dalje su u [Media Kitu Ethereum Classica](mediaKit).",
    firstLogo: {
      alt: "Prvi logotip Ethereum Classica",
      caption: "Prvi logotip, srpanj 2016.",
    },
    neoLogo: {
      heading: "Odakle dolazi Neo Logo",
      origin:
        "Neo Logo potječe od b3na, a nastao je još 2016. godine. Dana 2016-08-12 dax-classix stavlja b3nov plošni znak u zaglavlje novog ethereumclassic.org ([commit 7de9714](flatHeader)), a dva dana poslije u zaslugama na webu uz „Logo Design & Graphics” stoji b3n ([commit b903161](flatCredit)). Dana 2016-08-23 arvicco dodaje b3nov dizajnerski list u Media Kit ([etc.svg](designSheet)). Na njemu je znak sam, u krugu i uz natpis, a uz b3nov potpis stoji ova bilješka.",
      picture: {
        alt: "b3nov dizajnerski list, plošni logotip sam, u krugu i uz natpis, s potpisom b3n",
        caption: "b3nov dizajnerski list, kolovoz 2016.",
      },
      kept: "Taj je znak ostao u zaglavlju i kad je web iznova izrađen 2019. i 2021. ([icons.js](flatIcons)).",
      redrawn:
        "U listopadu 2026. znak je ponovno nacrtan kao Neo Logo, a novi crtež potpisuje Istora. Lijeva i desna strana sada su simetrične, a znak je malo širi, sa širinom od 0,618 visine, prema zlatnom rezu. Logotip je ovog weba od 2027-01-01.",
    },
    lalLogo: {
      heading: "Odakle dolazi Lal Logo",
      origin:
        "U srpnju 2016. fasetirani dragulj stajao je u sredini prvog logotipa. Dana 2016-08-23 arvicco ga dodaje u Media Kit zasebno, bez mreže oko njega ([commit 19e45d1](gemAlone)). U Media Kitu ne piše čiji je to crtež.",
      picture: {
        alt: "Fasetirani dragulj iz 2016. u četiri nijanse zelene, s natpisom Ethereum Classic ispod",
        caption: "Izvorni dragulj, kolovoz 2016.",
      },
      rebuilt:
        "Vektorsku verziju dragulja iz 2026. potpisuje lal, a izrađena je prema slikama koje Ethereum Classic već objavljuje ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Prvi logotip, dragulj u mreži točaka i linija",
    logoEtc: "Izvorni fasetirani dragulj, u zelenoj, crnoj i bijeloj",
    logoWebsite: "Plošni logotip sa starog weba",
    logoMatte: "b3nov dizajnerski list za plošni logotip iz 2016.",
    guide: "Vodič za upotrebu logotipa iz 2025. (PDF)",
  },
  variants: {
    heading: "Varijante Neo Loga",
    text: "Neo Logo može se nacrtati na tri načina. Ispuna je jedna plošna boja, Tonovi imaju svjetliji gornji dio i tamniji ševron, a Obris je jedna linija. Odaberite boju, a pregledi i datoteke za preuzimanje prilagodit će joj se.",
    colour: "Boja",
    custom: "Prilagođena boja",
    showing: "Boja prikazanog Neo Loga je {name}, {hex}.",
    noScript:
      "Datoteke su u zelenoj boji iz Media Kita. Uključite JavaScript kako biste odabrali drugu boju.",
    modes: {
      solid: "Ispuna",
      tones: "Tonovi",
      outline: "Obris",
    },
    swatches: {
      mediaKit: "Zelena iz Media Kita",
      accentDark: "Zelena za isticanje, tamni način",
      accentLight: "Zelena za isticanje, svijetli način",
      ink: "Tinta",
      paper: "Papir",
      white: "Bijela",
      gold: "Zlatna",
      purple: "Ljubičasta",
      custom: "Prilagođena",
    },
  },
  usage: {
    heading: "Upotreba logotipa",
    text: "Za većinu primjena koristite Neo Logo. Može biti u bilo kojoj boji, pa odgovara web stranicama, aplikacijama, dokumentima i svemu što ima svijetli i tamni način. Lal Logo koristite kada želite klasični zeleni dragulj takav kakav jest, na primjer na naljepnici, kovanici ili promotivnom artiklu.",
    rules: [
      "Neka Neo Logo bude plošan i uvijek u samo jednoj boji. Uobičajene su zelena, crna i bijela. Ne dodajte mu fasete.",
      "Lal Logo koristite samo iz datoteke u punoj boji. Ne mijenjajte mu boje, ne svodite ga na jednu boju i ne pretvarajte ga u obris.",
      "Ne stavljajte gradijent ni u jedan od dvaju logotipa. Blagi sjaj oko logotipa je u redu.",
      "Oko logotipa ostavite slobodan prostor, sa svake strane barem polovicu njegove širine.",
      "Ne idite ispod 24 px visine na zaslonu ili 8 mm u tisku, jer se dijelovi počinju stapati.",
      "Koristite datoteke takve kakve jesu. Ne precrtavajte, ne rastežite, ne zakrećite i ne nakrivljujte logotip te mu ne dodajte obrub ni sjenu.",
      "Ne stavljajte logotip na sliku s puno detalja ni u drugi oblik.",
      "Ne koristite logotip tako da se čini da neki proizvod ili tvrtka govori u ime Ethereum Classica.",
    ],
    terms:
      "Oba logotipa možete besplatno koristiti uz navođenje autorstva. Licenca i tekst koji treba navesti nalaze se na stranici {legal}.",
    legal: "Pravne informacije",
  },
  colours: {
    heading: "Boje",
    text: "Ovo su boje weba, navedene u OKLCH-u uz heksadecimalne vrijednosti. Tamni je način glavni, a svijetli služi za dulje čitanje. Svaka površina koristi jednu boju za isticanje. Ljubičasta i zlatna predstavljaju Ethereum i Bitcoin, dva lanca od kojih potječe Ethereum Classic, i koriste se samo za linije i obrise.",
    token: "Token",
    dark: "Tamni način",
    light: "Svijetli način",
    copy: "Kopiraj",
    copied: "Kopirano",
    copyLabel: "Kopiraj {value}",
    names: {
      ink: ["Tinta", "Pozadina"],
      deep: ["Duboka", "Izdignute površine"],
      accent: ["Isticanje", "Poveznice, istaknuti dijelovi i znak"],
      head: ["Naslov", "Naslovi i znak na tinti"],
      mediaKit: ["Zelena iz Media Kita", "Zelena dragulja iz 2016., zadana boja varijanti"],
      purple: ["Ljubičasta", "Ethereumova strana, samo za linije"],
      gold: ["Zlatna", "Bitcoinova strana, samo za linije"],
      fault: ["Greška", "Samo za greške"],
    },
  },
  type: {
    heading: "Tipografija",
    text: "Web koristi četiri obitelji fontova, sve otvorenog koda i poslužene s vlastitog poslužitelja. Njihova je licenca na stranici {legal}.",
    legal: "Pravne informacije",
    roles: {
      display: "{family}, Display, naslovi.",
      text: "{family}, Tekst, sve što čitate.",
      wordmark: "{family}, Natpis, Poppins Light.",
      figures: "{family}, Brojke, brojevi i oznake.",
    },
  },
  mediaKit: {
    heading: "Cijeli Media Kit",
    text: "Repozitorij {repo} na GitHubu sadrži izvorne datoteke, a uz njih i natpise, gumb Powered by ETC, grafike za konferencije i starije vodiče za brend. Logotipi na ovoj stranici potječu iz ovih dijelova repozitorija:",
    repo: "ethereumclassic/Media_Kit",
  },
};
