---
title: "MetaMask에서 ETC 사용하기"
summary: "Chainlist나 사용자 지정 네트워크 항목으로 MetaMask에 Ethereum Classic 네트워크(체인 ID 61)를 추가한 뒤 ETC를 보관하고 ETC 앱을 쓰는 방법."
translation: machine
---

MetaMask 네트워크 설정에서 사용자 지정 네트워크를 추가하세요. 목록에서 작동하는 메인넷 RPC를 선택하고 저장하기 전에 정보를 확인하세요. 아래 화면은 2021년에 촬영했습니다.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (선택): `ETC`
- Block Explorer URL (선택): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> 이 글은 [Etherplan이 작성했습니다](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Ethereum Classic 튜토리얼, 이론, 암호화폐 개념을 더 보고 싶다면 [etherplan.com](https://etherplan.com)을 확인하세요.

## 1단계: MetaMask에 로그인하기

첫 단계는 로그인해서 MetaMask의 잠금을 푸는 것입니다.

![1단계](./01.png)

## 2단계: 첫 화면 보기

평소의 첫 화면이 보입니다. 여기서는 기본 네트워크가 Ethereum(ETH)이고 계정이 평소처럼 표시됩니다. 다른 네트워크를 쓰면, 마지막으로 쓴 네트워크가 MetaMask 잠금을 풀 때 기본으로 표시됩니다.

제 경우에는 Ethereum이 첫 네트워크로 표시되고, ETH 계정 `0x48c1...EfF3`의 잔액은 0입니다.

![2단계](./02.png)

## 3단계: 네트워크 드롭다운 메뉴 열기

다음 단계는 네트워크 드롭다운 메뉴를 여는 것입니다. 기본 네트워크가 보이는 막대를 누르면 열립니다.

위에서 볼 수 있듯 기본 네트워크 목록은 Ethereum 메인넷과 가장 많이 쓰이는 테스트넷입니다.

"Local Host 8545"는 자신의 컴퓨터에서 Ethereum 노드를 돌리고 있을 때 그 노드에 연결하는 항목입니다.

"Custom RPC"는 사용자 지정 네트워크, 여기서는 ETC를 추가하는 항목입니다.

"RPC"는 "원격 프로시저 호출(remote procedure call)"의 약자로, 컴퓨터의 프로그램이 원격 컴퓨터의 다른 프로그램을 호출할 때 쓰는 프로토콜을 가리키는 용어입니다.

![3단계](./03.png)

## 4단계: Custom RPC 선택하기

그러니 다음 단계는 "Custom RPC"를 누르는 것입니다.

![4단계](./04.png)

## 5단계: 새 네트워크 입력 양식 보기

"Custom RPC"를 고르면 네트워크를 추가하는 양식이 보입니다. 맨 위에 보안 메시지가 있고, 쓰려는 새 네트워크를 입력하는 빈칸이 있는 다섯 가지 항목이 있습니다.

- Network Name: 추가하려는 네트워크의 이름.
- New RPC URL: 추가하려는 네트워크 RPC의 URL.
- Chain ID: 추가하려는 네트워크로 트랜잭션을 보내고 향하게 하는 ID.
- Currency Symbol (선택): 추가하려는 네트워크의 화폐 심볼. 예를 들어 "ETH"는 Ethereum의 심볼이고 "ETC"는 Ethereum Classic의 심볼입니다.
- Block Explorer URL (선택): MetaMask에는 네트워크마다 계정 이력, 새로 보낸 트랜잭션, 잔액을 확인하는 블록체인 탐색기 링크가 있으므로, 여기에 추가하려는 네트워크의 블록 탐색기를 넣습니다.

![5단계](./05.png)

## 6단계: Ethereum Classic 네트워크 정보 입력하기

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (선택): `ETC`
- Block Explorer URL (선택): `https://etc.blockscout.com`

## 7단계: 네트워크 드롭다운 메뉴에서 Ethereum Classic 확인하기

ETC를 추가하면 네트워크 드롭다운 메뉴의 네트워크 목록에 들어간 것을 볼 수 있습니다.

![7단계](./07.png)

## 8단계: 같은 계정을 ETC에서 볼 수 있습니다

계정으로 가 보면 ETH 계정과 같다는 것을 알 수 있습니다. 제 경우에는 같은 `0x48c1...EfF3` 계정입니다.

ETH와 ETC가 같은 계정 형식을 쓰기 때문에, Ethereum의 계정을 Ethereum Classic에서도 쓸 수 있습니다.

실제로 앞서 ETH 계정의 잔액이 0이었는데, 이제 같은 계정의 Ethereum Classic 쪽에는 1 ETC가 보입니다. 이 시연을 위해 Ethereum Classic 네트워크에서 이 계정으로 1 ETC를 보냈기 때문입니다.

또한 이제 네트워크 막대에 ETC 네트워크가 표시되고, 잔액에 "ETC" 심볼이 쓰인다는 점도 눈여겨보세요.

![8단계](./08.png)

## 9단계: 같은 계정으로 Ethereum에 돌아갈 수 있습니다

두 네트워크가 같은 계정 형식을 쓰므로, Ethereum 메인넷으로 돌아가면 같은 번호의 ETH 계정을 다시 볼 수 있습니다.

![9단계](./09.png)

## 10단계: 같은 계정으로 Ethereum Classic에 돌아갈 수 있습니다

ETC 네트워크를 쓰려면 네트워크 드롭다운 메뉴에서 Ethereum Classic을 다시 고르기만 하면 되며, ETC 잔액이 다시 보입니다.

![10단계](./10.png)

//

ETC에 투자하고 ETC를 쓰는 데 성공하시기를 바랍니다!

---

**Code is Law**

## 현재 네트워크 정보

위의 스크린숏은 2021년 3월의 것이며, 그 뒤로 MetaMask 메뉴가 바뀌었습니다. MetaMask 지원 페이지는 이제 두 가지 방법을 안내합니다. 하나는 Networks 아래의 "Add a custom network"입니다. 다른 하나는 Chainlist에서 지갑을 연결하고 "Add Chain"을 누르는 것입니다. MetaMask는 자신들이 Chainlist의 데이터를 관리하지 않는다고 밝히고 있으니, 승인하기 전에 정보를 확인하세요. Chainlist의 Ethereum Classic 항목은 체인 ID 61(0x3d)과 심볼 ETC를 쓰며, Blockscout 탐색기로 https://etc.blockscout.com 을 올려 두었습니다. 6단계의 예전 blockscout.com/etc/mainnet 주소는 그곳으로 옮겨졌습니다. 확장 프로그램에서 추가한 네트워크는 MetaMask Mobile과 동기화되지 않으니, 기기마다 ETC를 추가하세요.
