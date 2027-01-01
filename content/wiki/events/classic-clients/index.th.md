---
title: Geth และ Parity ออกบิลด์สำหรับ ETC
summary: เมื่อ 2016-07-27 ฟอร์กของ go-ethereum โดย ethereumproject ได้ออก Ethereum Classic 1.4.10 ที่ถอดโค้ด DAO ออก และเมื่อ 2016-07-31 Parity 1.2.3 ได้แก้เสถียรภาพเครือข่ายของทั้งสองเชน
caption: Geth 1.4.10 สำหรับ ETC ออกแล้ว ตามด้วย Parity 1.2.3
translation: machine
---

เมื่อ 19:41 UTC ของ 2016-07-27 ฟอร์กของ go-ethereum โดย ethereumproject เผยแพร่ Ethereum Classic 1.4.10 แท็ก `6aaf5f3` ซึ่งเป็น "บิลด์ของ Geth 1.4.10 สำหรับเครือข่าย Ethereum Classic โดยเฉพาะ" บิลด์นี้ "ถอดโค้ด DAO ออกทั้งหมด" และไม่ต้องใช้แฟล็กเพิ่มเติม มันกันตัวเองออกจากเชน fork โดยเพิ่มแฮชแรกที่แตกต่างกันลงในแมป BadHash และมีอาสาสมัครสี่คนรัน bootnode ให้ กระเป๋าเงิน Classic Mist จะตามมาภายหลัง ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3))

Ethcore ([[parity-technologies]]) ได้ปล่อย [[dao-fork]] แบบเปิดใช้เป็นค่าเริ่มต้นใน Parity 1.2.2 ไปแล้วเมื่อ 2016-07-16 ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)) CoinDesk รายงานเมื่อ 2016-07-24 ว่า Gavin Wood กล่าวบน Twitter ว่า Ethcore กำลังพัฒนา Parity เวอร์ชันที่จะรองรับ Ethereum Classic ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)) Parity 1.2.3 ตามมาเมื่อ 2016-07-31 ในฐานะรีลีสแพตช์ที่ "แก้ปัญหาเสถียรภาพเครือข่ายทั้งบนเชน Ethereum HF และ Ethereum classic" และเปลี่ยน tracing API ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3))
