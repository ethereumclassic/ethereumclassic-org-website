---
title: Antminer E3 Tersingkir daripada ETC apabila DAG Membesar
summary: Mulai 2020-02-21, apabila ETC mencapai epoch Ethash 328 dengan DAG kira-kira 3.56 GB, Antminer E3 4 GB keluaran Bitmain jatuh daripada kira-kira 180 MH/s kepada 30 MH/s di ETC sehingga ada firmware baharu pada 2020-03-17.
caption: DAG membesar melebihi memori 4 GB Antminer E3.
translation: machine
---

[[2miners]] mula menerima laporan tentang rig [[antminer-e3|Antminer E3]] yang perlahan di pool ETCnya pada hari Jumaat 2020-02-21. Mesin itu berkadar 180 MH/s, tetapi pengguna melihat 30 MH/s, dan "semua pool Ethereum Classic (ETC) di dunia melaporkan penurunan hashrate yang sama" manakala perlombongan ETH tidak terjejas. ETC berada pada epoch 328 dan ETH pada 318. Sokongan Bitmain menjawab bahawa "pelombong E3 ialah kad video 4G" dan "kapasiti DDRnya sudah sampai ke had atas" ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Dengan 30,000 blok bagi satu epoch, epoch 328 bermula pada blok 9,840,000, yang dilombong pada 2020-02-21 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek menganggarkan DAG ETC sebanyak 3.56 GB, berbanding 3.48 GB di Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] mengeluarkan firmware baharu pada 2020-03-17, dan 2Miners mengujinya dan mendapati E3 boleh melombong ETC semula ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph melaporkan bahawa satu hantaran blog Bitmain bertarikh 2020-03-30 menyatakan firmware itu meluaskan penggunaan memori DDR dan memberikan E3 anggaran ketinggian blok terakhir 11,400,000, lalu mengekalkannya di Ether sehingga kira-kira Oktober 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

Pada September 2020, [[ecip-1099]] mencadangkan agar panjang epoch digandakan daripada 30,000 kepada 60,000 blok kerana "GPU 4GB semakin menjadi usang". Ia menetapkan pengaktifan mainnet pada blok 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), iaitu naik taraf [[thanos]].
