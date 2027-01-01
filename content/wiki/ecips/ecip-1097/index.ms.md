---
title: Ketahanan terhadap serangan 51% berasaskan checkpointing
summary: Cadangan IOHK pada 2020 yang telah ditarik balik, iaitu sebuah persekutuan nod yang menandatangani checkpoint supaya majoriti hashrate tidak boleh membalikkan sejarah ETC di belakangnya.
aliases: [ECIP-1097]
translation: machine
---

Penyelidik dan jurutera IOHK memfailkan ECIP-1097 pada 2020-08-26, dengan merujuk dua serangan pada Ogos 2020. Satu set nod checkpointing yang menjalankan Ouroboros BFT akan menandatangani sesuatu blok apabila rantaian telah melanjutkan checkpoint terakhir sebanyak `k` blok. Klien hanya akan menerima rantaian yang mengandungi checkpoint terkini dan selepas itu menggunakan peraturan rantaian terpanjang.

Teks itu menggambarkan persekutuan tersebut sebagai sementara, untuk dimatikan apabila hashrate sudah menjadikan serangan tidak menguntungkan. IOHK menerbitkan spesifikasi terperinci dan pelaksanaan rujukan di GitHub. Dalam panggilan pembangun teras pada 2020-09-25, dinyatakan bahawa skim ini memerlukan fork dan pemilihan ahli jawatankuasa yang dipercayai. Ia ditarik balik, dan ETC menerima pakai [[ecip-1100]] (MESS) sebagai ganti.
