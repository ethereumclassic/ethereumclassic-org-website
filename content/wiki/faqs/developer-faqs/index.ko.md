---
title: "개발자 FAQ"
summary: "Ethereum Classic에 기여하거나 그 위에 애플리케이션을 만들려는 분들을 위한 자주 묻는 질문."
translation: machine
---

> 여기서 질문의 답을 찾지 못했나요? ETC 커뮤니티 [Discord](/channels/) 서버에서 물어보세요. 특히 ETC Discord의 `#dev-general` 채널이 도움이 될 것입니다.

Ethereum Classic 위에 애플리케이션이나 프로토콜을 만드는 방법을 배우고 싶나요? 이 페이지가 여러분을 위한 곳입니다.

## ETC에서는 어떤 애플리케이션을 만들 수 있나요? {#what-can-i-build-on-etc}

ETC는 튜링 완전한 EVM을 쓰므로 멀티시그부터 DeFi, NFT까지, 상상하는 무엇이든 어떤 종류의 스마트 컨트랙트 시스템이든 ETC에 배포할 수 있습니다. Ethereum에 배포할 수 있는 애플리케이션은 Ethereum Classic에도 배포할 수 있습니다.

다른 체인 중에는 특정 애플리케이션과 트랜잭션을 검열한 이력이 있는 곳도 있습니다. 애플리케이션이 다운타임, 검열, 제3자의 개입 없이 프로그래밍된 그대로 실행되기를 원한다면 Ethereum Classic에 배포하는 것을 고려해 보세요!

Ethereum Classic에 배포된 앱의 예는 [앱](/apps/) 섹션에서 확인할 수 있습니다.

## 애플리케이션을 만들 때 ETH와 ETC는 무엇이 다른가요? {#eth-vs-etc-for-app-developers}

컨트랙트를 작성할 때는 차이가 없습니다. Ethereum에서 쓰는 개발 도구와 프로그래밍 언어(특히 Solidity)를 그대로 쓸 수 있습니다.

Ethereum과의 주된 차이는 ETC의 앱 생태계가 다르다는 점입니다. 그래서 직접 상호작용할 수 있는, 이미 배포된 컨트랙트가 다릅니다. Ethereum에 있는 기존 자산과 연결해야 한다면 래핑된 자산이나 [크로스체인 브리지](/apps/)를 쓰거나, 그런 자산의 자체 버전을 배포하는 것도 고려해 볼 수 있습니다.

## Ethereum Classic용 애플리케이션은 어떻게 개발하나요? {#how-to-develop-apps}

Classic에 배포하는 데 도움이 되는 튜토리얼과 도구는 [개발 가이드](/development-guides/) 섹션과 [개발](/development/) 섹션을 확인하세요.

## Ethereum Classic 블록체인에 배포하려면 어떻게 하나요? {#how-to-deploy-to-etc}

먼저 컨트랙트 배포에 드는 가스를 낼 ETC를 조금 구하세요. 그런 다음 Ethereum 네트워크(체인 ID 1)가 아니라 Ethereum Classic 네트워크(체인 ID 61)에 배포하는지만 확인하면 됩니다.

::see-also{ids="mainnet"}

## ETC에 배포할 때 쓸 수 있는 공개 RPC 엔드포인트가 있나요? {#are-there-public-rpc-endpoints}

네. Ethereum Classic 노드를 직접 운영하고 동기화하고 관리하고 싶지 않다면, 무료로 쓸 수 있는 공개 엔드포인트가 여럿 있습니다.

[RPC 엔드포인트](/rpc-endpoints/) 섹션과 [ChainList.org](https://chainlist.org/chain/61)를 확인해 보세요.

## Ethereum Classic 위에서 개발하는 데 자금 지원을 받을 수 있나요? {#can-i-get-funding}

ETC 개발을 장려하는 프로그램이 여럿 있었습니다. 그중 하나가 [ETC Grants DAO](/etc-grants-dao/)로, 2022년 7월에 BITMAIN과 ANTPOOL이 1,000만 달러를 약속했습니다. ETC Cooperative는 2024년 말에 빠졌고, 그 뒤로는 BITMAIN이 운영합니다. 계획을 세우기 전에 해당 프로그램이 신청을 받고 있는지 문의하세요.

Ethereum Classic에는 중앙화된 재무 기금이 없기 때문에, 프로젝트에 대한 모든 기여는 외부에서 자금을 받습니다. 여기에는 시간을 내어 주는 기여자와 제3자 자금 지원으로 생기는 금전적 보상이 모두 포함됩니다.

## Ethereum Classic 프로토콜 개발을 어떻게 도울 수 있나요? {#how-to-help-protocol-development}

[ECIP](/ecips/) 절차를 통해 프로토콜 업그레이드 제안을 낼 수 있습니다. 돕고 싶은 [클라이언트](/clients/)의 GitHub 저장소를 찾아가 클라이언트 코드베이스 관리를 도울 수도 있습니다.

::see-also{ids="ecip-1000"}
