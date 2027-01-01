---
title: Frame Transactions dan Naik Taraf Protokol Fork 2 (Stinger)
summary: Draf Meta ECIP bagi hard fork Stinger, yang menambah frame transactions dan EIP yang diperlukannya, supaya akaun ETC boleh beralih kepada tandatangan pascakuantum.
aliases: [ECIP-1133]
translation: machine
---

[[cody-burns]], [[diego-ll]] dan [[istora-mandiri]] mencipta ECIP-1133 pada 2026-12-05. Ia mentakrifkan hard fork [[stinger]], yang membawa EIP-8141, frame transactions, ke ETC dalam bentuk yang diaktifkan oleh Ethereum dalam [[hegota]].

Dalam sesuatu frame transaction, kod akaun itu sendiri atau pengesah dalam protokol meluluskan transaksi tersebut. EIP-8141 mentakrifkan dua pengesah, secp256k1 dan skim leanSPHINCS pascakuantum. EIP-7851 membolehkan akaun mematikan kunci ECDSA-nya, dan perubahan itu tidak boleh diundurkan.

Sepuluh EIP yang lain ialah EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 dan EIP-8246. Lapan daripadanya datang daripada naik taraf Amsterdam Ethereum, sebahagian daripada [[glamsterdam]].

Fork ini memerlukan [[ecip-1132|ECIP-1132]] dan [[ecip-1131|ECIP-1131]]. Pengarangnya menjangkakan ia akan berubah sebelum keluar daripada status Draft, kerana draf Ethereum yang diikutinya masih berubah. Blok pengaktifan bagi Mordor dan mainnet ialah TBD.
