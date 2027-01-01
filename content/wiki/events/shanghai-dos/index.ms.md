---
title: Serangan DoS Shanghai Sampai ke ETC
summary: Mulai 2016-09-22, transaksi spam yang menggunakan opcode berharga terlalu rendah seperti EXTCODESIZE memperlahankan Ethereum, kemudian ETC, sehingga ETC menetapkan semula harganya dalam hard fork pertamanya pada 2016-10-25.
caption: Spam pada opcode murah melumpuhkan nod di kedua-dua rantaian.
translation: machine
---

Pada 2016-09-22, [[jeffrey-wilcke]] daripada Ethereum Foundation memberitahu pelombong "Rangkaian sedang diserang." Transaksi serangan itu memanggil opcode EXTCODESIZE kira-kira 50,000 kali setiap blok. Kos gasnya rendah tetapi ia memaksa nod membaca keadaan daripada cakera, jadi sesetengah blok mengambil masa yang lama untuk diproses ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] menulis bahawa serangan itu bermula sekitar waktu persidangan pembangun di Shanghai dan berterusan selama berminggu-minggu, menggunakan arahan berharga terlalu rendah seperti EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL dan SUICIDE, dan bahawa ETC akhirnya diserang dengan cara yang sama ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] menulis pada 2016-10-17 bahawa sepanjang minggu sebelumnya kedua-dua rangkaian telah menjadi "hampir tidak boleh digunakan". Penyegerakan menjadi perlahan dan terhenti, transaksi yang sah menunggu lama untuk dimasukkan ke dalam blok, dan nod penuh Parity serta Geth ranap. Pembaikan klien hanya boleh "membantu setakat tertentu", jadi ETC memerlukan hard fork untuk menetapkan semula harga operasi tersebut, manakala Ethereum memilih blok 2,463,000 untuk fork miliknya, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Fork ETC, [[gas-reprice]], berkuat kuasa pada blok 2,500,000, yang dilombong pada 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Blog projek melaporkan tiada perpecahan rangkaian ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
