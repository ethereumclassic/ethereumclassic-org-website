---
title: MESS Dihidupkan
summary: Nod Core-Geth di mainnet ETC mula menggunakan MESS (ECBP-1100) pada blok 11,380,000, peraturan klien yang menahan reorg dalam selepas serangan Ogos 2020.
caption: Klien menahan reorg dalam selepas 2020.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) ditetapkan dalam [[ecip-1100]], yang dicipta pada 2020-09-09. Ia ialah peraturan di pihak klien, bukan hard fork. Nod meminta segmen rantaian yang bersaing mempunyai jumlah kesukaran yang lebih tinggi daripada miliknya sendiri, mengikut nisbah yang meningkat dengan masa sejak nenek moyang bersama, daripada kira-kira 1 bagi mini-fork yang pendek hingga 31 kali bagi segmen yang berusia kira-kira tujuh jam. Blok yang ditolak disimpan sebagai rantaian sisi, jadi rantaian yang lebih berat masih boleh menang kemudian.

[[core-geth]] menghidupkannya pada blok 11,380,000, dilombong pada 2020-10-11 06:42 UTC, selepas diuji di Mordor mulai blok 2,380,000. Peraturan ini menyusuli tiga serangan 51% pada Ogos 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] mematikan MESS secara lalai pada blok 19,250,000, blok yang sama dengan naik taraf [[spiral]] pada 2024.
