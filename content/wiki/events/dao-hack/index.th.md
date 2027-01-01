---
title: The DAO ถูกดูดเงินออก
summary: บั๊ก reentrancy เปิดช่องให้ผู้โจมตีย้าย ETH ราว 3.6 ล้านออกจาก The DAO ไปยัง child DAO
aliases: [การแฮ็ก The DAO]
caption: บั๊ก reentrancy ทำให้ ETH (และ ETC) ราว 3.6 ล้านถูกย้ายออกจาก The DAO
location: ออนไลน์
translation: machine
---

เมื่อวันที่ 2016-06-17 เริ่มตั้งแต่บล็อก 1718497 ผู้โจมตีได้เรียกฟังก์ชัน split ของ The DAO ซ้ำแบบเวียนเกิดจากภายในตัวมันเอง และเก็บ ether ได้หลายต่อหลายครั้งในแต่ละธุรกรรม ETH ราว 3.6 ล้าน หรือประมาณหนึ่งในสามของ ether ทั้งหมดใน The DAO ถูกย้ายไปยัง child DAO ที่ `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO))

กฎของ child DAO ล็อกเงินไว้ราว 27 วัน โพสต์ของ Ethereum Foundation ในวันเดียวกันเสนอให้ทำ soft fork เพื่อสกัดการถอนเงิน "with NO ROLLBACK" (โดยไม่มีการย้อนกลับ) ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)) แต่ช่องโหว่ denial of service ทำให้ soft fork นั้นล่มไป Foundation จึงออก hard fork แทน คือ [[dao-fork]] ที่บล็อก 1,920,000 เมื่อวันที่ 2016-07-20 เชนที่ไม่ยอมรับ fork นี้ได้ดำเนินต่อไปในชื่อ Ethereum Classic
