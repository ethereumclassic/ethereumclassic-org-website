---
title: การอัปเกรด EVM และโปรโตคอล Phoenix
summary: hard fork Phoenix ซึ่งนำการเปลี่ยนแปลง EVM ของ Istanbul ทั้งหมดมาสู่ ETC ที่บล็อก 10,500,839 ในปี 2020
translation: machine
---

ECIP-1088 เขียนโดยบรรณาธิการ ECIP ที่รู้จักกันในชื่อ q9f เมื่อ 2020-02-24 สองวันก่อนคอลนักพัฒนาหลักซึ่งมีวาระเสนอให้ทำ fork ใหม่ที่สะอาดแทนการแก้ไข Aztlán ([[ecip-1078]], [[ecip-1086]]) เปิดใช้ EIP-152, EIP-1108, EIP-1344, EIP-1884, EIP-2028 และ EIP-2200 ซึ่งเป็นชุดเดียวกับ Istanbul ของ Ethereum บล็อกเปิดใช้คือ 999,983 บน [[mordor]], 2,200,013 บน [[kotti]] และ 10,500,839 บน mainnet ซึ่งเป็นบล็อกบน mainnet เดียวกับ Aztlán ([[ecip-1061]])

Core-Geth และ Hyperledger Besu นำไปพัฒนา ECIP นี้ยังยุติการสนับสนุนจากชุมชนสำหรับไคลเอนต์ Geth Classic และ testnet [[morden|Morden]] ด้วย ดูหน้า fork [[phoenix]]
