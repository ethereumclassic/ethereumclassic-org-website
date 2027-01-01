import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "Jenama dan Kit Akhbar",
  description:
    "Logo, warna dan fon Ethereum Classic, dengan fail untuk dimuat turun dan peraturan penggunaannya.",
  lede: "Logo, warna dan fon untuk Ethereum Classic. Semua yang ada di sini percuma untuk dimuat turun dan digunakan.",
  logos: {
    heading: "Logo",
    onLight: "Pada latar cerah",
    onDark: "Pada latar gelap",
    neoLogo: {
      name: "Neo Logo",
      credit: "Asalnya lambang padu 2016 oleh b3n, dilukis semula pada 2026 oleh Istora",
      text: "Neo Logo berasal daripada b3n, yang melukisnya pada 2016 untuk ethereumclassic.org yang pertama, dan ia kekal di pengepala laman itu selama sepuluh tahun. Istora melukisnya semula pada 2026 dengan perkadaran yang lebih kemas. Ia rata dan boleh digunakan dalam apa-apa warna, jadi ia sesuai pada latar cerah dan gelap serta pada saiz kecil. Laman ini menggunakannya di pengepala, di pengaki dan pada ikonnya.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "Asalnya permata berfaset 2016, dibina semula pada 2026 oleh lal",
      text: "Lal Logo ialah permata hijau berfaset yang anda lihat di bursa dan laman harga. lal membinanya semula sebagai vektor yang kemas pada 2026, berdasarkan imej logo yang sudah pun diterbitkan oleh Ethereum Classic. Ia ada satu versi sahaja, dalam warna penuh, untuk tempat yang memerlukan permata hijau klasik, seperti pelekat, syiling dan barangan promosi. Ia dicadangkan untuk Media Kit dalam {pr}.",
      pr: "pull request 19",
      licence:
        "Vektor yang dibina semula daripada logo Ethereum Classic (Ethereum Classic Media Kit, CC BY 4.0), diubah suai dan dibina semula oleh pasukan studio lal (brolal).",
    },
  },
  downloads: {
    label: "Muat turun",
    svgGreen: "SVG, hijau Media Kit",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, hitam",
    svgWhite: "SVG, putih",
    pngBlack: "PNG, hitam, 2048 px",
    pngWhite: "PNG, putih, 2048 px",
    svgFull: "SVG, warna penuh",
    pngFull: "PNG, warna penuh, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "Sejarah",
    intro:
      "Logo pertama Ethereum Classic ialah permata hijau di dalam jaringan titik dan garisan. Ia sudah ada di ethereumclassic.org pada 2016-07-19, sehari sebelum fork ([komit 968f048](firstLogo)). Beberapa minggu kemudian, permata itu dilukis tersendiri, sekali dengan faset dan sekali sebagai bentuk rata. Lal Logo berasal daripada lukisan pertama, dan Neo Logo daripada lukisan kedua. Semua fail lama masih ada dalam [Ethereum Classic Media Kit](mediaKit).",
    firstLogo: {
      alt: "Logo pertama Ethereum Classic",
      caption: "Logo pertama, Julai 2016",
    },
    neoLogo: {
      heading: "Asal Usul Neo Logo",
      origin:
        'Neo Logo bermula dengan b3n pada 2016. dax-classix meletakkan lambang rata b3n di pengepala ethereumclassic.org yang baharu pada 2016-08-12 ([komit 7de9714](flatHeader)), dan dua hari kemudian senarai penghargaan laman itu mencatatkan b3n untuk "Logo Design & Graphics" ([komit b903161](flatCredit)). Pada 2016-08-23, arvicco menambah helaian reka bentuk b3n ke dalam Media Kit ([etc.svg](designSheet)). Helaian itu menunjukkan lambang tersebut tersendiri, di dalam bulatan dan bersama logo teks, dan b3n menandatanganinya dengan nota ini.',
      picture: {
        alt: "Helaian reka bentuk b3n, logo rata tersendiri, di dalam bulatan dan bersama logo teks, ditandatangani b3n",
        caption: "Helaian reka bentuk b3n, Ogos 2016",
      },
      kept: "Lambang itu kekal di pengepala laman walaupun laman dibina semula pada 2019 dan 2021 ([icons.js](flatIcons)).",
      redrawn:
        "Istora melukis semula lambang itu pada Oktober 2026 sebagai Neo Logo. Lukisan baharu ini simetri dari kiri ke kanan dan sedikit lebih lebar, dengan lebar 0.618 daripada tingginya, iaitu nisbah emas. Ia menjadi logo laman ini sejak 2027-01-01.",
    },
    lalLogo: {
      heading: "Asal Usul Lal Logo",
      origin:
        "Permata berfaset itu berada di tengah logo pertama pada Julai 2016. Pada 2016-08-23, arvicco menambahnya ke dalam Media Kit secara tersendiri, tanpa jaringan di sekelilingnya ([komit 19e45d1](gemAlone)). Media Kit tidak menyatakan siapa yang melukisnya.",
      picture: {
        alt: "Permata berfaset 2016 dalam empat rona hijau, dengan logo teks Ethereum Classic di bawahnya",
        caption: "Permata asal, Ogos 2016",
      },
      rebuilt:
        "lal membina semula permata itu sebagai vektor pada 2026, berdasarkan imej yang sudah pun diterbitkan oleh Ethereum Classic ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "Logo pertama, permata di dalam jaringan titik dan garisan",
    logoEtc: "Permata berfaset yang asal, dalam warna hijau, hitam dan putih",
    logoWebsite: "Logo rata daripada laman web lama",
    logoMatte: "Helaian reka bentuk b3n dari 2016 untuk logo rata",
    guide: "Panduan jenama logo 2025 (PDF)",
  },
  variants: {
    heading: "Variasi Neo Logo",
    text: "Neo Logo boleh dilukis dengan tiga cara. Padu diisi satu warna rata, Ton mempunyai bahagian atas yang lebih cerah dan bentuk V yang lebih gelap, dan Garis Luar ialah satu garisan sahaja. Pilih warna, dan pratonton serta muat turun akan berubah mengikutnya.",
    colour: "Warna",
    custom: "Warna tersuai",
    showing: "Neo Logo ditunjukkan dalam warna {name}, {hex}.",
    noScript: "Fail ini dalam warna hijau Media Kit. Hidupkan JavaScript untuk memilih warna lain.",
    modes: {
      solid: "Padu",
      tones: "Ton",
      outline: "Garis Luar",
    },
    swatches: {
      mediaKit: "Hijau Media Kit",
      accentDark: "Hijau aksen, tema gelap",
      accentLight: "Hijau aksen, tema cerah",
      ink: "Dakwat",
      paper: "Kertas",
      white: "Putih",
      gold: "Emas",
      purple: "Ungu",
      custom: "Tersuai",
    },
  },
  usage: {
    heading: "Menggunakan Logo",
    text: "Gunakan Neo Logo untuk kebanyakan keperluan. Ia boleh digunakan dalam apa-apa warna, jadi ia sesuai untuk laman web, aplikasi, dokumen dan apa sahaja yang ada tema cerah dan gelap. Gunakan Lal Logo apabila anda mahukan permata hijau klasik sebagaimana adanya, contohnya pada pelekat, syiling atau barangan promosi.",
    rules: [
      "Kekalkan Neo Logo rata dan dalam satu warna pada satu masa. Hijau, hitam dan putih ialah pilihan biasa. Jangan tambah faset padanya.",
      "Gunakan Lal Logo daripada fail warna penuhnya sahaja. Jangan tukar warnanya, jangan ratakan kepada satu warna dan jangan jadikannya garis luar.",
      "Jangan letak gradien di dalam mana-mana logo. Cahaya lembut di sekelilingnya tidak mengapa.",
      "Tinggalkan ruang kosong di sekeliling logo, sekurang-kurangnya separuh lebarnya di setiap sisi.",
      "Jangan kecilkan tingginya kurang daripada 24 px pada skrin atau 8 mm dalam cetakan, kerana bahagiannya akan mula bercantum.",
      "Gunakan fail sebagaimana adanya. Jangan lukis semula, regangkan, putarkan atau condongkan logo, dan jangan tambah garis tepi atau bayang.",
      "Jangan letak logo pada imej yang sarat atau di dalam bentuk lain.",
      "Jangan gunakan logo untuk membayangkan bahawa sesuatu produk atau syarikat bercakap bagi pihak Ethereum Classic.",
    ],
    terms:
      "Kedua-dua logo bebas digunakan dengan kredit. Lesen dan kredit yang perlu diberikan ada di halaman {legal}.",
    legal: "Perundangan",
  },
  colours: {
    heading: "Warna",
    text: "Inilah warna laman ini, diberikan dalam OKLCH bersama nilai hex. Tema gelap ialah tema utama dan tema cerah adalah untuk bacaan panjang. Setiap permukaan menggunakan satu warna aksen. Ungu dan emas mewakili Ethereum dan Bitcoin, dua rantaian yang menjadi asal usul Ethereum Classic, dan digunakan untuk garisan dan garis luar sahaja.",
    token: "Token",
    dark: "Gelap",
    light: "Cerah",
    copy: "Salin",
    copied: "Disalin",
    copyLabel: "Salin {value}",
    names: {
      ink: ["Dakwat", "Latar belakang"],
      deep: ["Dalam", "Permukaan timbul"],
      accent: ["Aksen", "Pautan, sorotan dan lambang"],
      head: ["Tajuk", "Tajuk, dan lambang di atas dakwat"],
      mediaKit: ["Hijau Media Kit", "Hijau permata 2016, warna lalai variasi logo"],
      purple: ["Ungu", "Sebelah Ethereum, untuk garisan sahaja"],
      gold: ["Emas", "Sebelah Bitcoin, untuk garisan sahaja"],
      fault: ["Ralat", "Untuk ralat sahaja"],
    },
  },
  type: {
    heading: "Tipografi",
    text: "Laman ini menggunakan empat keluarga fon, semuanya sumber terbuka dan dihoskan sendiri. Lesennya ada di halaman {legal}.",
    legal: "Perundangan",
    roles: {
      display: "{family}, Paparan, untuk tajuk.",
      text: "{family}, Teks, untuk semua yang anda baca.",
      wordmark: "{family}, Logo teks, Poppins Light.",
      figures: "{family}, Angka, untuk nombor dan label.",
    },
  },
  mediaKit: {
    heading: "Media Kit Penuh",
    text: "Repositori {repo} di GitHub menyimpan fail asal, bersama logo teks, butang Powered by ETC, karya seni persidangan dan panduan jenama yang lebih lama. Logo di halaman ini datang daripada bahagian berikut:",
    repo: "ethereumclassic/Media_Kit",
  },
};
