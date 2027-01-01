---
title: ปรับเทียบความยาว epoch
summary: Etchash เพิ่มความยาว epoch ของ Ethash เป็นสองเท่าเป็น 60,000 บล็อกเพื่อชะลอการเติบโตของ DAG เปิดใช้ใน fork Thanos ที่บล็อก 11,700,000
translation: machine
---

Luke Williams (iquidus) เขียน ECIP-1099 เมื่อ 2020-09-10 เพื่อใช้แทน [[ecip-1043]] DAG ของ Ethash โตขึ้นทุก 30,000 บล็อก และเมื่อปลายปี 2020 DAG มีขนาดเกือบ 4 GB ซึ่งอีกไม่นานจะทำให้ GPU ขนาด 4 GB หลุดออกจากเครือข่าย ECIP-1099 เพิ่มความยาว epoch เป็นสองเท่าเป็น 60,000 บล็อกโดยคงตาราง seed เดิมไว้ ซึ่งลดขนาด DAG และลดอัตราการเติบโตลงครึ่งหนึ่ง อัลกอริทึมที่ปรับแล้วนี้เรียกว่า Etchash

เปิดใช้ใน hard fork [[thanos]] ที่บล็อก 11,700,000 (epoch 390) เมื่อ 2020-11-28 และที่บล็อก 2,520,000 บน Mordor ส่วน Kotti ซึ่งเป็น testnet แบบ proof of authority ไม่ต้องเปลี่ยนแปลง Core-Geth และ Hyperledger Besu นำไปพัฒนา และไลบรารี go-etchash ของ ETC Labs กับ open-etc-pool รองรับสำหรับการขุด ECIP นี้มีสถานะ Final
