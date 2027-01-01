---
title: Soft Fork The DAO Dicadangkan lalu Digugurkan
summary: Pada 2016-06-24, Geth 1.4.8 dan Parity 1.2.0 membolehkan pelombong mengundi soft fork yang membekukan dana DAO, dan selepas kelemahan denial of service muncul pada 2016-06-28, undian itu gagal pada blok 1,800,000.
aliases: [Soft Fork DAO Wars]
caption: Pelombong mengundi untuk membekukan dana DAO, lalu menggugurkannya kerana kelemahan DoS.
translation: machine
---

Pada 2016-06-24, Péter Szilágyi mengumumkan Geth 1.4.8, dengan nama kod "DAO Wars", dan menyatakan bahawa Parity 1.2.0 membawa mekanisme yang serupa. Pelombong yang memulakan Geth dengan `--dao-soft-fork` menurunkan had gas blok "ke arah Pi juta", dan selebihnya mengekalkannya pada 4.7 juta. Jika blok penentu 1800000 mempunyai had gas 4 juta atau kurang, klien yang dikemas kini akan menyekat transaksi DAO yang melepaskan dana, bagi semua DAO, dengan membiarkan beberapa akaun dalam senarai putih memulangkannya ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox memetik seorang pengguna Reddit yang berkata "Nampaknya mustahil benda ini telah diuji dengan betul" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Pada 2016-06-28, Tjaden Hess, River Keefer dan Emin Gün Sirer menunjukkan satu vektor denial of service. Di bawah fork itu, transaksi yang menyentuh sesebuah DAO "akan gagal dilaksanakan tetapi tiada gas akan dikenakan" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Pada hari yang sama, amaran keselamatan oleh Felix Lange memberitahu pelombong supaya menjalankan geth 1.4.7, atau 1.4.8 tanpa flag itu ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Blok 1,800,000, yang dilombong pada 2016-06-30 16:38 UTC, mempunyai had gas 4,712,388, maka fork itu tidak diaktifkan ([Blockscout](https://etc.blockscout.com/block/1800000)).

Garis masa ethereumclassic.org menyatakan bahawa pelombong "dengan cepat memutuskan untuk TIDAK menggunakannya", sehingga tinggal "Hard Fork yang kontroversi" sebagai pilihan yang berbaki ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Itulah yang menjadi [[dao-fork]].
