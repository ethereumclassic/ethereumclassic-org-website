---
title: Clique プルーフ・オブ・オーソリティのコンセンサスプロトコル
summary: Ethereum の EIP-225 から取り入れた Clique プルーフ・オブ・オーソリティのコンセンサス。2019 年に、ETC の複数クライアント対応テストネット Kotti のために採用されました。
aliases: [ECIP-1048]
translation: machine
---

Clique は、2017 年に Ethereum のプルーフ・オブ・ワークのテストネット Ropsten がスパム攻撃を受けた後、Péter Szilágyi が go-ethereum 向けに [EIP-225](https://github.com/ethereum/EIPs/issues/225) として書いたものです。認可された署名者が順番にブロックを封印し、署名者の投票で他の署名者を加えたり外したりします。クライアントが少ないコードで追加できるように、既存のヘッダーフィールドを使います。

[[talha-cross]] は 2019-01-07 に、これを「Kotti の複数クライアント対応プルーフ・オブ・オーソリティテストネットの準備として」ECIP-1048 に採用する [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) を開きました。PR は 2019-01-14 にマージされ、ステータスは Final です。[[kotti|Kotti]] テストネットはこの仕様で動いています。
