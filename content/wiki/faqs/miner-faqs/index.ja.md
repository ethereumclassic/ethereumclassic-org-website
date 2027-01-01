---
title: マイナー向け FAQ
summary: プルーフ・オブ・ワークのブロックチェーン Ethereum Classic をマイニングしたい人のためのよくある質問。
translation: machine
---

> ここで答えが見つからない場合は、ETC コミュニティの [Discord](/channels/) サーバーで質問してみてください。特に ETC Discord の `#trading` チャンネルが役に立つはずです。

マイナーの方や、ETC のマイニングの方法を知りたい方のためのページです。

## ETC のマイニングにはどんなハードウェアが必要? {#what-hardware-do-i-need-to-mine-etc}

Ethereum Classic のマイニングに使える主なハードウェアは GPU と ASIC の 2 種類で、それぞれに多くの選択肢があります。どれを使うか決めるための短いガイドは、[マイニングハードウェア](/mining-hardware-guide/)のセクションにあります。

## ETC のマイニングにはどんなソフトウェアを使える? {#what-software-can-i-use-to-mine-etc}

使っている OS に応じて、いくつもの選択肢があります。自分に合ったツールは[マイニングソフトウェア](/mining-software/)で探してください。「How to mine Ethereum Classic」で検索すれば、動画のチュートリアルもオンラインで見つかります。

## 以前は ETH をマイニングしていた。ETC に切り替えるには? {#switching-from-mining-eth}

Ethereum は 2022-09-15 の Merge でプルーフ・オブ・ワークのマイニングをやめました。ETC はエポックの長さを 2 倍にした Ethash の一種である Etchash (ECIP-1099、ブロック 11,700,000 から有効) を使っているので、同じ GPU と ASIC がそのまま使えます。切り替えは、マイナーの接続先を ETC に対応したプールに変えるだけです。

## マイニングプールとは? {#what-is-a-mining-pool}

Ethereum Classic のハッシュレートは大きいため、小規模なソロマイナーが自力でブロックを掘り当てる幸運に恵まれることはまずありません。そのため、大規模なマイニング事業でもない限り、ソロマイナーはふつうマイニングプールに参加し、提供したハッシュレートに応じた、小さくても安定した報酬を受け取ります。

## ETC に対応したマイニングプールは? {#which-mining-pools-support-etc}

Ethereum Classic に対応したプールの一覧は[マイニングプール](/mining-pools/)のセクションに、各プールの規模を示す指標は[ネットワークモニター](/network-monitors/)のセクションにあります。

## どのマイニングプールがいちばん良い? {#which-mining-pool-is-best}

手数料が安く、ブロックをそれなりに定期的に見つけられる規模のプールを探しましょう。最大のプールに入るのが良いとは限りません。ハッシュレートを複数のプールに分散させることが、Ethereum Classic の分散化を保つ助けになるからです。

## ETC のマイニングは儲かる? {#is-it-profitable-to-mine-etc}

今の ETC のハッシュレートの大半は、GPU よりはるかに効率よくマイニングできる Etchash の ASIC から来ています。マイニングで採算が取れるかどうかは、ハードウェアの効率と規模、そして何より電気代で決まります。

