---
title: การอัปเกรด Aztlán ถูกยกเลิก
summary: เมื่อ 2020-02-26 คอลของนักพัฒนาหลักเห็นพ้องให้ปฏิเสธ Aztlán พร้อมตัวแก้ไข Phoenix และแพตช์สำหรับ testnet หลังปัญหาจาก EIP-2200 ทำให้ testnet ทั้งสองพัง และให้เขียน Phoenix ขึ้นใหม่ตั้งแต่ต้น
caption: บั๊ก EIP-2200 ล้ม Aztlán และ Phoenix เริ่มใหม่
translation: machine
---

Aztlán ([[ecip-1061]]) นำ EIP-2200 เข้าสู่ ETC โดยไม่มี EIP-1884 และเปิดใช้บน testnet [[mordor|Mordor]] และ [[kotti|Kotti]] จากนั้นการแก้ไขก็ซ้อนทับกันไปเรื่อย ๆ เมื่อ 2020-02-20 [[meowsbits]] ลำดับเหตุการณ์ไว้ว่า [[ecip-1078]] เปลี่ยน EIP-2200 เป็น EIP-1283 กับ EIP-1706 Greg เห็นว่า go-ethereum, Multi-Geth และ Parity นำ EIP-2200 ไปใช้ผิด จึงมีการแพตช์ไคลเอนต์ แต่การแก้ไขนั้น "จะทำให้ Kotti และ Mordor พัง" [[ecip-1086]] จึงเสนอข้อยกเว้นให้ testnet ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37))

> ตอนนี้จึงไม่มีใครรู้แน่ชัดจริง ๆ ว่า EIP2200 ควรจะทำอะไรกันแน่

เมื่อ 2020-02-21 [[talha-cross]] เปิด pull request ให้ปฏิเสธทั้งสามฉบับ "เนื่องจากความกังวลด้านความปลอดภัยและเสถียรภาพ และเพื่อเดินหน้าเขียนข้อเสนอ phoenix ขึ้นใหม่ตั้งแต่ต้น" ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)) คอลประชุมกันบน Discord เมื่อ 13:00 UTC ของ 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)) บันทึกการประชุมระบุว่ามี "ความเห็นพ้องโดยทั่วไปให้ปฏิเสธ aztlan (1061), phoenix fix (1078) และ testnet fix (1086)" มีฉันทามติคร่าว ๆ ให้เลื่อน [[ecip-1088]] เข้าสู่สถานะ last call และให้ testnet "ย้อนกลับไปใช้เชน agharta" ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)) [[yaz-khoury]] merge การปฏิเสธเมื่อ 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)) ต่อมา fork [[phoenix]] ฉบับใหม่ถูกกำหนดไว้ที่บล็อก 10,500,839 บน mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298))
