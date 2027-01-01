---
title: Rangkaian
summary: Mainnet Ethereum Classic, testnet Mordor dan testnet yang mendahuluinya, berserta ID rantaian, dan cara menjalankan rangkaian persendirian anda sendiri untuk pembangunan.
sections:
  - title: Rangkaian Aktif
  - title: Testnet yang Telah Bersara
translation: machine
---

Ethereum Classic mempunyai satu mainnet, ID rantaian 61, dan satu testnet awam, [[mordor]], ID rantaian 63. Mordor melombong dengan Etchash seperti mainnet dan menerima setiap naik taraf sebelum mainnet, jadi ia tempat untuk mencuba kontrak secara terbuka sebelum dilancarkan secara sebenar. Syilingnya tidak bernilai dan diperoleh daripada faucet, atau dengan melombongnya sendiri menggunakan `geth --mordor --mine` dalam Core-Geth.

Untuk kerja seharian, testnet awam terlalu perlahan. Rantaian persendirian pada komputer anda sendiri melombong blok sebaik sahaja anda menghantar transaksi, dan boleh dibuang serta dimulakan semula dalam beberapa saat. [[local-devnet]] menunjukkan cara menjalankannya dengan Core-Geth atau simulator tempatan, yang ditetapkan mengikut peraturan EVM yang sama seperti mainnet.

ETC mengekalkan EVMnya selaras dengan EVM Ethereum, selain beberapa kes tepi, jadi kontrak yang berfungsi di testnet Ethereum berkelakuan sama di ETC. Perbezaannya muncul apabila sesuatu naik taraf Ethereum belum diterima pakai di ETC. Uji di Mordor sebelum keluaran mainnet untuk mengesan perbezaan tersebut.

Sebelum Mordor, terdapat beberapa testnet ETC pada masa yang sama. Mordor dilancarkan pada 2019-10-04 untuk menggantikan Morden, Kensington dan Nazgul ([hantaran pelancaran](/blog/2019-10-04-mordor-testnet-launch/)), dan Kotti, rangkaian proof-of-authority, berjalan seiring dengannya sehingga 2023.

Jika faucet tidak berfungsi, minta dana testnet di bilik dev-general [Discord](/channels/) Ethereum Classic. [[chainlist|Chainlist]] menambah Mordor ke dompet web3 berserta endpoint RPC dan explorernya ([Mordor di Chainlist](https://chainlist.org/chain/63)).
