---
title: Carbonvote กำหนดค่าเริ่มต้นของ Hard Fork
summary: การโหวตด้วยเหรียญผ่าน Carbonvote ซึ่งนับผลที่บล็อก 1,894,000 เมื่อ 2016-07-16 ได้ราว 3.96 ล้าน ETH สนับสนุน DAO hard fork และ 0.58 ล้าน ETH คัดค้าน และ Geth ตั้งให้ fork เป็นค่าเริ่มต้น
caption: การโหวตด้วยเหรียญทำให้ DAO fork เปิดเป็นค่าเริ่มต้น
translation: machine
---

เมื่อ 2016-07-15 [[jeffrey-wilcke]] เขียนบนบล็อกของ [[ethereum-foundation]] ว่า "จะใช้เครื่องมือของชุมชนอย่าง carbonvote เพื่อกำหนดตัวเลือก fork เริ่มต้นของ Geth" โดยนับคะแนนที่บล็อก 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)) fork จะเป็นไปตามข้อกำหนดของ Christoph Jentzsch ลงวันที่ 2016-07-14 ซึ่งย้าย ether ของ The DAO และ DAO ลูกเข้าสู่สัญญาสำหรับถอนเงินที่บล็อก 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)) ผู้ถือเหรียญลงคะแนนโดยส่งธุรกรรม 0 ETH ไปยังที่อยู่ YES หรือ NO และ ether ทั้งหมดในที่อยู่ผู้ส่งจะถูกนับ ([Carbonvote](http://www.carbonvote.com/))

บล็อก 1894000 ถูกขุดเมื่อ 06:20 UTC ของ 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)) Carbonvote แสดงผล 3,964,371 ETH สำหรับ YES และ 577,899 ETH สำหรับ NO ([Carbonvote](http://www.carbonvote.com/)) Wikipedia ระบุว่ามีผู้ออกมาใช้สิทธิ 5.5% ของอุปทาน 82,054,716 ETH โดย 87% เห็นด้วย และหนึ่งในสี่ของคะแนนเห็นด้วยมาจากที่อยู่เดียว ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)) Geth 1.4.10 ซึ่งออกเมื่อ 16:31 UTC ของวันเดียวกัน จะ "สนับสนุน fork เป็นค่าเริ่มต้นตามเสียงข้างมาก" ในกรณีที่ไม่ได้ตั้งตัวเลือกไว้ ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)) Parity 1.2.2 ตามมาเมื่อ 17:03 UTC โดย "เปิดใช้" hard fork "เป็นค่าเริ่มต้น" ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2))

โพสต์ก่อตั้งโครงการ ETC เรียกการโหวตนี้ว่าเป็นการโหวตที่ "ถูกซ่อนไว้อย่างแนบเนียนและเอนเอียงเข้าข้าง fork" และตีความผลว่ามีผู้ถือ 19% คัดค้าน ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)) fork เกิดขึ้นในอีกสี่วันต่อมาในชื่อ [[dao-fork]]
