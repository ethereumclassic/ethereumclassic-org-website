---
title: Testnet Astor
summary: Testnet eksperimen untuk Proof of Work Keccak-256, perubahan perlombongan yang dicadangkan dalam ECIP-1049, dengan ID rantaian 212 dalam Hyperledger Besu dari 2021 sehingga Besu membuangnya pada 2023.
translation: machine
---

Astor ialah testnet untuk melombong dengan Keccak-256 (SHA3) menggantikan Ethash, iaitu perubahan yang dicadangkan oleh [[ecip-1049]]. [Hantaran pelancaran Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) menyenaraikannya antara testnet ETC pada 2019.

> Genesis 2019, Proof of Work SHA3, Tiada sokongan klien, Testnet eksperimen

Hyperledger Besu menambah konfigurasi Astor pada 2021-03-14 dengan ID rantaian 212 dan ECIP-1049 aktif sejak blok genesis ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Satu pull request Core-Geth untuk perlombongan Keccak membawa konfigurasi Astor dengan ID rangkaian dan ID rantaian 212, dan telah ditutup tanpa digabungkan ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Catatan panggilan pembangun teras pada 2022-02-23 menyatakan kedudukan kerja itu seperti berikut.

> Sokongan untuk Astor sudah disepadukan dalam Besu. Terdapat satu pull request untuk core-Geth (dan blok berjaya dilombong di Astor), tetapi sedikit penyusunan semula seni bina diperlukan untuk menjadikannya cukup kemas untuk disepadukan.

Besu membuang Astor bersama Ropsten, Kiln dan Shandong dalam 23.1.0, yang digabungkan pada 2023-01-02. Log perubahannya menyifatkan rangkaian itu sebagai rangkaian usang yang kini memerlukan fail genesis yang dibekalkan oleh pengguna ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 ditarik balik pada 2022-05-20 tanpa sampai ke mainnet, dan daftar ethereum-lists kini memberikan ID rantaian 212 kepada rangkaian yang tidak berkaitan ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
