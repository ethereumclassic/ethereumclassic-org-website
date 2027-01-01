---
summary: ไคลเอนต์ ETC ภาษา Go โดย Diego LL ซึ่งติดตาม go-ethereum ต้นทาง และเพิ่มการรองรับ ETC mainnet (--classic) กับ Mordor โดยตรง
translation: machine
---

Getc ย่อมาจาก Go Ethereum Classic เป็น fork ของ [go-ethereum](https://github.com/ethereum/go-ethereum) ที่ติดตามรีลีสปัจจุบันของต้นทางและเพิ่มกฎของ Ethereum Classic กับ Mordor โดยมี [[diego-ll]] เป็นผู้ดูแล เช่นเดียวกับ [[core-geth]] ซึ่งอิงจาก go-ethereum ที่เก่ากว่า ส่วนรีลีส Classic Geth ช่วงปี 2016 ถึง 2019 มาจาก fork อีกตัวหนึ่งที่เก่ากว่าและแยกกัน

เวอร์ชัน v1.17.12-etc.1 ออกเมื่อ 2026-12-23 สำหรับ Linux, macOS และ Windows ตั้งเป้า block gas limit ที่ 8 ล้านเมื่อขุด และเพิ่ม API `trace_` กฎฉันทามติไม่เปลี่ยนแปลง

ไคลเอนต์เปิดไดเรกทอรีข้อมูลที่ Core-Geth สร้างด้วยการตั้งค่าเริ่มต้นได้โดยไม่ต้องซิงก์ใหม่ แต่การเริ่มทำงานครั้งแรกจะเขียนทับการตั้งค่าที่เก็บไว้ ดังนั้นให้สำรองไดเรกทอรีก่อน กำหนด `--datadir` เพราะโฟลเดอร์เริ่มต้นเป็นโฟลเดอร์เดียวกับที่ Geth ทั่วไปใช้ กฎสำหรับ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) อยู่บน branch `forks/wasp` และยังไม่อยู่ในรีลีสใด [หน้า PQAI](/pqai/#geth-classic)มีคำสั่งต่าง ๆ
