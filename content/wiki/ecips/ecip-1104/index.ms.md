---
title: Naik Taraf EVM dan Protokol Mystique
summary: Spesifikasi hard fork Mystique, yang membawa perubahan London Ethereum ke ETC pada blok 14,525,000 pada Februari 2022 tanpa pembakaran yuran EIP-1559.
aliases: [ECIP-1104]
translation: machine
---

Cody Burns menulis ECIP-1104 pada 2021-07-28. Daripada London, ia mengambil EIP-3529, yang menghapuskan bayaran balik gas SELFDESTRUCT dan mengurangkan bayaran balik SSTORE, serta EIP-3541, yang menolak kontrak baharu yang kodnya bermula dengan bait 0xEF.

Ia tidak memasukkan EIP-1559 dan opcode BASEFEE (EIP-3198) kerana yuran asas yang dibakar bercanggah dengan dasar monetari [[ecip-1017]]. Ia juga tidak memasukkan penangguhan difficulty bomb EIP-3554, kerana ETC sudah pun menyingkirkan bom itu. Blok pengaktifan ialah 5,520,000 di Mordor, 5,578,000 di Kotti dan 14,525,000 di mainnet, tempat [[mystique]] diaktifkan pada 2022-02-12. ECIP ini menyenaraikan Core-Geth dan Hyperledger Besu sebagai klien yang melaksanakannya. ECIP ini berstatus Final.
