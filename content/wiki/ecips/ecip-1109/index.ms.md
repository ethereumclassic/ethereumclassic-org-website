---
title: Naik Taraf EVM dan Protokol Spiral
summary: Meta ECIP bagi hard fork Spiral, yang membawa perubahan EVM Shanghai seperti PUSH0 ke ETC pada blok 19,250,000 pada 2024-02-05.
aliases: [ECIP-1109]
translation: machine
---

Christos Ziogas, [[diego-ll]] dan [[meowsbits]] daripada [[etc-cooperative]] mencipta ECIP-1109 pada 2023-05-10. Ia menerima pakai empat EIP daripada naik taraf [[shanghai]] Ethereum. EIP tersebut ialah EIP-3651 (COINBASE panas), EIP-3855 (opcode PUSH0), EIP-3860 (had saiz dan meter gas untuk initcode) dan EIP-6049 (notis penamatan bagi SELFDESTRUCT).

Ia tidak memasukkan EIP-4399 (PREVRANDAO) dan EIP-4895 (pengeluaran daripada beacon chain), yang bergantung pada proof of stake. Di ETC, opcode 0x44 terus mengembalikan kesukaran blok.

Mordor mengaktifkan perubahan itu pada blok 9,957,000 pada November 2023. Mainnet menyusul pada blok 19,250,000 pada 2024-02-05 01:37 UTC, dengan [[core-geth]] v1.12.17 sebagai keluaran yang membawa sokongan. MESS dimatikan pada blok yang sama di bawah [[ecip-1110]]. ECIP ini berstatus Final.
