---
title: Panduan Perkakasan Perlombongan
summary: Perkakasan untuk melombong ETC dengan Etchash, varian Ethash ECIP-1099, merangkumi memori GPU dan DAG, serta ASIC yang menyokong Etchash.
translation: machine
---

Ethereum Classic dilombong dengan perkakasan dan perisian yang sama seperti yang digunakan untuk melombong Ethereum sehingga ia beralih kepada Proof of Stake pada 2022-09-15. Untuk bermula, halakannya ke [mining pool](/mining-pools/) yang menyokong Ethereum Classic.

## Etchash

Algoritma perlombongan Ethereum Classic ialah Ethash Ethereum dengan satu perubahan kecil. Pada akhir 2020, semasa [naik taraf Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC melaksanakan [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), yang menjadikan Ethash apa yang dikenali sebagai Etchash.

DAG ialah set data yang disimpan oleh pelombong dalam memori, dan ia membesar mengikut rantaian. Pada 2020, DAG Ethereum melepasi 4 GB, dan GPU dengan memori 4 GB tidak lagi dapat melombong ETH. Ethereum Classic membuat perubahan itu supaya kad tersebut dapat terus melombong ETC selama beberapa tahun lagi.

## Keperluan Perkakasan

Terdapat dua jenis perkakasan utama yang boleh digunakan untuk melombong Ethereum Classic secara menguntungkan.

### GPU

Kad grafik terbaik untuk melombong Ethereum Classic ialah kad yang menggunakan kuasa paling rendah berbanding hashratenya. Kad juga memerlukan memori yang lebih besar daripada DAG, iaitu 4.34 GB pada 2026-10-27, jadi kad 4 GB tidak lagi berfungsi. Sebelum memilih GPU, cari ulasan tentang melombong Etchash. Anda boleh mencari dalam talian "Best GPUs for mining Ethereum Classic in [tahun semasa]" untuk cadangan, dan melawat [[whattomine|WhatToMine]] ([senarai syiling GPU](https://whattomine.com/coins?e4g=true)) untuk maklumat lanjut.

### ASIC

ASIC, atau Application Specific Integrated Circuit, ialah cip yang dikilangkan khas dan direka, seperti namanya, untuk melombong satu algoritma tertentu sahaja. Pada asalnya, disebabkan keperluan memori DAG yang tinggi, Ethash agak tahan terhadap ASIC, tetapi lama-kelamaan, seperti semua algoritma yang menguntungkan, terdapat insentif besar untuk membina ASIC bagi Ethash, dan ASIC itu akhirnya muncul di pasaran.

Pelbagai pelombong ASIC untuk Ethereum Classic tersedia dan boleh ditemui dengan mencari dalam talian "Ethash ASIC Miners". Semak spesifikasi pengeluar untuk sokongan Etchash.

## Sokongan

Untuk bantuan dan panduan lanjut daripada pelombong lain dalam komuniti ETC, anda boleh bertanya di saluran #mining di [Discord](/channels/).

## Saiz DAG pada 2026

[[ecip-1099]] menggandakan panjang epoch daripada 30,000 kepada 60,000 blok pada blok 11,700,000 dalam naik taraf [[thanos]], yang mengurangkan DAG separuh dan memperlahankan pertumbuhannya. Cadangan itu menjangkakan kad 4 GB dapat terus melombong selama tiga tahun lagi. Pada 2026-10-27, [minerstat](https://minerstat.com/dag-size-calculator) meletakkan DAG Etchash pada 4.34 GB dalam epoch 427. Anggarannya untuk DAG melepasi 6 GB ialah 2032-04-09.
