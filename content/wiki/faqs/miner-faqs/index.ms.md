---
title: Soalan Lazim Pelombong
summary: Soalan lazim bagi mereka yang ingin melombong blockchain Proof of Work Ethereum Classic.
translation: machine
---

> Tidak menemui jawapan kepada soalan anda di sini? Cuba tanya di pelayan [discord](/channels/) komuniti ETC. Khususnya, saluran `#trading` di Discord ETC mungkin menarik minat anda.

Adakah anda seorang pelombong atau berminat untuk belajar cara melombong ETC? Halaman ini untuk anda.

## Apakah perkakasan yang saya perlukan untuk melombong ETC? {#what-hardware-do-i-need-to-mine-etc}

Dua kategori perkakasan utama yang boleh digunakan untuk melombong Ethereum Classic ialah GPU dan ASIC, dan setiap kategori mempunyai banyak pilihan. Anda boleh mendapatkan panduan ringkas tentang cara memilih di bahagian [perkakasan perlombongan](/mining-hardware-guide/).

## Apakah perisian yang boleh saya gunakan untuk melombong ETC? {#what-software-can-i-use-to-mine-etc}

Bergantung pada sistem pengendalian anda, terdapat beberapa pilihan. Lihat bahagian [perisian perlombongan](/mining-software/) untuk mencari alat yang sesuai untuk anda. Anda juga boleh mencari tutorial video dalam talian dengan mencari "How to mine Ethereum Classic".

## Saya pernah melombong ETH. Apa yang perlu saya lakukan untuk beralih kepada ETC? {#switching-from-mining-eth}

Ethereum menghentikan perlombongan proof-of-work semasa The Merge pada 2022-09-15. ETC menggunakan Etchash, versi Ethash dengan panjang epoch yang digandakan (ECIP-1099, aktif dari blok 11,700,000), jadi GPU dan ASIC yang sama masih berfungsi, dan beralih hanya bermaksud menghalakan pelombong anda ke pool yang menyokong ETC.

## Apakah itu mining pool? {#what-is-a-mining-pool}

Oleh sebab Ethereum Classic mempunyai hashrate yang besar, amat tidak mungkin pelombong solo yang kecil cukup bernasib baik untuk melombong satu blok sendirian. Atas sebab ini, melainkan anda mempunyai operasi perlombongan yang besar, pelombong solo biasanya menyertai mining pool untuk menerima ganjaran yang lebih kecil tetapi lebih kerap, mengikut kadar hashrate yang mereka sumbangkan.

## Mining pool manakah yang menyokong ETC? {#which-mining-pools-support-etc}

Anda boleh mencari senarai pool yang menyokong Ethereum Classic di bahagian [mining pool](/mining-pools/), dan metrik tentang saiz pool ini di bahagian [pemantau rangkaian](/network-monitors/).

## Mining pool manakah yang terbaik? {#which-mining-pool-is-best}

Cari pool dengan yuran rendah dan cukup besar untuk menemui blok dengan agak kerap. Anda tidak semestinya perlu menyertai pool terbesar, kerana mengimbangi hashrate antara pool yang berbeza membantu memastikan Ethereum Classic kekal terdesentralisasi.

## Adakah melombong ETC menguntungkan? {#is-it-profitable-to-mine-etc}

Kebanyakan hashrate ETC kini datang daripada ASIC Etchash, yang melombong jauh lebih cekap berbanding GPU. Sama ada perlombongan menguntungkan bergantung pada kecekapan dan skala perkakasan anda, dan paling utama pada harga elektrik yang anda bayar.

