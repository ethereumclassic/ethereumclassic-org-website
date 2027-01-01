---
title: Netc 발표
summary: 2026-03-06 커뮤니티 콜 47에서 Ethereum Classic과 Mordor를 Nethermind 클라이언트에서 실행하는 Diego LL의 플러그인 Netc가 소개되었습니다.
aliases: [Nethermind ETC 플러그인 발표]
caption: Nethermind에서 ETC를 실행하는 플러그인.
translation: machine
---

Netc는 [[nethermind-etc-plugin|Nethermind ETC 플러그인]]의 약칭으로, 이 플러그인은 [[nethermind]] 클라이언트에 Ethereum Classic과 [[mordor]]의 규칙을 가르칩니다. [[diego-ll]]은 2026-03-06 [[community-call-47]]에 참석하지 못해 안건에 넣을 업데이트를 보냈고, 여기서 이 플러그인을 소개했습니다.

> ETC 메인넷과 Mordor를 지원하는 완전한 기능의 플러그인으로, Ethash PoW, ECIP-1017 보상, 로컬/원격 채굴, MESS 인공 최종성을 갖추고 있습니다.

이 업데이트는 [다중 클라이언트 전략](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md)의 일환으로 Besu용 플러그인과 나란히 이를 제시했습니다. 두 플러그인 모두 ETC 규칙을 클라이언트 자체 코드 바깥에 두므로, ETC는 더 적은 작업으로 각 클라이언트의 새 버전을 따라갈 수 있습니다. 그 전날 Besu는 내장 ETC 지원을 뺀 26.2.0을 출시했습니다([[besu-drops-etc]]).

Netc라는 이름은 나중에 붙었습니다. [커뮤니티 콜 65](https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md) 안건은 Wasp devnet에서 이 플러그인을 가리킬 때 이 이름을 씁니다.
