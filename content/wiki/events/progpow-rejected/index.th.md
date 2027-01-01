---
title: ETC ปฏิเสธ ProgPoW
summary: คอลของนักพัฒนาหลักเมื่อ 2019-11-21 ได้ฉันทามติคร่าว ๆ ให้ปฏิเสธ ECIP-1070 ProgPoW ส่วนข้อเสนอ Keccak-256 คือ ECIP-1049 ยังไม่ได้ข้อสรุป
caption: นักพัฒนาหลักปฏิเสธ ProgPoW และยังเปิดทางไว้ให้ Keccak
translation: machine
---

คอลนี้จัดบน Discord ของ ETC เวลา 13:00 UTC ของ 2019-11-21 เพื่อพิจารณาสามทางเลือก คือ [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW) และการใช้ Ethash ต่อไป ตามบันทึกการประชุม [[yaz-khoury]] กล่าวว่า "เราควรส่งสัญญาณที่ชัดเจนไปยัง ETH และปฏิเสธมัน" Greg กล่าวว่า "ไคลเอนต์ต้นน้ำมีมันแล้ว อย่างน้อยเราจึงควรพิจารณา" Alex กล่าวว่า ProgPoW "ต้องปรับแก้อยู่ตลอด เป็นช่องโหว่ด้านความปลอดภัยขนาดมหึมา" และ [[wei-tang|Wei]] ขอให้มี "กระบวนการที่เปิดกว้างเพื่ออนุญาตให้ใช้ได้ในอนาคต" ผลสรุปคือ "มีฉันทามติคร่าว ๆ ให้ปฏิเสธ แต่เปิดโอกาสให้นำกลับมาเป็นร่างได้หากมีคนผลักดัน" ส่วน Keccak-256 บันทึกระบุว่า "ยังไม่มีข้อสรุป" ([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174))

pull request ของ Khoury ที่เปลี่ยนสถานะ ECIP-1070 เป็น Rejected ถูก merge ในวันเดียวกันเวลา 17:13 UTC ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)) AMBCrypto อ้างถึงบทความบล็อกก่อนหน้าที่ [[bob-summerwill]] หยิบยกเรื่อง "คดีความที่อาจเกิดขึ้นในอนาคต" เพราะนักพัฒนานิรนามเบื้องหลัง IfDefElse ไม่ยอมลงนามในข้อตกลงอนุญาตสิทธิ์ของผู้ร่วมพัฒนา Terry Culver ซีอีโอของ [[etc-labs]] บอก AMBCrypto ทางอีเมลว่า "ETC ไม่ได้พิจารณาเปลี่ยนอัลกอริทึมการขุด" ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/))