採算割れを承知でマイニングする人もいます。来歴のまったくない「まっさらな」ETC を取引用に手に入れられるからです。

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Ethereum Classic のマイニングアルゴリズムは? {#which-mining-algorithm}

Ethereum Classic は [Etchash](https://github.com/eth-classic/etchash) というマイニングアルゴリズムを使っています。Ethereum の Ethash のエポックの長さを 2 倍にし、DAG の増え方を半分にした版です ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)、2020-11-28 のブロック 11,700,000 での Thanos アップグレードから有効)。The Merge 以前に ETH のマイニングに使われていたハードウェアで、ETC もマイニングできます。

## Ethereum Classic のブロック報酬は? {#what-is-the-block-reward}

マイナーの収入の柱は、ECIP-1017 で定められた固定の基本報酬です。Bitcoin の半減期と似た形で、報酬は 500 万ブロックごとに 20% ずつ減り、2026-07-22 のブロック 25,000,001 からは 1 ブロックあたり 1.6384 ETC です。

採算を計算するときには、ほかにも 3 つの収入源を考えに入れる必要があります。いずれも主にネットワークの利用状況に左右されます。

- 取引手数料
- アンクル率
- MEV (マイナー抽出可能価値)

## Ethereum Classic のマイニングアルゴリズムは ASIC 耐性がある? {#is-etchash-asic-resistant}

Ethash はもともと、メモリ負荷の高い設計にすることで、(Bitcoin の SHA256 アルゴリズム向けのような) ASIC を使っても割に合わないようにすることを目指していました。

やがて、[ASIC 耐性というものは存在しない](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/)ことがわかってきました。どんなマイニングアルゴリズムも、利益が出るなら、チップ設計者がそのアルゴリズムに特化した最適化を生み出す動機になります。Ethash でもそれが起こり、Etchash にも引き継がれました。

Etchash の ASIC は、今では複数のメーカーから販売されています。[[bitmain|Bitmain]] の Antminer E9 シリーズは 2022 年 7 月に発売され、[[jasminer|Jasminer]] は X4 と X16 のシリーズを製造しています。同じハッシュレートなら、消費電力は GPU より少なくなります。

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## ETC のブロック報酬のうちマイナーに渡る割合は? {#how-much-reward-goes-to-miners}

100% です。ブロック報酬の一部を中央集権的なトレジャリーに回すプロジェクトが多いなか、ETC はこの点で完全に中立を保っています。2021 年には、このような[トレジャリーの提案](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098)が ETC コミュニティによって退けられました。

::see-also{ids="ecip-1098 ecip-1017"}

## Ethereum Classic はマイニングアルゴリズムを SHA3 に変える? {#is-etc-switching-to-sha3}

いいえ。ETC のマイニングアルゴリズムを Keccak-256 (SHA3) に切り替えるという 2019 年の提案 ECIP-1049 は取り下げられました。

Ethereum がプルーフ・オブ・ステークに移行する前は、ETC を SHA3 に切り替えるべきかどうかの議論が続いていました。The Merge の後にチェーンへの 51% 攻撃に使われかねない、眠っているハッシュレートの「洪水」から身を守ることも理由の一つでした。

The Merge の後、ETC は攻撃されるどころか、Ethash 系マイニングアルゴリズムの「頂点捕食者」となり、51% 攻撃はずっと難しくなりました。まったく新しい SHA3 アルゴリズムに切り替えれば、この安全な立場を手放すことになるため、今はこの議論はほとんど行われていません。

::see-also{ids="ecip-1049"}

## ETC は将来プルーフ・オブ・ステークに移行する? {#will-etc-switch-to-proof-of-stake}

Ethereum Classic にどんな変更を加えることも技術的には*可能*ですが、プルーフ・オブ・ステークへの移行は現実には成り立ちません。検閲耐性の点でプルーフ・オブ・ワークが優れているという合意ができているからです。Ethereum Classic にプルーフ・オブ・ステークを導入する提案は、まず一笑に付されるでしょう。クライアントのコードに無理に入れれば、チェーンが分裂して 2 つのチェーンが生まれます。何が起きても、プルーフ・オブ・ワークにとどまる Ethereum Classic は残るので、PoS を導入しようとする試みはほぼ実を結びません。

詳しくは[プルーフ・オブ・ワーク](/why-proof-of-work/)のセクションで読めます。

## アンクルとは? {#what-is-an-uncle}

複数のマイナーが、ブロックチェーンにブロックを追加しようと競い合います。必ず競争に負けるマイナーが出ます。ブロックチェーンは、負けたブロックを参照することでセキュリティを高めます。ブロックチェーンのセキュリティに貢献するこうした負けたブロックを _アンクル_ (おじ) と呼びます。この呼び名は、ブロックには先行する _親_ ブロックがあることに由来します。負けたブロックは親ではありませんが、親とつながりがあります。だから、おじのようなものなのです。

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
