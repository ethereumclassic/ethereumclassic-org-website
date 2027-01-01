---
title: Menukar Algoritma Proof of Work ETC kepada Keccak256
summary: Mencadangkan penggantian Proof of Work Etchash ETC dengan Keccak-256 tanpa DAG. Dibahaskan sejak 2019, ditarik balik pada 2022-05-20 tanpa konsensus.
aliases: [ECIP-1049]
translation: machine
---

Alexander Tsankov membuka ECIP-1049 pada Januari 2019, selepas serangan 51% pada bulan itu. Bob Summerwill disenaraikan sebagai pengarang bersama. Ia akan menukar Ethash, yang kemudiannya menjadi Etchash, dengan Keccak-256 tanpa DAG. Teks itu berhujah bahawa algoritma yang berasingan akan membina pangkalan perlombongan ETC tersendiri, kuasa hash yang disewa daripada Ethereum akan lebih sukar dibawa masuk, dan kontrak boleh mengesahkan pengepala blok dengan `keccak256` yang sudah dimilikinya.

Cadangan itu mengundang perbahasan bertahun-tahun, termasuk [Panggilan Pembangun Teras pada 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill menariknya balik dalam [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), yang digabungkan pada 2022-05-20, dengan alasan tiada kerja aktif, tiada konsensus yang jelas, dan peluang sebelum Ethereum beralih kepada proof of stake sudah terlepas. [[ecip-1095]], satu varian SHA3-256 biasa dari 2020, menyatakan ECIP-1049 sebagai cadangan yang menggantikannya.
