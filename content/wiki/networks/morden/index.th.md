---
title: Morden Classic Testnet
summary: testnet แบบ Proof of Work ตัวแรกของ Ethereum จากปี 2015 ซึ่งฝั่ง Classic ยังรันต่อในชื่อ Morden Classic และชุมชนเลิกสนับสนุนพร้อมการอัปเกรด Phoenix ในปี 2020
translation: machine
---

Morden เป็น testnet แบบ Proof of Work ที่เปิดตัวพร้อม Ethereum ในปี 2015 และขุดด้วย Ethash [โพสต์เปิดตัว Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) บันทึกประวัติของมันไว้สั้น ๆ

> 2015 Genesis พร้อม Ethereum, Proof-of-Work แบบ Ethash, ปี 2016 มีปัญหากับ Starting Nonce `2**20`, ปี 2017 Ethereum Foundation ทิ้งมัน, ปี 2017 Morden Classic

หลัง Ethereum Foundation ทิ้งไป ไคลเอนต์ของ Ethereum Classic ยังรันต่อในชื่อ Morden Classic โดยใช้ chain ID 62, network ID 2 และเหรียญชื่อ Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)) Geth Classic รันด้วยคำสั่ง `geth --testnet` และ Parity Ethereum ด้วย `parity --chain morden` ส่วน Multi-Geth ไม่เคยรองรับ ([eth-classic/morden](https://github.com/eth-classic/morden))

การอัปเกรดของ ETC รันบน Morden ก่อนขึ้น mainnet [[atlantis]] เปิดใช้ที่บล็อก 4,729,274 ในเดือนกรกฎาคม 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) และ [[agharta]] ที่บล็อก 5,000,381 เมื่อ 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056))

การเปิดตัว [[mordor]] เมื่อ 2019-10-04 มีจุดประสงค์เพื่อแทนที่มัน จากนั้น [[ecip-1088]] ซึ่งคือการอัปเกรด [[phoenix]] ก็ยุติการสนับสนุน

> ทั้งไคลเอนต์ Geth Classic และ testnet Morden จะไม่ได้รับการสนับสนุนจากชุมชนอีกต่อไป และจะไม่ได้รับการอัปเกรด _Phoenix_

ในเดือนตุลาคม 2021 มีการเผยแพร่ bootnode สองตัวสำหรับผู้ที่ต้องการเก็บเชนนี้เป็นคลังถาวร README ระบุว่า OpenEthereum v3.2.6, Parity Ethereum v2.7.2 และ Classic Geth v6.1.12 เป็นไคลเอนต์ที่ยังรู้จักการตั้งค่าล่าสุดของเชน และชี้ว่า starting nonce ที่ไม่ใช่ศูนย์ทำให้ Geth, Multi-Geth และ Core-Geth ซิงก์เชนนี้ไม่ได้ ([eth-classic/morden](https://github.com/eth-classic/morden))
