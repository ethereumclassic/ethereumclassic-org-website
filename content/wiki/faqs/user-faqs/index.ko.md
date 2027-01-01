---
title: "사용자 FAQ"
summary: "Ethereum Classic을 일상에서 쓰는 데 도움이 필요한 분들을 위한 자주 묻는 질문."
translation: machine
---

> 여기서 질문의 답을 찾지 못했나요? ETC 커뮤니티 [Discord](/channels/) 서버에서 물어보세요.

ETC를 보내고 받거나, Ethereum Classic에 배포된 애플리케이션을 쓰고 싶거나, 안전하게 쓰는 방법이 걱정된다면 이 페이지가 여러분을 위한 곳입니다.

## Ethereum Classic (ETC)을 Ethereum (ETH)과 같은 방식으로 쓸 수 있나요? {#can-i-use-etc-like-eth}

네, 최종 사용자에게 Ethereum Classic은 Ethereum과 거의 똑같이 작동합니다. 사용하는 지갑, 애플리케이션, 거래소 등의 서비스가 Classic을 지원하는지만 확인하면 됩니다.

Ethereum Classic은 기술적으로 Ethereum과 매우 비슷하기 때문에, 두 체인 모두에 적용되는 사용자 가이드, 튜토리얼, 안내서를 함께 활용할 수 있습니다. 그래서 [Ethereum.org의 커뮤니티 가이드](https://ethereum.org/en/learn/)를 꼭 읽어 보기를 권합니다.

MetaMask도 Ethereum Classic에서 쓸 수 있습니다.

## MetaMask에서 ETC를 쓰려면 어떻게 하나요? {#how-do-i-use-etc-with-metamask}

[ChainList.org](https://chainlist.org/chain/61) 웹사이트에서 MetaMask에 Ethereum Classic을 추가할 수 있습니다. 직접 설정해 사용자 지정 Ethereum Classic RPC 노드를 쓰고 싶다면 [MetaMask](/using-metamask-with-etc/) 가이드를 확인하세요.

## 하드웨어 지갑을 MetaMask와 함께 쓸 때 왜 ETC가 보이지 않나요? {#hardware-wallet-etc-missing-in-metamask}

2022-10-25부터 열려 있는 MetaMask의 [알려진 문제](https://github.com/MetaMask/metamask-extension/issues/16272)로, Ledger Live(및 일부 다른 하드웨어 지갑)에서 만든 ETC를 인식하지 못합니다. Ledger Live에서 같은 기기로 설정한 MetaMask 지갑으로 ETC를 보내면 이 문제를 피할 수 있습니다.

## 실수로 ETC를 제 ETH 주소로 보냈습니다. 어떻게 되찾을 수 있나요? {#recover-etc-sent-to-an-eth-address}

1단계: 걱정하지 마세요. 직접 관리하거나 직접 만든 계정으로 보냈다면 자금을 되찾을 수 있을 가능성이 높습니다.

사용하는 소프트웨어나 거래소에 따라 복구 방법이 여러 가지라서 여기에 모두 적을 수는 없습니다. 인터넷에서 "[서비스 이름] recover lost ETC"로 검색해 보세요. 사용하는 서비스의 고객 지원 담당자에게 연락해야 할 수도 있습니다.

예: [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-)

## MetaMask에서 트랜잭션이 왜 실패하나요? {#why-is-my-metamask-transaction-failing}

트랜잭션이 여러 번 만들어지는 것을 막기 위해, 모든 Ethereum Classic 트랜잭션에는 논스라는 숫자가 들어 있으며 트랜잭션을 보낼 때마다 하나씩 늘어납니다.

특히 가스 수수료를 낮게 잡아 트랜잭션을 보내면 트랜잭션이 멤풀에 갇힐 때가 있습니다. 그러면 MetaMask가 뒤따르는 트랜잭션에 잘못된 논스를 설정할 수 있습니다.

[Blockscout](https://etc.blockscout.com/)에서 마지막으로 성공한 트랜잭션의 논스를 확인하고 1을 더한 다음, [MetaMask에서 논스를 직접 설정](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/)하면 MetaMask가 올바른 논스를 쓰게 할 수 있습니다. 사용자 지정 논스 입력란은 기본적으로 꺼져 있으며, MetaMask 페이지에 켜는 방법이 나와 있습니다.

## 제 Ethereum Classic 트랜잭션은 어떻게 볼 수 있나요? {#how-to-view-my-transactions}

가장 많이 쓰이고 기능도 가장 풍부한 Ethereum Classic 탐색기는 [Blockscout](https://etc.blockscout.com/)이지만, [블록 탐색기](/explorers/) 섹션에 다른 대안도 여럿 있습니다.

::see-also{ids="blockscout"}

## ETC는 어떻게 구할 수 있나요? {#how-can-i-get-etc}

Ethereum Classic은 거의 모든 주요 암호화폐 [거래소](/exchanges/)에 상장되어 있어, 법정 화폐로 ETC를 사거나 다른 암호화폐와 교환할 수 있습니다.

어느 정도 최신 그래픽 카드가 있다면 직접 [채굴](/mining/)할 수도 있습니다.

## Ethereum Classic에는 어떤 지갑을 쓰기를 추천하나요? {#which-wallet-to-use}

용도에 따라 쓸 수 있는 지갑의 종류는 다양합니다. 자세한 내용은 [지갑](/wallets/) 섹션을 확인하세요.

## Ethereum Classic 네트워크에서는 어떤 앱이 돌아가나요? {#what-apps-run-on-etc}

중앙화 거래소, DEX, DeFi, NFT, 크로스체인 브리지 등 무엇이든 있습니다. 더 알아보려면 [서비스](/services/) 섹션을 확인하세요.

## Ethereum Classic에도 DeFi가 있나요? {#does-ethereum-classic-have-defi}

네. Ethereum Classic에는 작지만 성장하고 있는 탈중앙화 금융 생태계가 있습니다. 새 소식은 [금융](/apps/) 앱 분류를 확인하세요.

## ETC를 스테이킹할 수 있나요? {#can-i-stake-my-etc}

아니요. 적어도 지분 증명 블록체인에서 하는 방식으로는 안 됩니다. ETC는 작업 증명 블록체인이므로 네트워크 보안에 기여하려면 스테이킹이 아니라 채굴을 해야 합니다.

ETC를 빌려주고 이자를 받을 수 있는 [대출 프로토콜](/apps/)이 일부 있을 수는 있지만, 이는 Ethereum Classic 프로토콜 자체의 일부가 아니며 거래 상대방 위험이 따릅니다.

## Ethereum Classic이 51% 공격을 받았다고 들었습니다. 써도 안전한가요? {#is-etc-safe-after-51-attacks}

2020년 Ethereum Classic은 역사적으로 매우 낮은 해시레이트를 기록했고, 이 때문에 연이은 51% 공격이 일어났습니다. 공격자들은 해시레이트를 빌려 거래소를 대상으로 이중 지불 공격을 한 것으로 보이며, 거래소들이 잃은 ETC는 모두 합쳐 약 1,000만 달러어치입니다.

이에 대응해 Ethereum Classic 클라이언트와 더 넓은 생태계는 거래소의 확인 시간 연장, ECIP-1099, MESS 같은 여러 대응책을 도입했습니다. 이런 대응책이 자리 잡은 뒤로는 더 이상 51% 공격이 없었습니다.

게다가 2022년 Ethereum이 지분 증명으로 전환한 뒤 ETC는 GPU로 채굴할 수 있는 가장 큰 체인이 되었고, 마지막 51% 공격 이후 해시레이트가 50배에서 100배까지 늘었습니다. 그래서 또 한 번의 51% 공격에 빌려 쓸 수 있는 해시레이트 풀이 있을 가능성은 극히 낮아졌고, 설령 있다 해도 성공한다는 보장 없이 감당하기 어려울 만큼 비용이 듭니다.

모든 작업 증명 블록체인이 그렇듯, 51% 공격이 일어날 가능성은 프로토콜 설계에 필연적으로 따르는 부분입니다. 시간이 흘러 Ethereum Classic이 계속 이런 공격을 받지 않는다면, 이해관계자들은 51% 공격이 과거의 일이라고 점점 더 확신할 수 있습니다.

어쨌든 51% 공격자가 소액 보유자를 노리는 것은 경제적으로 맞지 않으며, 공격자는 여러분의 ETC를 "훔칠" 수 없습니다. 대개는 출금을 이중 지불하는 방식으로 거래소를 노립니다. 지금까지 거래소들은 이런 비교적 작은 규모의 공격을 감당할 수 있었고, 앞서 설명한 대응책을 도입했습니다.

MESS는 이제 기본적으로 켜져 있지 않습니다. [[ecip-1110]]이 [[spiral]] 업그레이드, 즉 2024-02-05 블록 19,250,000에서 Core-Geth의 MESS를 껐습니다.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## ETC 입금은 왜 이렇게 오래 걸리나요? {#how-many-confirmations}

2020년의 51% 공격 이후 일부 거래소는 Ethereum Classic의 입금 대기 시간을 길게 잡았고, Coinbase는 2020-08-08에 ETC 확인 시간을 약 2주로 늘렸습니다. 긴 대기 시간은 거래소를 이중 지불로부터 지켜 주지만, 사용자는 입금이 반영될 때까지 더 오래 기다려야 합니다.

그 공격 이후 ETC의 해시레이트는 50배에서 100배까지 늘었고, 그만큼 거래소가 더 적은 확인 수를 요구할 여지가 생겼습니다.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## 블록체인이란 무엇인가요? {#what-is-a-blockchain}

블록체인은 특별한 종류의 분산 데이터베이스입니다. 블록체인의 가장 중요한 특징은 아무도 이를 통제하지 않는다는 것입니다! 관리를 맡기려고 모두가 믿어야 하는 사람이 없습니다. 그래서 블록체인을 무신뢰(trustless)라고 부릅니다. 사용자는 *트랜잭션*으로 작업을 제출하고, 트랜잭션은 *블록*으로 묶이며, 블록은 서로 연결되어 *체인*을 이룹니다.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## 이더란 무엇인가요? {#what-is-ether}

이더는 Ethereum Classic의 기본 암호화폐이며, 거래소에서 ETC라는 티커로 거래됩니다. 새 이더는 Ethereum Classic의 EVM에서 실행되는 트랜잭션과 연산을 검증하는 채굴자에게 보상으로 만들어집니다.

이더와 ETC는 새 스마트 컨트랙트를 설치하는 등의 작업에 비용을 내는 데 쓰이는 기본 암호화폐를 가리킵니다.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## 가스란 무엇인가요? {#what-is-gas}

가스는 스마트 컨트랙트 배포처럼 트랜잭션에 필요한 연산 작업량을 재는 단위입니다. 모든 트랜잭션은 가스 비용을 ETC로 내며, 이는 스팸을 막고 네트워크 자원을 배분하는 역할을 합니다.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
