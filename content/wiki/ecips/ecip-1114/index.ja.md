---
title: Ethereum Classic の資金提案プロセス
summary: Ethereum Classic Funding Proposals (ECFP) を定義します。Olympia Treasury の資金を申請し、投票し、支払うための、許可を必要としないプロセスです。
aliases: [ECIP-1114, ECBP-1114]
translation: machine
---

[[cody-burns]] と [[chris-mercer]] は、2025-07-04 に ECIP-1114 を作りました。誰でも ECFP を提出できます。ECFP には識別子、受取人、金額、メタデータが含まれます。提案は、提出から [[ecip-1113]] に基づく Olympia DAO の投票を経て、タイムロック付きの実行へと進みます。

各支払いはオフチェーンのメタデータのハッシュに結び付けられ、トレジャリーが見るのは中身の分からない target、value、calldata のペイロードだけです。スパム対策として、ECIP は参加のしきい値、提出のクールダウン、草案のレビュー期間を定めています。また、トレジャリーへの権限を持たずに法定通貨の支払いを扱う、ワイオミング州に登録した任意の Ethereum Classic DAO LLC についても説明しています。

ECIP-1114 はコンセンサスのロジックを追加せず、ステータスは Draft です。
