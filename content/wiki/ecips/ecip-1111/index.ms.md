---
title: Pasaran dan Pengalihan Yuran Asas
summary: ECIP teras Olympia. Ia akan mengaktifkan EIP-1559 dan EIP-3198 di ETC serta mengkreditkan yuran asas ke alamat peti simpanan tetap dan bukan membakarnya.
aliases: [ECIP-1111]
translation: machine
---

[[cody-burns]] dan [[chris-mercer]] mencipta ECIP-1111 pada 2025-07-04 sebagai yang pertama antara ECIP Olympia. Blog ETC membukanya untuk semakan komuniti pada hari yang sama.

ECIP ini menerima pakai pasaran yuran EIP-1559 dan opcode BASEFEE (0x48) daripada naik taraf [[london]] Ethereum. Sedangkan Ethereum membakar yuran asas, ECIP-1111 mengkreditkannya ke alamat `SOVEREIGNTY_VAULT` yang disimpan dalam konfigurasi rantaian setiap klien, jadi menukar alamat itu memerlukan satu lagi hard fork. Pengkreditan berlaku di dalam peralihan keadaan setiap transaksi sebagai penulisan baki secara terus, dan tiada kod kontrak dijalankan. Ganjaran blok di bawah [[ecip-1017]] dan tip yuran keutamaan kepada pelombong tidak berubah.

Yuran asas bermula pada 1 gwei pada blok fork, dan satu paras minimum kekal yang berasingan sebanyak 1 gwei terpakai pada setiap blok selepasnya. Akaun peti simpanan itu sendiri ditetapkan dalam [[ecip-1112]]. Alternatif yang menyalurkan yuran asas kepada pelombong ialah [[ecip-1116]] dan [[ecip-1120]]. Blok pengaktifan bagi Mordor dan mainnet ialah TBD, dan ECIP ini berstatus Draft.
