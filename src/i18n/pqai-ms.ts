import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Usaha Kepelbagaian Klien 2027",
  description:
    "Apa itu PQAI, bila fork Wasp dan Stinger dijangka berlaku di Ethereum Classic, dan cara memasang, mengemas kini serta mengikuti setiap satu daripada lima klien.",
  dek: "Ethereum Classic akan melalui dua naik taraf protokol tidak lama lagi, Wasp dan Stinger, untuk menjadikannya selamat daripada ancaman pascakuantum dan AI.",
  goal: "Pada masa ini, sebahagian besar rangkaian menjalankan Core-Geth, jadi rangkaian akan lebih selamat jika kebanyakan operator beralih kepada klien alternatif. Halaman ini menjejaki peralihan ke arah pembahagian sama rata antara lima klien, dengan arahan untuk menjalankan setiap satu.",
  newTab: "(dibuka dalam tab baharu)",
  timeline: {
    label: "Laluan ke arah kedua-dua fork",
    today: { name: "Kini", when: "Peraturan Spiral" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "Berjalan, terbuka kepada semua",
        testnet: "Awal Februari 2027",
        mainnet: "Q1 2027",
      },
      stinger: { fork: "Q2 2027" },
    },
  },
  choose: "Pilih Klien",
  what: {
    heading: "Apa Itu PQAI?",
    lead: "PQAI ialah singkatan bagi pascakuantum dan AI. Ia ialah rancangan untuk memindahkan akaun Ethereum Classic kepada tandatangan yang tidak boleh dipalsukan oleh komputer kuantum.",
    items: {
      risk: {
        title: "Risikonya",
        text: "Setiap akaun menandatangani dengan ECDSA. Komputer kuantum yang cukup besar mampu memecahkannya, dan AI sedang digunakan untuk mencari serangan yang lebih pantas.",
      },
      operators: {
        title: "Operator Nod",
        text: "Jika anda menjalankan nod, kemas kininya sebelum setiap fork. Jika anda hanya memegang ETC, belum ada apa-apa yang perlu dibuat.",
      },
      wasp: {
        title: "Wasp Datang Dahulu",
        text: "[Wasp](/wasp/) membolehkan alamat sedia ada menjalankan kod kontrak, yang menyediakan asas untuk Stinger, dan menetapkan yuran asas pada sifar. Semua operator nod akan perlu menaik taraf kepada keluaran baharu sebelum fork. Nod yang tidak berbuat demikian akan berhenti mengikuti rangkaian.",
      },
      stinger: {
        title: "Stinger Menambah Tandatangan Baharu",
        text: "[Stinger](/stinger/) membolehkan setiap akaun beralih kepada tandatangan yang dibina untuk menahan komputer kuantum, sambil mengekalkan alamat akaun itu.",
      },
    },
    learn: "Ketahui Lebih Lanjut",
    more: {
      ecips: "ECIP",
      discussion: "Perbincangan ECIP",
      calls: "Panggilan Komuniti",
      info: "Maklumat PQAI",
    },
  },
  figure: {
    label: "Bahagian setiap klien, dari awal 2027 hingga ke matlamat",
    nav: "Pilih klien untuk mendapatkan arahannya",
    today: "Hari ini",
    acceptable: "Sasaran",
    acceptableWhy:
      "Kurang daripada separuh, jadi pepijat dalam satu klien tidak boleh menjejaskan sebahagian besar rangkaian.",
    ideal: "Ideal",
    idealShare: "Setiap Klien pada 20%",
    idealWhy:
      "Lima bahagian sama rata. Jika mana-mana klien gagal, 80% daripada nod terus berjalan.",
    nodes: "{count} nod",
    share: "{name} pada {share}",
  },
  draw: {
    heading: "Cari Klien Anda",
    plain:
      "Salah satu daripada empat klien selain Core-Geth jika anda pengguna solo. Mana-mana tiga daripada lima jika anda menjalankan pool atau bursa dengan ramai pengguna.",
    roles: {
      solo: {
        name: "Saya Pengguna Solo",
        about: "Satu klien minoriti secara rawak disyorkan.",
        why: "Setiap nod yang tidak menggunakan Core-Geth membawa rangkaian lebih dekat kepada pembahagian sama rata.",
      },
      pool: {
        name: "Saya Menjalankan Pool atau Bursa dengan Ramai Pengguna",
        about: "Tiga klien secara rawak disyorkan.",
        why: "Jika satu tidak segerak, anda boleh bertukar dengan cepat kepada dua yang sependapat.",
      },
    },
  },
  why: {
    heading: "Bersedia Sebelum Fork",
    items: {
      update: {
        title: "Semua Orang Mesti Mengemas Kini",
        text: "Hard fork terkini ialah [Spiral](/spiral/), pada Februari 2024. Versi lama tidak akan menyegerak apabila Wasp diaktifkan.",
      },
      practise: {
        title: "Berlatih Sekarang",
        text: "Hari ini, kelima-lima klien menyokong Spiral, jadi anda boleh bertukar, menyegerak dan mengemas kini dengan banyak masa sebelum fork seterusnya.",
      },
      follow: {
        title: "Ikuti Keluaran",
        text: "Wasp hadir dalam versi baharu yang belum dikeluarkan. [Langgan](/feeds/pqai.xml) untuk mengetahuinya, dan naik taraf apabila ia sedia.",
      },
    },
  },
  pick: {
    heading: "Pilih Klien",
    methods: { source: "Sumber", binary: "Binari", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Belum ada kod sumber",
      binary: "Belum ada binari",
      nix: "Belum ada pakej Nix yang berfungsi",
      docker: "Belum ada imej Docker",
    },
    docs: "Arahan pemasangan {name}",
    guide: "Panduan langkah demi langkah oleh Kevin Lord",
    options: { mordor: "Testnet Mordor", mine: "Melombong", ports: "Bersama klien lain" },
    install: "Pasang",
    installStart: "Pasang dan mulakan",
    start: "Mulakan",
    update: {
      binary:
        "Untuk mengemas kini, hentikan nod, pasang semula dan mulakannya. Data rantaian kekal.",
      source: "Untuk mengemas kini, hentikan nod, jalankan ini dan mulakannya",
      nix: "Untuk mengemas kini, masukkan versi dan hash baharu, kedua-duanya diisi di sini, dan jalankan",
      docker: "Untuk mengemas kini, jalankan ini dan pasang semula. Data rantaian kekal.",
    },
    mining:
      "Masukkan alamat yang akan dibayar. Pelombong mengambil kerja daripada port RPC, yang hanya boleh dicapai oleh mesin ini.",
    release: "Keluaran",
    maintainedBy: "Diselenggara oleh",
    noRelease: "Belum ada",
    follow: "Ikuti Kemas Kini",
    feed: "Keluaran {name}, melalui RSS",
    email: "E-mel daripada GitHub",
    emailHow: "Di repositori, pilih Watch, Custom, Releases.",
    all: "Kelima-limanya dan tarikh fork, melalui RSS",
    more: "Lagi",
    page: "Perihal",
    docsSite: "Dokumen",
    repo: "GitHub",
    copy: "Salin",
    copied: "Disalin",
    manual: "Tiada arahan untuk {tag} di sini. Dapatkannya daripada halaman keluarannya.",
    clients: {
      "core-geth": {
        about:
          "Satu versi go-ethereum untuk Ethereum Classic dan rantaian Proof of Work lain, ditulis dalam Go.",
        wasp: "Pada satu cabang",
        notes: {
          source: "Memerlukan Git, Go dan pengkompil C.",
        },
      },
      fukuii: {
        about:
          "Klien bebas yang ditulis dalam Scala, diteruskan daripada Mantis milik Input Output.",
        wasp: "Dalam keluaran, dimatikan",
        feedNote: "Ia turut membawa binaan nightly.",
        notes: {
          binary:
            "Memerlukan Java 25 atau lebih baharu. Data daripada versi sebelum 1.0 tidak boleh dibuka, jadi nod tersebut menyegerak semula.",
          source: "Memerlukan Git, Java 25 dan sbt.",
          docker: "RPC hanya menjawab di dalam kontena.",
        },
        mining:
          "Masukkan alamat yang akan dibayar. Pelombong menggunakan RPC pada port 8546, atau Stratum pada 8008, di mana setiap pelombong log masuk dengan alamatnya sendiri.",
      },
      "geth-classic": {
        about:
          "Singkatan bagi Go Ethereum Classic. go-ethereum terkini, ditulis dalam Go, dengan peraturan Ethereum Classic.",
        wasp: "Pada satu cabang",
        notes: {
          source:
            "Memerlukan Git, Go 1.25 atau lebih baharu dan pengkompil C. Pada mesin yang pernah menjalankan Core-Geth, ia mengambil alih data tersebut, jadi hentikan Core-Geth dan simpan salinan terlebih dahulu.",
          binary:
            "Pada mesin yang pernah menjalankan Core-Geth, ia mengambil alih data tersebut, jadi hentikan Core-Geth dan simpan salinan terlebih dahulu.",
          nix: "Pada mesin yang pernah menjalankan Core-Geth, ia mengambil alih data tersebut, jadi hentikan Core-Geth dan simpan salinan terlebih dahulu.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "Klien Nethermind, ditulis dalam C#, dengan plugin yang menambah peraturan Ethereum Classic.",
        wasp: "Pada satu cabang",
        notes: {
          source:
            "Ini hanya membina plugin, untuk Nethermind yang anda pasang daripada binari. Memerlukan Git dan .NET SDK.",
        },
      },
      retc: {
        about:
          "Klien Reth, ditulis dalam Rust, dengan tambahan Proof of Work dan peraturan Ethereum Classic.",
        wasp: "Pada satu cabang",
        notes: {
          binary:
            "Projek ini menyifatkannya sebagai eksperimen. Memerlukan pemproses x86-64 dengan AVX2, glibc 2.34 atau lebih baharu dan, untuk menyemak muat turun, GitHub CLI. Penyegerakan pertama memainkan semula seluruh rantaian atau bermula daripada snapshot dengan `retc download`.",
          source:
            "Projek ini menyifatkannya sebagai eksperimen. Memerlukan Git dan Rust 1.100 atau lebih baharu. Penyegerakan pertama memainkan semula seluruh rantaian atau bermula daripada snapshot dengan `retc download`.",
        },
      },
    },
  },
};
