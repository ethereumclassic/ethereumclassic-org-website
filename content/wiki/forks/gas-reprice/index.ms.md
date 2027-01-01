---
title: Penetapan Semula Harga Gas
summary: Hard fork pertama milik ETC sendiri, pada blok 2,500,000 pada 2016-10-25. Ia menerima pakai penetapan semula harga gas EIP-150 untuk menghentikan serangan spam 2016 ke atas opcode yang berat IO.
caption: Opcode IO lebih mahal selepas spam 2016.
translation: machine
---

Pada Oktober 2016, kedua-dua Ethereum dan Ethereum Classic dilanda spam transaksi yang menggunakan opcode yang harganya jauh lebih rendah daripada kosnya kepada nod. Penyegerakan menjadi perlahan dan transaksi yang sah menunggu lama untuk masuk ke dalam blok. Ethereum membaikinya dalam Tangerine Whistle pada blok 2,463,000. Ethereum Classic menerima pakai perubahan gas EIP-150 yang sama sebagai [[ecip-1015]], yang ditulis oleh Cody W Burns, dan mengaktifkannya pada bloknya sendiri, 2,500,000, pada 2016-10-25.

EIP-150 menaikkan kos gas bagi `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` dan `SELFDESTRUCT`, dan mengehadkan gas yang boleh diteruskan oleh sesuatu panggilan kepada 63/64 daripada baki gas. ECIP itu juga merangkumi kerja penyelarasan, iaitu memastikan keluaran Classic Geth dan Parity sampai kepada pool, bursa dan dompet.

Fork itu berlalu tanpa perpecahan rangkaian. Ia ialah naik taraf protokol pertama di Ethereum Classic selepas [[dao-fork]].

Pengumuman: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
