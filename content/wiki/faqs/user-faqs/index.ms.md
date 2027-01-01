---
title: Soalan Lazim Pengguna
summary: Soalan lazim bagi mereka yang memerlukan bantuan dalam penggunaan harian Ethereum Classic.
translation: machine
---

> Tidak menemui jawapan kepada soalan anda di sini? Cuba tanya di pelayan [discord](/channels/) komuniti ETC.

Jika anda ingin menghantar dan menerima ETC, menggunakan salah satu aplikasi yang dilancarkan ke Ethereum Classic, atau bimbang tentang cara menggunakannya dengan selamat, halaman ini untuk anda.

## Bolehkah saya menggunakan Ethereum Classic (ETC) dengan cara yang sama seperti Ethereum (ETH)? {#can-i-use-etc-like-eth}

Ya, bagi pengguna akhir Ethereum Classic beroperasi hampir sama seperti Ethereum. Anda hanya perlu memastikan dompet, aplikasi, bursa atau perkhidmatan lain yang anda gunakan menyokong Classic.

Oleh sebab Ethereum Classic sangat serupa dengan Ethereum dari segi teknologi, kedua-duanya berkongsi koleksi panduan pengguna, tutorial dan penerangan langkah demi langkah yang terpakai untuk kedua-dua rantaian. Itulah sebabnya [panduan komuniti di Ethereum.org](https://ethereum.org/en/learn/) sangat disyorkan untuk dibaca.

Anda juga boleh menggunakan MetaMask dengan Ethereum Classic.

## Bagaimanakah saya menggunakan ETC dengan MetaMask? {#how-do-i-use-etc-with-metamask}

Anda boleh menambah Ethereum Classic ke MetaMask dari laman web [ChainList.org](https://chainlist.org/chain/61). Jika anda mahu mengkonfigurasi MetaMask secara manual untuk menggunakan nod RPC Ethereum Classic tersuai, anda boleh melihat panduan [MetaMask](/using-metamask-with-etc/).

## Mengapa saya tidak nampak ETC saya apabila menggunakan dompet perkakasan dengan MetaMask? {#hardware-wallet-etc-missing-in-metamask}

Satu [masalah yang diketahui](https://github.com/MetaMask/metamask-extension/issues/16272) pada MetaMask, terbuka sejak 2022-10-25, ialah ia tidak mengenali ETC yang dicipta dengan Ledger Live (dan beberapa dompet perkakasan lain). Anda boleh mengatasinya dengan menghantar ETC dari Ledger Live ke dompet MetaMask yang anda sediakan menggunakan peranti yang sama.

## Saya tersilap menghantar ETC ke alamat ETH saya, bagaimanakah saya boleh mendapatkannya semula? {#recover-etc-sent-to-an-eth-address}

Langkah 1: Jangan bimbang. Selagi anda menghantarnya ke akaun yang anda kawal atau jana, anda berkemungkinan besar boleh mendapatkan semula dana anda.

Bergantung pada perisian atau bursa yang anda gunakan, terdapat pelbagai kaedah pemulihan, jadi semuanya tidak dapat disenaraikan di sini. Cari dalam talian "[nama perkhidmatan] recover lost ETC". Anda mungkin perlu menghubungi ejen sokongan perkhidmatan yang anda gunakan.

Contohnya, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Mengapakah transaksi saya gagal dengan MetaMask? {#why-is-my-metamask-transaction-failing}

Untuk mengelakkan transaksi dicipta berulang kali, setiap transaksi Ethereum Classic mengandungi nombor yang dipanggil nonce, yang bertambah setiap kali anda menghantar transaksi.

Kadangkala, terutamanya jika anda menghantar transaksi dengan yuran gas yang rendah, transaksi anda boleh tersangkut dalam mempool. MetaMask kemudiannya boleh menetapkan nonce yang salah untuk transaksi seterusnya.

Anda boleh memaksa MetaMask menggunakan nonce yang betul dengan menyemak nonce transaksi terakhir anda yang berjaya di [Blockscout](https://etc.blockscout.com/), menambahnya sebanyak 1, dan [menetapkan nonce secara manual dalam MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Medan nonce tersuai dimatikan secara lalai, dan halaman MetaMask menunjukkan cara menghidupkannya.

## Bagaimanakah saya boleh melihat transaksi Ethereum Classic saya? {#how-to-view-my-transactions}

Explorer Ethereum Classic yang paling popular dan paling lengkap ialah [Blockscout](https://etc.blockscout.com/), tetapi terdapat juga beberapa alternatif di bahagian [block explorer](/explorers/).

::see-also{ids="blockscout"}

## Bagaimanakah saya boleh mendapatkan ETC? {#how-can-i-get-etc}

Ethereum Classic disenaraikan di hampir setiap [bursa](/exchanges/) mata wang kripto utama, tempat anda boleh membeli ETC dengan mata wang fiat atau menukar mata wang kripto lain dengannya.

Jika anda mempunyai kad grafik yang agak moden, anda juga boleh [melombongnya](/mining/) sendiri.

## Dompet manakah yang anda syorkan untuk digunakan dengan Ethereum Classic? {#which-wallet-to-use}

Terdapat banyak jenis dompet bergantung pada kegunaan anda. Lihat bahagian [dompet](/wallets/) untuk maklumat lanjut.

## Apakah aplikasi yang berjalan di rangkaian Ethereum Classic? {#what-apps-run-on-etc}

Semuanya, daripada bursa berpusat, DEX, DeFi, NFT, bridge rentas rantaian dan banyak lagi. Lihat bahagian [perkhidmatan](/services/) untuk mengetahui lebih lanjut.

## Adakah Ethereum Classic mempunyai DeFi? {#does-ethereum-classic-have-defi}

Ya. Ekosistem kewangan terdesentralisasi yang kecil tetapi semakin berkembang wujud di Ethereum Classic. Lihat kategori aplikasi [kewangan](/apps/) untuk perkembangan terkini.

## Bolehkah saya melakukan staking dengan ETC saya? {#can-i-stake-my-etc}

Tidak, sekurang-kurangnya bukan seperti di blockchain Proof of Stake. ETC ialah blockchain Proof of Work, jadi anda hanya boleh melombong, bukan staking, untuk memberi keselamatan kepada rangkaian.

Mungkin ada [protokol pinjaman](/apps/) yang membolehkan anda meminjamkan ETC anda untuk mendapat hasil, tetapi ia bukan sebahagian daripada protokol Ethereum Classic itu sendiri, dan membawa risiko pihak berlawanan.

## Saya dengar Ethereum Classic pernah diserang 51%. Adakah ia selamat digunakan? {#is-etc-safe-after-51-attacks}

Pada 2020, Ethereum Classic mempunyai hashrate yang sangat rendah dari segi sejarah, dan ini membawa kepada beberapa siri serangan 51%. Penyerang dipercayai menyewa hashrate dan menyasarkan bursa dengan serangan belanja berganda, dan bursa kehilangan kira-kira $10 juta dalam ETC secara keseluruhan.

Sebagai tindak balas, klien Ethereum Classic dan ekosistem yang lebih luas telah melaksanakan beberapa langkah balas, seperti masa pengesahan yang lebih panjang di bursa, ECIP-1099 dan MESS. Sejak langkah balas ini dilaksanakan, tiada lagi serangan 51% berlaku.

Tambahan pula, sejak Ethereum beralih kepada Proof of Stake pada 2022, ETC menjadi rantaian terbesar yang boleh dilombong dengan GPU, dan hashratenya meningkat 50 hingga 100 kali ganda sejak serangan 51% yang terakhir. Ini menjadikannya amat tidak mungkin terdapat kumpulan hashrate yang boleh disewa untuk melakukan serangan 51% sekali lagi, dan walaupun ada, kosnya terlalu tinggi tanpa sebarang jaminan kejayaan.

Seperti semua blockchain Proof of Work, potensi berlakunya serangan 51% ialah bahagian yang perlu dalam reka bentuk protokol. Semakin lama Ethereum Classic tidak lagi diserang dengan cara ini, semakin yakin pihak berkepentingan bahawa serangan 51% sudah menjadi perkara lampau.

Walau apa pun, tidak masuk akal dari segi kewangan bagi penyerang 51% untuk menyasarkan pemegang kecil, dan mereka tidak boleh "mencuri" ETC anda. Sebaliknya, mereka biasanya menyasarkan bursa dengan membelanjakan pengeluaran secara berganda. Dari segi sejarah, bursa mampu menyerap serangan berskala kecil ini, dan telah melaksanakan langkah balas seperti yang diterangkan.

MESS tidak lagi aktif secara lalai. [[ecip-1110]] mematikannya dalam Core-Geth pada naik taraf [[spiral]], blok 19,250,000 pada 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Mengapa deposit ETC mengambil masa yang begitu lama? {#how-many-confirmations}

Selepas serangan 51% pada 2020, sesetengah bursa menetapkan masa deposit yang panjang untuk Ethereum Classic, dan pada 2020-08-08 Coinbase menaikkan masa pengesahan ETC kepada kira-kira dua minggu. Masa menunggu yang panjang melindungi bursa daripada belanja berganda, tetapi pengguna perlu menunggu lebih lama sebelum deposit dikreditkan.

Hashrate ETC telah meningkat 50 hingga 100 kali ganda sejak serangan tersebut, dan ini memberi bursa ruang untuk meminta bilangan pengesahan yang lebih sedikit.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Apakah itu Blockchain? {#what-is-a-blockchain}

Blockchain ialah sejenis pangkalan data teragih yang istimewa. Ciri paling penting blockchain ialah tiada sesiapa yang mengawalnya! Tiada pihak yang perlu dipercayai oleh semua orang untuk mengurusnya. Itulah sebabnya ia disebut sebagai trustless. Pengguna menghantar tugas dalam _transaksi_ yang dikumpulkan ke dalam _blok_, dan blok ini dirantai bersama untuk membentuk _rantaian_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Apakah itu Ether? {#what-is-ether}

Ether ialah mata wang kripto asli Ethereum Classic, didagangkan di bursa di bawah simbol ETC. Ether baharu dicipta sebagai ganjaran kepada pelombong, yang mengesahkan transaksi dan pengiraan yang dijalankan pada EVM Ethereum Classic.

Ether dan ETC merujuk kepada mata wang kripto asli yang digunakan untuk membayar tugas seperti memasang kontrak pintar baharu.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Apakah itu Gas? {#what-is-gas}

Gas ialah unit yang mengukur kerja pengkomputeran yang diperlukan oleh sesuatu transaksi, seperti melancarkan kontrak pintar. Setiap transaksi membayar gasnya dalam ETC, dan ini menghalang spam serta mengagihkan sumber rangkaian.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
