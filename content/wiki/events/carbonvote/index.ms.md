---
title: Carbonvote Menetapkan Lalai Hard Fork
summary: Undian syiling Carbonvote yang dikira pada blok 1,894,000 pada 2016-07-16 mencatatkan kira-kira 3.96 juta ETH menyokong hard fork DAO dan 0.58 juta menentang, lalu Geth menjadikan fork itu lalainya.
aliases: [Carbonvote]
caption: Undian syiling menghidupkan fork DAO secara lalai.
translation: machine
---

Pada 2016-07-15, [[jeffrey-wilcke]] menulis di blog [[ethereum-foundation]] bahawa "alat komuniti carbonvote akan digunakan untuk menetapkan pilihan fork lalai bagi Geth", dengan undian dikira pada blok 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Fork itu akan mengikut spesifikasi Christoph Jentzsch bertarikh 2016-07-14, yang memindahkan ether The DAO dan DAO anaknya ke dalam kontrak pengeluaran pada blok 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Pemegang mengundi dengan menghantar transaksi 0 ETH ke alamat YA atau TIDAK, dan semua ether di alamat penghantar dikira ([Carbonvote](http://www.carbonvote.com/)).

Blok 1894000 dilombong pada 06:20 UTC pada 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote menunjukkan 3,964,371 ETH untuk YA dan 577,899 ETH untuk TIDAK ([Carbonvote](http://www.carbonvote.com/)). Wikipedia menyatakan kadar penyertaan sebanyak 5.5% daripada bekalan 82,054,716 ETH, dengan 87% menyokong dan suku daripada undi ya datang daripada satu alamat sahaja ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, yang dikeluarkan pada 16:31 UTC hari itu, akan "secara lalai menyokong fork mengikut undian majoriti" apabila tiada pilihan ditetapkan ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 menyusul pada 17:03 UTC dengan hard fork "diaktifkan secara lalai" ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

Hantaran pengasas projek ETC menyifatkannya sebagai undian yang "disembunyikan dengan teliti, pro-fork" dan mentafsirkan keputusannya sebagai 19% pemegang menentang ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Fork itu dijalankan empat hari kemudian sebagai [[dao-fork]].
