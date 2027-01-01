---
title: Menentukur Tempoh Epoch
summary: Etchash. Menggandakan panjang epoch Ethash kepada 60,000 blok untuk memperlahankan pertumbuhan DAG, diaktifkan dalam fork Thanos pada blok 11,700,000.
aliases: [ECIP-1099, Etchash]
translation: machine
---

Luke Williams (iquidus) menulis ECIP-1099 pada 2020-09-10 sebagai pengganti [[ecip-1043]]. Ethash membesarkan DAG-nya setiap 30,000 blok, dan menjelang akhir 2020 DAG itu sudah hampir 4 GB, yang tidak lama kemudian akan menyingkirkan GPU 4 GB daripada rangkaian. ECIP-1099 menggandakan panjang epoch kepada 60,000 blok sambil mengekalkan jadual seed lama, yang mengurangkan saiz DAG dan memotong separuh kadar pertumbuhannya. Algoritma yang diubah suai itu dipanggil Etchash.

Ia diaktifkan dalam hard fork [[thanos]] pada blok 11,700,000 (epoch 390) pada 2020-11-28, dan pada blok 2,520,000 di Mordor. Kotti, sebuah testnet proof of authority, tidak memerlukan perubahan. Core-Geth dan Hyperledger Besu melaksanakannya, dan pustaka go-etchash ETC Labs serta open-etc-pool menyokongnya untuk perlombongan. ECIP ini berstatus Final.
