---
title: โปรโตคอลฉันทามติแบบ proof-of-authority ของ Clique
summary: ฉันทามติแบบ proof-of-authority ของ Clique ซึ่งรับมาจาก EIP-225 ของ Ethereum ในปี 2019 สำหรับ testnet Kotti ของ ETC ที่ใช้ร่วมกันหลายไคลเอนต์
translation: machine
---

Péter Szilágyi เขียน Clique สำหรับ go-ethereum ในรูป [EIP-225](https://github.com/ethereum/EIPs/issues/225) หลังการโจมตีด้วยสแปมบน Ropsten ซึ่งเป็น testnet แบบ proof-of-work ของ Ethereum ในปี 2017 ผู้ลงนามที่ได้รับอนุญาตผลัดกันปิดผนึกบล็อก และผู้ลงนามโหวตรับหรือถอดผู้ลงนามรายอื่นโดยใช้ฟิลด์ส่วนหัวที่มีอยู่แล้ว ไคลเอนต์จึงเพิ่มความสามารถนี้ได้ด้วยโค้ดเพียงเล็กน้อย

[[talha-cross]] เปิด [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) เมื่อ 2019-01-07 เพื่อรับมาเป็น ECIP-1048 "in preparation of the Kotti cross-client proof-of-authority testnet" (เพื่อเตรียม testnet Kotti แบบ proof-of-authority ที่ใช้ร่วมกันหลายไคลเอนต์) ถูก merge เมื่อ 2019-01-14 และมีสถานะ Final testnet [[kotti|Kotti]] ทำงานบนฉันทามตินี้
