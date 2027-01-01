---
title: Olympia DAO のガバナンスフレームワーク
summary: Olympia DAO のガバナンスフレームワークの草案。Governor、投票モジュール、タイムロックで構成され、Olympia Treasury から支出する唯一の経路となります。
aliases: [ECIP-1113, ECBP-1113]
translation: machine
---

[[cody-burns]] と [[chris-mercer]] は、2025-07-04 に ECIP-1113 を作りました。OpenZeppelin の Governor と Timelock のコントラクトを手本にした、モジュール式の Governor、投票モジュール、タイムロック、エグゼキューターを定義します。これらが一体となって、[[ecip-1112]] のトレジャリーの引き出しインターフェースを使うことを許される唯一の呼び出し元になります。

Olympia DAO はガバナンストークンなしで始まります。投票モデル、パラメーター、モジュールの変更は、この ECIP が定める手続きである Olympia Improvement Proposals (OIP) を通じて行います。任意の緊急停止モジュールと実行ガードモジュール、そして委任された支出分野のための子 DAO のパイプラインも説明しています。

資金の申請は [[ecip-1114]] に従います。この ECIP はアプリケーション層に属し、それ自体にはコンセンサスの変更が不要で、ステータスは Draft です。
