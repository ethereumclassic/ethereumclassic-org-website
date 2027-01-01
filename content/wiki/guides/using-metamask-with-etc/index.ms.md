---
title: Menggunakan MetaMask dengan ETC
summary: Cara menambah rangkaian Ethereum Classic (chain ID 61) ke MetaMask melalui Chainlist atau entri rangkaian tersuai, kemudian memegang ETC dan menggunakan aplikasi ETC.
translation: machine
---

Dalam MetaMask, buka Rangkaian dan tambah rangkaian tersuai. Pilih RPC mainnet yang berfungsi daripada senarai dan semak butiran sebelum menyimpan. Tangkapan skrin di bawah dari tahun 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (pilihan): `ETC`
- Block Explorer URL (pilihan): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Artikel ini [dicipta oleh Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Untuk lebih banyak tutorial, teori dan konsep mata wang kripto Ethereum Classic, sila lawati [etherplan.com](https://etherplan.com).

## Langkah 1: Log Masuk ke MetaMask

Langkah pertama ialah log masuk untuk membuka kunci MetaMask anda.

![Langkah 1](./01.png)

## Langkah 2: Lihat Skrin Awal

Anda akan melihat skrin awal biasa anda. Dalam kes ini, rangkaian lalai ialah Ethereum (ETH) dan akaun anda akan dipaparkan seperti biasa. Apabila anda menggunakan rangkaian lain, rangkaian itu akan dipaparkan sebagai lalai apabila anda membuka kunci MetaMask jika ia yang terakhir digunakan.

Dalam kes saya, ia menunjukkan Ethereum sebagai rangkaian awal, dan saya mempunyai baki sifar dalam akaun ETH saya `0x48c1...EfF3`.

![Langkah 2](./02.png)

## Langkah 3: Buka Menu Lungsur Rangkaian

Langkah seterusnya ialah membuka menu lungsur rangkaian. Anda boleh melakukannya dengan mengklik bar tempat anda melihat rangkaian lalai.

Seperti yang boleh dilihat di atas, senarai rangkaian lalai ialah mainnet Ethereum dan testnetnya yang paling popular.

"Local Host 8545" ialah sambungan ke nod Ethereum jika anda menjalankannya di mesin anda.

"Custom RPC" ialah pilihan untuk menambah rangkaian tersuai, dalam kes ini ETC.

"RPC" bermaksud "remote procedure call", iaitu istilah untuk protokol yang digunakan mesin supaya program boleh memanggil program lain di mesin jauh.

![Langkah 3](./03.png)

## Langkah 4: Pilih Custom RPC

Jadi, langkah seterusnya ialah mengklik "Custom RPC".

![Langkah 4](./04.png)

## Langkah 5: Lihat Borang Rangkaian Baharu

Selepas memilih "Custom RPC", anda akan melihat borang untuk menambah rangkaian. Ia mempunyai mesej keselamatan di bahagian atas dan lima pilihan dengan medan kosong untuk memasukkan rangkaian baharu yang ingin anda gunakan:

- Network Name: Nama rangkaian yang ingin anda tambah.
- New RPC URL: URL untuk RPC rangkaian yang ingin anda tambah.
- Chain ID: ID untuk menghantar dan mengarahkan transaksi ke rangkaian yang ingin anda tambah.
- Currency Symbol (pilihan): Simbol mata wang rangkaian yang ingin anda tambah. Contohnya, "ETH" ialah simbol untuk Ethereum, dan "ETC" ialah simbol untuk Ethereum Classic.
- Block Explorer URL (pilihan): MetaMask mempunyai pautan ke blockchain explorer bagi setiap rangkaian untuk menyemak sejarah akaun, transaksi baharu yang dihantar dan baki di dalamnya, jadi di sini anda akan menambah block explorer untuk rangkaian yang ingin anda tambah.

![Langkah 5](./05.png)

## Langkah 6: Masukkan Maklumat Rangkaian Ethereum Classic

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (pilihan): `ETC`
- Block Explorer URL (pilihan): `https://etc.blockscout.com`

## Langkah 7: Lihat Ethereum Classic dalam Menu Lungsur Rangkaian

Sebaik sahaja ETC ditambah, anda akan melihat dalam menu lungsur rangkaian bahawa ia telah ditambah ke senarai rangkaian.

![Langkah 7](./07.png)

## Langkah 8: Anda Boleh Melihat Akaun yang Sama tetapi di ETC

Jika anda pergi ke akaun anda, anda akan perasan bahawa ia sama dengan akaun ETH anda. Dalam kes saya, ia akaun `0x48c1...EfF3` yang sama.

Ini kerana kedua-dua ETH dan ETC menggunakan format akaun yang sama, jadi akaun di Ethereum juga boleh digunakan di Ethereum Classic.

Malah, anda mungkin ingat bahawa saya mempunyai baki sifar dalam akaun ETH saya, tetapi kini baki 1 ETC boleh dilihat dalam akaun yang sama, tetapi di Ethereum Classic. Ini kerana saya menghantar 1 ETC ke akaun ini di rangkaian Ethereum Classic untuk demonstrasi ini.

Perhatikan juga bahawa rangkaian ETC kini dipaparkan di bar rangkaian, dan simbol "ETC" kini digunakan untuk menunjukkan baki.

![Langkah 8](./08.png)

## Langkah 9: Anda Boleh Kembali ke Ethereum dengan Akaun yang Sama

Jadi, oleh sebab kedua-dua rangkaian menggunakan format akaun yang sama, anda boleh kembali ke mainnet Ethereum dan anda akan dapat melihat akaun ETH anda dengan nombor yang sama sekali lagi.

![Langkah 9](./09.png)

## Langkah 10: Anda Boleh Kembali ke Ethereum Classic dengan Akaun yang Sama

Untuk menggunakan rangkaian ETC, pilih sahaja Ethereum Classic sekali lagi dalam menu lungsur rangkaian, dan anda akan melihat baki ETC anda semula.

![Langkah 10](./10.png)

//

Semoga anda berjaya melabur dalam dan menggunakan ETC!


**Code is Law**

## Butiran Rangkaian Semasa

Tangkapan skrin di atas bertarikh Mac 2021 dan menu MetaMask telah berubah sejak itu. Halaman sokongan MetaMask kini menerangkan dua cara. Satu ialah "Add a custom network" di bawah Networks. Satu lagi ialah menyambungkan dompet di Chainlist dan mengklik "Add Chain". MetaMask menyatakan bahawa ia tidak menyelenggara data Chainlist, jadi semak butirannya sebelum meluluskan. Entri Ethereum Classic di Chainlist menggunakan chain ID 61 (0x3d) dan simbol ETC, dan menyenaraikan https://etc.blockscout.com sebagai explorer Blockscout. Alamat lama blockscout.com/etc/mainnet daripada langkah 6 telah berpindah ke sana. Rangkaian yang ditambah pada sambungan pelayar tidak disegerakkan ke MetaMask Mobile, jadi tambah ETC pada setiap peranti.
