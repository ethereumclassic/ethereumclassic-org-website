---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS, satu peraturan Core-Geth dari 2020 yang membuat nod menahan reorg dalam selepas serangan Ogos 2020. ECIP-1110 mematikannya pada blok Spiral pada 2024.
aliases: [ECIP-1100, ECBP-1100, MESS]
translation: machine
---

meowsbits mencadangkan MESS pada 2020-09-09, selepas serangan 51% pada Ogos 2020. Ia berpaksikan satu prinsip, yang dipetik dalam ECIP itu.

> Reorg kecil adalah normal dan sihat; reorg besar adalah mencurigakan.

Nod yang menjalankan MESS membandingkan segmen rantaian yang dicadangkan dengan rantaiannya sendiri berdasarkan jumlah kesukaran dan masa sejak leluhur sepunya kedua-duanya. Semakin lama segmen pesaing itu disembunyikan, semakin banyak kesukaran tambahan yang diperlukannya sebelum nod beralih kepadanya. Reorg di bawah kira-kira sepuluh minit tidak terjejas. Ia ialah bentuk ubah suai Exponential Subjective Scoring oleh Vitalik Buterin dan tidak mengubah peraturan konsensus, jadi ia difailkan sebagai ECBP dan tidak memerlukan hard fork.

MESS didemonstrasikan pada rangkaian ujian bernama messnet dan kemudian di Mordor. [[core-geth]] mengaktifkannya untuk mainnet pada blok 11,380,000, yang dicapai pada 2020-10-11 ([[mess-on]]). Core-Geth ialah satu-satunya klien yang melaksanakannya. [[ecip-1110]] menyahaktifkan MESS pada blok 19,250,000, iaitu fork [[spiral]], pada Februari 2024, dan status ECIP-1100 berubah kepada Replaced.
