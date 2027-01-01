---
title: การโจมตี DoS ช่วง Shanghai ลามมาถึง ETC
summary: ตั้งแต่ 2016-09-22 ธุรกรรมสแปมที่อาศัย opcode ราคาต่ำเกินจริงอย่าง EXTCODESIZE ทำให้ Ethereum และต่อมา ETC ช้าลง จนกระทั่ง ETC ปรับราคา opcode เหล่านั้นใน hard fork ครั้งแรกของตนเมื่อ 2016-10-25
caption: สแปมบน opcode ราคาถูกทำให้โหนดบนทั้งสองเชนชะงัก
translation: machine
---

เมื่อ 2016-09-22 [[jeffrey-wilcke]] จาก Ethereum Foundation บอกนักขุดว่า "เครือข่ายกำลังถูกโจมตี" ธุรกรรมที่ใช้โจมตีเรียก opcode EXTCODESIZE ราว 50,000 ครั้งต่อบล็อก opcode นี้ใช้ gas น้อยแต่บังคับให้โหนดอ่านสถานะจากดิสก์ บางบล็อกจึงใช้เวลาประมวลผลนาน ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)) [[christian-seberino]] เขียนว่าการโจมตีเริ่มขึ้นราวช่วงงานประชุมนักพัฒนาที่เซี่ยงไฮ้และดำเนินต่อไปหลายสัปดาห์ โดยใช้คำสั่งที่ตั้งราคาต่ำเกินจริง เช่น EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL และ SUICIDE และในที่สุด ETC ก็ถูกโจมตีแบบเดียวกัน ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service))

[[arvicco]] เขียนเมื่อ 2016-10-17 ว่าในสัปดาห์ที่ผ่านมาทั้งสองเครือข่ายถูกทำให้ "แทบใช้งานไม่ได้" การซิงก์ช้าลงและหยุดชะงัก ธุรกรรมที่ถูกต้องต้องรอนานกว่าจะได้เข้าบล็อก และ full node ของ Parity กับ Geth ก็ล่ม การแก้ที่ไคลเอนต์ "ช่วยได้แค่ระดับหนึ่ง" ETC จึงต้องทำ hard fork เพื่อปรับราคาคำสั่งเหล่านั้น ส่วน Ethereum เลือกบล็อก 2,463,000 สำหรับ fork ของตน คือ [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))

fork ของ ETC คือ [[gas-reprice]] มีผลที่บล็อก 2,500,000 ซึ่งถูกขุดเมื่อ 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)) บล็อกของโครงการรายงานว่าไม่เกิดการแยกเครือข่าย ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))
