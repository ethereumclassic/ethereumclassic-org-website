---
title: マイニングハードウェアのガイド
summary: Ethash の ECIP-1099 版である Etchash で ETC をマイニングするためのハードウェア。GPU のメモリと DAG、そして Etchash に対応した ASIC を扱います。
translation: machine
---

Ethereum Classic は、2022-09-15 にプルーフ・オブ・ステークに移行するまで Ethereum をマイニングしていたのと同じハードウェアとソフトウェアでマイニングします。始めるには、それらを Ethereum Classic に対応した[マイニングプール](/mining-pools/)に接続してください。

## Etchash

Ethereum Classic のマイニングアルゴリズムは、Ethereum の Ethash に小さな変更を 1 つ加えたものです。2020 年の終わり、[Thanos アップグレード](/blog/2020-11-27-thanos-hard-fork-upgrade/)のときに ETC は [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099) を実装しました。これにより Ethash は、Etchash と呼ばれるようになったアルゴリズムに変わりました。

DAG はマイナーがメモリに保持するデータセットで、チェーンとともに大きくなります。2020 年に Ethereum の DAG は 4 GB を超え、4 GB のメモリを持つ GPU では ETH をマイニングできなくなりました。Ethereum Classic がこの変更を行ったのは、そうしたカードで、その後も数年間 ETC をマイニングできるようにするためです。

## ハードウェアの要件

Ethereum Classic を採算よくマイニングできるハードウェアは、主に 2 種類あります。

### GPU

Ethereum Classic のマイニングに最も向いたグラフィックカードは、ハッシュレートあたりの消費電力が最も少ないカードです。カードには DAG より大きいメモリも必要です。DAG は 2026-10-27 時点で 4.34 GB だったため、4 GB のカードはもう使えません。GPU を選ぶ前に、Etchash のマイニングに関するレビューを探してください。「Best GPUs for mining Ethereum Classic in [今年]」でオンライン検索すれば候補が見つかります。詳しくは [[whattomine|WhatToMine]] ([GPU コインの一覧](https://whattomine.com/coins?e4g=true)) も見てください。

### ASIC

ASIC (Application Specific Integrated Circuit、特定用途向け集積回路) は、その名のとおり、ひとつの特定のアルゴリズムだけをマイニングするために設計され、製造された専用のチップです。もともと Ethash は、DAG のメモリ負荷の高い要件のおかげで ASIC にかなり強いものでした。しかし時がたつにつれ、利益の出るあらゆるアルゴリズムと同じく、Ethash 向けの ASIC を作る大きな動機が生まれ、実際に市場に出てきました。

Ethereum Classic 向けの ASIC マイナーにはさまざまなものがあり、「Ethash ASIC Miners」でオンライン検索すれば見つかります。Etchash に対応しているかどうかは、メーカーの仕様で確認してください。

## サポート

ETC コミュニティのほかのマイナーからさらに助けや助言を得たい場合は、[Discord](/channels/) の #mining チャンネルで声をかけてください。

## 2026 年の DAG のサイズ

[[ecip-1099]] は、[[thanos]] アップグレードでブロック 11,700,000 からエポックの長さを 30,000 ブロックから 60,000 ブロックに倍増させ、DAG を半分にして、その増え方を遅くしました。提案では、4 GB のカードはさらに 3 年間マイニングを続けられると見込んでいました。2026-10-27 に [minerstat](https://minerstat.com/dag-size-calculator) は、エポック 427 での Etchash の DAG を 4.34 GB としています。DAG が 6 GB を超えるのは 2032-04-09 ごろと見積もられています。
