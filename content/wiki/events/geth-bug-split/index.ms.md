---
title: Pepijat Geth Memecahkan Rantaian ETC
summary: Pada 2021-09-03 pepijat konsensus go-ethereum yang memecahkan Ethereum seminggu sebelumnya turut memecahkan Ethereum Classic, menyebabkan nod Core-Geth v1.12.0 yang belum ditampal dan kira-kira 20% hashrate berada pada rantaian yang salah.
aliases: [CVE-2021-39137]
caption: Eksploit Geth meninggalkan nod Core-Geth yang belum ditampal pada rantaian minoriti.
translation: machine
---

Satu pepijat kerosakan memori dalam EVM Geth, CVE-2021-39137, menyebabkan nod yang terdedah mengira state root yang berbeza bagi transaksi yang direka khas. Ia dieksploitasi di Ethereum pada blok 13107518, lalu memisahkan satu rantaian minoriti ([nasihat GitHub](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) pada 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). [[core-geth]] mengeluarkan pembaikan pada hari itu dalam v1.12.1, yang "membaiki kerentanan keselamatan kritikal untuk semua rangkaian yang disokong" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). Pull request berkenaan menyatakan perubahan itu "membaiki isu EVM yang menyebabkan perpecahan mainnet" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

Pada 2021-09-03 eksploit itu sampai ke Ethereum Classic. [[stevan-lohja]] menulis bahawa "~20% hashrate mainnet ETC telah terkeluar", yang pada anggapannya ialah pelombong dan pool yang menggunakan Core-Geth v1.12.0 yang belum ditampal. Pengendali Core-Geth perlu beralih ke v1.12.1 atau lebih baharu. Pengendali Hyperledger Besu tidak perlu, kerana "kerentanan itu khusus kepada pengedaran Go-Ethereum". [[blockscout]], Ethercluster dan [[expedition-explorer]] kekal pada rantaian yang betul, dan satu kemas kini pada hantaran itu menyatakan rangkaian "pulih dalam 48 jam sejak eksploit Geth dilancarkan" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). Pengeluaran harian jatuh kepada 20.3k ETC, terendah dalam dua bulan ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
