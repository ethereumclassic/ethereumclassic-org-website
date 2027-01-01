---
title: Perubahan kos gas jangka panjang bagi operasi berat IO untuk mengurangkan serangan spam transaksi
summary: Membawa penetapan semula harga gas EIP-150 bagi opcode berat IO ke ETC selepas serangan spam 2016. Diaktifkan pada blok 2,500,000 pada 2016-10-25 dalam fork Gas Reprice.
aliases: [ECIP-1015]
translation: machine
---

Pada Oktober 2016, kedua-dua Ethereum dan Ethereum Classic dilanda spam transaksi yang menggunakan opcode berharga terlalu rendah untuk memperlahankan penyegerakan nod dan pemprosesan blok. Ethereum bertindak balas dengan EIP-150 pada blok 2,463,000 dalam [[tangerine-whistle]]. ECIP-1015, ditulis oleh [[cody-burns]] dan dicipta pada 2016-10-25, menerima pakai perubahan gas yang sama untuk ETC di bawah prosesnya sendiri, pada blok yang berasingan.

Fork ini diaktifkan pada blok 2,500,000 pada 2016-10-25. [Pengumuman](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) itu meminta operator nod menjalankan Classic geth atau Parity, kerana geth 1.4.18 milik Ethereum Foundation tidak mengendalikan bendera `--oppose-dao-fork` dengan betul pada blok fork ETH. Ia merupakan hard fork pertama ETC selepas perpecahan DAO. Lihat [[gas-reprice]].
