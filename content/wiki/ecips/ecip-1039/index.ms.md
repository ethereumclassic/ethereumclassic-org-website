---
title: Spesifikasi pembundaran dasar monetari
summary: Menetapkan cara klien membundarkan ganjaran blok dan uncle ECIP-1017 mulai Era 2, supaya setiap klien membayar jumlah yang sama dan rantaian tidak berpecah.
aliases: [ECIP-1039]
translation: machine
---

meowsbits daripada ETCDEV menulis ECIP-1039 pada November 2017, selepas pasukan klien mendapati bahawa teks dasar monetari [[ecip-1017]] boleh ditafsirkan dengan lebih daripada satu cara ([isu go-ethereum 352](https://github.com/ethereumproject/go-ethereum/issues/352), [isu Parity 6523](https://github.com/paritytech/parity/issues/6523)).

Peraturan itu membundarkan ke bawah ganjaran blok era sekali sahaja, sebagai `eraBlockReward * 4^era / 5^era`, dan bukan membundarkan selepas setiap era. Ganjaran kemasukan uncle ialah 1/32 daripada ganjaran pemenang yang sudah dibundarkan, dibundarkan bagi setiap uncle. Teks itu menunjukkan bahawa pembundaran secara berulang akan mula memberikan hasil berbeza pada era 22.

Ia terpakai mulai Era 2, yang bermula pada blok 5,000,000 dengan naik taraf [[gotham]] pada 2017-12-11. Statusnya ialah Final.
