---
title: Phoenix の EVM とプロトコルのアップグレード
summary: Phoenix ハードフォーク。2020 年にブロック 10,500,839 で、Istanbul の EVM の変更すべてを ETC に取り入れました。
aliases: [ECIP-1088]
translation: machine
---

ECIP-1088 は、q9f として知られる ECIP 編集者が 2020-02-24 に書きました。コア開発者コールの 2 日前で、そのコールの議題は Aztlán の修正 ([[ecip-1078]]、[[ecip-1086]]) に代えてまっさらなフォークを行うことを提案していました。この ECIP は、EIP-152、EIP-1108、EIP-1344、EIP-1884、EIP-2028、EIP-2200 を有効にします。Ethereum の Istanbul と同じ組み合わせです。有効化ブロックは [[mordor]] で 999,983、[[kotti]] で 2,200,013、メインネットで 10,500,839 で、メインネットは Aztlán ([[ecip-1061]]) と同じブロックでした。

Core-Geth と Hyperledger Besu がこれを実装しました。この ECIP は、Geth Classic クライアントと [[morden|Morden]] テストネットに対するコミュニティのサポートも終了しました。フォークのページ [[phoenix]] を参照してください。
