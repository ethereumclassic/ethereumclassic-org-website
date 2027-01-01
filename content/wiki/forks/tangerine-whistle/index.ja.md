---
title: Tangerine Whistle
summary: Ethereum が 2016年のスパム攻撃を受けて、IO 系のオペコードを値上げしました (EIP-150)。
caption: 2016 年のスパム攻撃を受けて IO 系オペコードのガス代を見直す。
translation: machine
---

Tangerine Whistle は、2016-10-18 に Ethereum のブロック 2,463,000 で有効化されました。その年の秋のサービス拒否攻撃を受けて、EIP-150 が SLOAD、BALANCE、EXTCODESIZE、CALL などの IO 負荷の高いオペコードのガスコストを引き上げました。

ETC は同じ変更を [[ecip-1015]] として取り入れました。この ECIP は、ブロック 2,463,000 で早期に切り替える案と、ブロック 2,500,000 でのハードフォークを比較検討しており、ネットワークは 2016-10-25 にブロック 2,500,000 で [[gas-reprice]] として有効化しました。
