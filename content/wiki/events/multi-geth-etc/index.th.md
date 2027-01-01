---
title: Multi-Geth เพิ่มการรองรับ Ethereum Classic
summary: เมื่อ 2018-04-02 ผู้พัฒนา multi-geth ซึ่งเป็นฟอร์กของ go-ethereum สำหรับหลายเครือข่าย ประกาศรองรับ Ethereum Classic ในระดับอัลฟา และรีลีส v1.8.4 ได้รวมความสามารถนี้ออกมาเมื่อ 2018-04-08
caption: ฟอร์กของ go-ethereum สำหรับหลายเครือข่ายเพิ่มการรองรับ ETC ระดับอัลฟา
translation: machine
---

เมื่อ 2018-04-02 บัญชี Reddit ชื่อ ellaismer บอก r/EthereumClassic ว่าทีมของตนซึ่งเป็น "นักพัฒนาเบื้องหลังโครงการบล็อกเชนอีกโครงการหนึ่ง" ได้สร้าง multi-geth ขึ้น เป็น "ไคลเอนต์ go-ethereum ที่ fork จากเวอร์ชันของ Ethereum Foundation มุ่งติดตามการเปลี่ยนแปลงจากต้นน้ำอย่างใกล้ชิด และรองรับเครือข่าย Ethereum หลายเครือข่าย" โพสต์ระบุว่า "เราเพิ่งเพิ่มการรองรับเครือข่าย Ethereum Classic ในระดับอัลฟา" ขณะนั้นการรองรับ ETC ยังไม่อยู่ในรีลีส ผู้ทดสอบจึงต้องบิลด์จากซอร์สโค้ดและรันด้วยแฟล็ก `--classic` ([Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/))

รีลีส v1.8.4 ตามมาเมื่อ 2018-04-08 และระบุว่ามี "การรองรับเครือข่าย Ethereum Classic ในขั้นทดลอง" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4)) README ของโครงการระบุชื่อ Code Shelter, [[godel-labs]] และ [[wei-tang]] เป็นผู้ดูแล ([GitHub](https://github.com/multi-geth/multi-geth))

เมื่อ 2020-03-05 [[etc-core]] เขียนว่าได้ดูแล Multi-Geth มา "ตลอดปีที่ผ่านมา" และขณะนี้ดูแล [[core-geth]] ซึ่งเป็น "ไคลเอนต์ที่กำลังแตกต่างออกไปจาก Multi-Geth" พร้อมขอว่า "ผู้ใช้ที่ใช้รีลีส Multi-Geth ของเรา โปรดย้ายไปใช้ Core-Geth" ([ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a)) ปัจจุบัน README ของ Multi-Geth ระบุว่าผู้ดูแล "ตัดสินใจอย่างยากลำบากที่จะเลิกรองรับ ETC" ([GitHub](https://github.com/multi-geth/multi-geth)) ดู [[openethereum-drops-etc]]
