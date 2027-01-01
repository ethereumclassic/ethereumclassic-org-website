---
title: Spiral
summary: PUSH0 をはじめとする Shanghai の EVM の変更を、ブロック 19,250,000 で取り入れた 2024 年の ETC のアップグレード。同じブロックで MESS が無効になりました。
caption: Shanghai の変更を導入。MESS はここで停止。
translation: machine
---

Spiral は、Ethereum との互換性を保つために、Ethereum の Shanghai アップグレードの機能を Ethereum Classic にもたらしました。

告知はこちらです。[Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/)。

Spiral は、Mordor でブロック 9,957,000 からテストした後、ブロック 19,250,000 で有効化されました。このブロックは 2024-02-05 01:37 UTC に採掘されました。[[ecip-1109]] には EIP-3651 (COINBASE のウォーム化)、EIP-3855 (PUSH0)、EIP-3860 (initcode の制限と計量)、EIP-6049 (SELFDESTRUCT の非推奨の告知) が含まれます。EIP-4399 は除外しているため ETC ではオペコード 0x44 が今もブロック難易度を返し、ETC にはバリデーターがいないため EIP-4895 も除外しています。[[ecip-1110]] は MESS を無効にするブロックを同じ番号に定めました。[[mess-off]] を参照してください。
