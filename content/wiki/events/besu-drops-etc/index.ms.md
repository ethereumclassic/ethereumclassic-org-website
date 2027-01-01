---
title: Besu Menggugurkan Ethereum Classic
summary: Besu 26.2.0, yang dikeluarkan pada 2026-03-05, membuang sokongan Ethereum Classic dan Mordor, selepas 25.12.0 menandakannya sebagai usang bersama Proof of Work pada 2025-12-12.
caption: Besu 26.2.0 membuang sokongan Classic dan Mordor.
translation: machine
---

Penyelenggara Besu mengumumkan pada 2024-09-24 bahawa konsensus Proof of Work "disasarkan untuk diperkemas dan ditamatkan secara berperingkat" dan mengesyorkan plugin bagi sesiapa yang mahu mengekalkannya, di samping "tidak komited untuk mewujudkan plugin tersebut" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Pada 2025-11-18, satu isu menggariskan penyingkiran mainnet ETC (ID rangkaian 61) dan Mordor (ID rangkaian 7), dengan andaian "Tiada pengguna bergantung pada Besu untuk rangkaian Ethereum Classic" ([isu 9460](https://github.com/besu-eth/besu/issues/9460)). Keluaran 25.12.0 pada 2025-12-12 menandakan sokongan Classic dan Mordor sebagai usang ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Penyingkiran itu digabungkan pada 2026-02-09 dalam pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Penyingkiran itu disertakan dalam Besu 26.2.0 pada 2026-03-05, dengan menyenaraikan di bawah perubahan yang memecahkan keserasian bahawa "Sokongan ETC Classic dalam Besu dibuang. Ini termasuk semua hardfork berkaitan ETC termasuk Mordor dan Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu telah menyokong ETC sejak 2019 ([[besu-adds-etc]]).

Sokongan ETC untuk Besu diteruskan dalam [[besu-etc-plugin]], sebuah plugin yang keluaran stabil pertamanya, 26.6.1-etc, diterbitkan pada 2026-07-03, dibina di atas Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
