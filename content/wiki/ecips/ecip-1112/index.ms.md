---
title: Sovereignty Vault
summary: Mentakrifkan Sovereignty Vault, alamat kekal yang akan menerima hasil yuran asas ETC di bawah ECIP-1111, dilancarkan sebagai proksi boleh naik taraf OpenZeppelin yang standard.
aliases: [ECIP-1112]
translation: machine
---

[[cody-burns]] dan [[chris-mercer]] mencipta ECIP-1112 pada 2025-07-04. Pengumuman 2025-07-04 menyenaraikannya sebagai "Olympia Treasury Contract", dan teks semasa menamakannya Sovereignty Vault.

Alamat itu ditetapkan dalam konfigurasi rantaian klien oleh fork yang mengaktifkan [[ecip-1111]], manakala logik di sebaliknya kekal boleh dinaik taraf. ECIP ini mewajibkan `TransparentUpgradeableProxy` OpenZeppelin yang tidak diubah suai, yang kuasa naik tarafnya ditetapkan semasa pembinaan dan tidak boleh dipindahkan. Setiap pelaksanaan mesti mengambil nilai yang boleh dibelanjakan daripada baki akaun itu sendiri, kerana pengkreditan pada lapisan konsensus tidak menjalankan sebarang kod kontrak dan tidak akan mengemas kini pembilang dalaman.

Kontrak itu mesti dilancarkan dan boleh diperiksa, dengan alamat, sumber yang disahkan dan jadual peranannya diterbitkan, sebelum blok pengaktifan dijadualkan. ECIP-1112 tidak menambah peraturan konsensusnya sendiri. Tadbir urus baki itu diserahkan kepada ECIP lain, seperti [[ecip-1113]] dan [[ecip-1114]]. Ia berstatus Draft.
