---
title: Testnet Morden Classic
summary: Testnet Proof of Work Ethereum yang asal dari 2015, terus dijalankan di pihak Classic sebagai Morden Classic dan digugurkan daripada sokongan komuniti bersama naik taraf Phoenix 2020.
aliases: [Morden, Morden Classic]
translation: machine
---

Morden ialah testnet Proof of Work yang dilancarkan bersama Ethereum pada 2015 dan dilombong dengan Ethash. [Hantaran pelancaran Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) merekodkan sejarahnya secara ringkas.

> 2015 Genesis bersama Ethereum, Proof of Work Ethash, 2016 masalah dengan Nonce Permulaan `2**20`, 2017 Ethereum Foundation meninggalkannya, 2017 Morden Classic

Selepas Ethereum Foundation meninggalkannya, klien Ethereum Classic terus menjalankannya sebagai Morden Classic, dengan ID rantaian 62, ID rangkaian 2 dan syiling yang dipanggil Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic menjalankannya dengan `geth --testnet` dan Parity Ethereum dengan `parity --chain morden`. Multi-Geth tidak pernah menyokongnya ([eth-classic/morden](https://github.com/eth-classic/morden)).

Naik taraf ETC dijalankan di Morden sebelum mainnet. [[atlantis]] diaktifkan pada blok 4,729,274 pada Julai 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) dan [[agharta]] pada blok 5,000,381 pada 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Pelancaran [[mordor]] pada 2019-10-04 bertujuan untuk menggantikannya. [[ecip-1088]], iaitu naik taraf [[phoenix]], kemudiannya menamatkan sokongan.

> Kedua-duanya, klien Geth Classic dan testnet Morden, tidak lagi akan disokong oleh komuniti dan tidak akan menerima naik taraf _Phoenix_.

Pada Oktober 2021, dua bootnode diterbitkan untuk sesiapa yang mahu mengarkibkan rantaian itu. README menamakan OpenEthereum v3.2.6, Parity Ethereum v2.7.2 dan Classic Geth v6.1.12 sebagai klien yang masih mengenali konfigurasi terakhirnya, dan menyatakan bahawa nonce permulaan bukan sifar menghalang Geth, Multi-Geth dan Core-Geth daripada menyegerakkannya ([eth-classic/morden](https://github.com/eth-classic/morden)).
