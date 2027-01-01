---
title: The DAO Dikuras
summary: Pepijat reentrancy membolehkan seorang penyerang memindahkan kira-kira 3.6 juta ETH keluar dari The DAO ke DAO anak.
aliases: [Penggodaman The DAO]
caption: Pepijat reentrancy memindahkan kira-kira 3.6 juta ETH (dan ETC) keluar dari The DAO.
location: Dalam talian
translation: machine
---

Pada 2016-06-17, bermula pada blok 1718497, seorang penyerang memanggil fungsi pemisahan The DAO secara rekursif dari dalam fungsi itu sendiri dan mengutip ether berulang kali dalam setiap transaksi. Kira-kira 3.6 juta ETH, lebih kurang satu pertiga daripada ether dalam The DAO, berpindah ke DAO anak di `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Peraturan DAO anak itu mengunci dana selama kira-kira 27 hari. Hantaran Ethereum Foundation pada hari yang sama mencadangkan soft fork untuk menyekat pengeluaran, "with NO ROLLBACK" ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Kelemahan denial of service menggagalkan soft fork itu, lalu Foundation mengeluarkan hard fork sebagai ganti, iaitu [[dao-fork]] pada blok 1,920,000 pada 2016-07-20. Rantaian yang tidak menerima pakainya diteruskan sebagai Ethereum Classic.