Sesetengah pengguna mungkin memilih untuk melombong walaupun rugi, kerana ia membolehkan mereka memperoleh ETC "baharu" untuk transaksi yang tidak mempunyai sebarang asal usul.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Apakah algoritma perlombongan Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic menggunakan algoritma perlombongan [Etchash](https://github.com/eth-classic/etchash), versi Ethash Ethereum yang menggandakan panjang epoch supaya DAG berkembang separuh lebih perlahan ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), aktif sejak naik taraf Thanos pada blok 11,700,000 pada 2020-11-28). Perkakasan yang pernah digunakan untuk melombong ETH sebelum The Merge juga boleh melombong ETC.

## Apakah ganjaran blok Ethereum Classic? {#what-is-the-block-reward}

Sumber pendapatan utama pelombong ialah ganjaran asas tetap yang ditetapkan oleh ECIP-1017. Setiap 5 juta blok ganjaran turun 20%, sama seperti halving Bitcoin, dan sejak blok 25,000,001 pada 2026-07-22 ganjarannya ialah 1.6384 ETC setiap blok.

Terdapat juga 3 sumber pendapatan tambahan yang patut diambil kira oleh pelombong semasa mengira keuntungan, yang sebahagian besarnya bergantung pada penggunaan rangkaian:

- Yuran transaksi
- Kadar uncle
- MEV (Miner Extractable Value)

## Adakah algoritma perlombongan Ethereum Classic tahan ASIC? {#is-etchash-asic-resistant}

Ethash pada asalnya direka untuk bergantung kuat pada memori, dengan matlamat menjadikan penggunaan ASIC (seperti yang direka untuk algoritma SHA256 Bitcoin) tidak berdaya maju.

Lama-kelamaan, disedari bahawa [ketahanan terhadap ASIC sebenarnya tidak wujud](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Akhirnya semua algoritma perlombongan, jika menguntungkan, akan mewujudkan insentif bagi pereka cip untuk menghasilkan pengoptimuman bagi algoritma tersebut. Inilah yang berlaku kepada Ethash (dan diwarisi oleh Etchash).

ASIC Etchash kini dijual oleh beberapa pengeluar. Siri Antminer E9 [[bitmain|Bitmain]] mula dijual pada Julai 2022, dan [[jasminer|Jasminer]] menghasilkan siri X4 dan X16. Peranti ini menggunakan kuasa yang lebih rendah daripada GPU untuk hashrate yang sama.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Berapa peratus ganjaran blok ETC yang diberikan kepada pelombong? {#how-much-reward-goes-to-miners}

100%. Tidak seperti banyak projek lain yang menyalurkan sebahagian ganjaran blok kepada sistem perbendaharaan berpusat, ETC kekal neutral sepenuhnya dalam hal ini. Pada 2021, satu [cadangan perbendaharaan](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) seperti ini ditolak oleh komuniti ETC.

::see-also{ids="ecip-1098 ecip-1017"}

## Adakah Ethereum Classic menukar algoritma perlombongannya kepada SHA3? {#is-etc-switching-to-sha3}

Tidak. ECIP-1049, cadangan 2019 untuk menukar algoritma perlombongan ETC kepada Keccak-256 (SHA3), telah ditarik balik.

Sebelum Ethereum beralih kepada Proof of Stake, terdapat perdebatan berterusan tentang ETC beralih kepada SHA3, sebahagiannya untuk bertahan daripada "The Flood", iaitu hashrate terpendam yang boleh digunakan untuk melancarkan serangan 51% terhadap rantaian ini selepas The Merge.

Sejak The Merge, ETC bukan sahaja tidak diserang, malah telah menjadi "pemangsa teratas" dalam keluarga algoritma perlombongan Ethash, dan ini menjadikan serangan 51% jauh lebih sukar. Beralih kepada algoritma SHA3 yang baharu sepenuhnya akan mengorbankan kedudukan selamat ini, dan perkara ini tidak lagi dibahaskan secara aktif.

::see-also{ids="ecip-1049"}

## Adakah ETC akan beralih kepada Proof of Stake pada masa hadapan? {#will-etc-switch-to-proof-of-stake}

Walaupun sebarang perubahan kepada Ethereum Classic secara teknikalnya *mungkin*, peralihan kepada Proof of Stake secara praktikalnya tidak dapat dipertahankan, kerana konsensus telah terbentuk tentang keunggulan Proof of Work dari segi ketahanan terhadap penapisan. Sebarang cadangan untuk memperkenalkan Proof of Stake di Ethereum Classic pada mulanya akan diperlekehkan, dan jika dipaksa masuk ke dalam kod klien, akan menyebabkan perpecahan rantaian yang menghasilkan dua rantaian. Apa pun yang berlaku, akan ada versi Ethereum Classic yang kekal dengan Proof of Work, dan ini menjadikan usaha melaksanakan PoS sebahagian besarnya sia-sia.

Anda boleh membaca lebih lanjut di bahagian [Proof of Work](/why-proof-of-work/).

## Apakah itu Uncle? {#what-is-an-uncle}

Beberapa pelombong bersaing untuk menghantar blok ke blockchain. Pasti ada pelombong yang kalah dalam persaingan ini. Blockchain merujuk blok yang kalah ini untuk menjadikan blockchain lebih selamat. Blok yang kalah tetapi menyumbang kepada keselamatan blockchain ini disebut _uncle_ (bapa saudara). Istilah ini datang daripada hakikat bahawa setiap blok mempunyai blok _induk_ sebelumnya. Blok yang kalah bukan induk tetapi masih berkaitan dengan induk. Oleh itu ia seperti bapa saudara.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
