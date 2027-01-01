import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "2027년 클라이언트 다양성 캠페인",
  description:
    "PQAI란 무엇인지, Ethereum Classic의 Wasp와 Stinger 포크가 언제 예정되어 있는지, 다섯 클라이언트를 각각 설치하고 업데이트하고 소식을 받아 보는 방법을 안내합니다.",
  dek: "Ethereum Classic은 곧 양자 컴퓨터와 AI에 안전해지기 위한 두 번의 프로토콜 업그레이드 Wasp와 Stinger를 거칩니다.",
  goal: "현재 네트워크 대부분이 Core-Geth를 실행하므로, 운영자 대다수가 다른 클라이언트로 전환하면 네트워크가 더 안전해집니다. 이 페이지는 다섯 클라이언트가 고르게 나뉘는 상태로 가는 과정을 추적하며, 각 클라이언트의 실행 방법을 안내합니다.",
  newTab: "(새 탭에서 열림)",
  timeline: {
    label: "두 포크까지의 여정",
    today: { name: "오늘", when: "Spiral 규칙" },
    stages: { devnet: "Devnet", testnet: "테스트넷", mainnet: "메인넷" },
    when: {
      wasp: {
        devnet: "운영 중, 누구나 참여",
        testnet: "2027년 2월 초",
        mainnet: "2027년 1분기",
      },
      stinger: { fork: "2027년 2분기" },
    },
  },
  choose: "클라이언트 선택",
  what: {
    heading: "PQAI란?",
    lead: "PQAI는 양자 내성(post-quantum)과 AI의 줄임말입니다. Ethereum Classic 계정을 양자 컴퓨터가 위조할 수 없는 서명으로 옮기는 계획입니다.",
    items: {
      risk: {
        title: "위험",
        text: "모든 계정은 ECDSA로 서명합니다. 충분히 큰 양자 컴퓨터는 이를 깰 수 있으며, 더 빠른 공격 방법을 찾는 데 AI가 쓰이고 있습니다.",
      },
      operators: {
        title: "노드 운영자",
        text: "노드를 운영한다면 각 포크 전에 업데이트하세요. ETC를 보유하기만 한다면 아직 할 일은 없습니다.",
      },
      wasp: {
        title: "Wasp가 먼저",
        text: "[Wasp](/wasp/)는 기존 주소가 컨트랙트 코드를 실행할 수 있게 하여 Stinger의 토대를 마련하고, 기본 수수료를 0으로 고정합니다. 모든 노드 운영자는 포크 전에 새 릴리스로 업그레이드해야 합니다. 업그레이드하지 않은 노드는 네트워크를 따라가지 못하게 됩니다.",
      },
      stinger: {
        title: "Stinger가 새 서명을 추가",
        text: "[Stinger](/stinger/)는 각 계정이 주소를 유지한 채, 양자 컴퓨터를 견디도록 만든 서명으로 옮겨 갈 수 있게 합니다.",
      },
    },
    learn: "더 알아보기",
    more: {
      ecips: "ECIP",
      discussion: "ECIP 토론",
      calls: "커뮤니티 콜",
      info: "PQAI 정보",
    },
  },
  figure: {
    label: "2027년 초부터 목표까지 각 클라이언트의 비중",
    nav: "설치 안내를 볼 클라이언트를 선택하세요",
    today: "오늘",
    acceptable: "목표",
    acceptableWhy:
      "절반 미만이면, 한 클라이언트의 버그가 네트워크 대부분을 함께 무너뜨릴 수 없습니다.",
    ideal: "이상적",
    idealShare: "클라이언트마다 20%",
    idealWhy: "다섯 개의 균등한 몫. 어느 클라이언트에 장애가 생겨도 노드의 80%는 계속 작동합니다.",
    nodes: "노드 {count}개",
    share: "{name} {share}",
  },
  draw: {
    heading: "내 클라이언트 찾기",
    plain:
      "개인 사용자라면 Core-Geth가 아닌 네 가지 중 하나. 사용자가 많은 풀이나 거래소를 운영한다면 다섯 가지 중 아무거나 세 가지.",
    roles: {
      solo: {
        name: "개인 사용자입니다",
        about: "점유율이 낮은 클라이언트 중 무작위로 하나를 추천합니다.",
        why: "Core-Geth를 벗어난 노드 하나하나가 네트워크를 고른 분포에 가깝게 만듭니다.",
      },
      pool: {
        name: "사용자가 많은 풀이나 거래소를 운영합니다",
        about: "무작위 클라이언트 세 가지를 추천합니다.",
        why: "하나가 동기화에서 벗어나면, 서로 일치하는 나머지 둘로 빠르게 전환할 수 있습니다.",
      },
    },
  },
  why: {
    heading: "포크 전에 준비하세요",
    items: {
      update: {
        title: "모두 업데이트해야 합니다",
        text: "가장 최근의 하드 포크는 2024년 2월의 [Spiral](/spiral/)이었습니다. Wasp가 활성화되면 구버전은 동기화되지 않습니다.",
      },
      practise: {
        title: "지금 연습하세요",
        text: "현재 5개 클라이언트가 Spiral을 지원하므로, 다음 포크까지 충분한 시간을 두고 전환하고 동기화하고 업데이트할 수 있습니다.",
      },
      follow: {
        title: "릴리스를 받아 보세요",
        text: "Wasp는 아직 나오지 않은 새 버전에 담깁니다. [구독](/feeds/pqai.xml)해 소식을 받고, 준비되면 업그레이드하세요.",
      },
    },
  },
  pick: {
    heading: "클라이언트 선택",
    methods: { source: "소스", binary: "바이너리", nix: "Nix", docker: "Docker" },
    missing: {
      source: "아직 소스 없음",
      binary: "아직 바이너리 없음",
      nix: "아직 작동하는 Nix 패키지 없음",
      docker: "아직 Docker 이미지 없음",
    },
    docs: "{name} 설치 안내",
    guide: "Kevin Lord의 단계별 가이드",
    options: { mordor: "Mordor 테스트넷", mine: "채굴", ports: "병행 실행" },
    install: "설치",
    installStart: "설치 후 시작",
    start: "시작",
    update: {
      binary: "업데이트하려면 노드를 중지하고 다시 설치한 뒤 시작하세요. 체인 데이터는 유지됩니다.",
      source: "업데이트하려면 노드를 중지하고 이 명령을 실행한 뒤 시작하세요",
      nix: "업데이트하려면 새 버전과 해시(둘 다 여기에 채워져 있음)를 넣고 실행하세요",
      docker: "업데이트하려면 이 명령을 실행하고 다시 설치하세요. 체인 데이터는 유지됩니다.",
    },
    mining:
      "지급받을 주소를 넣으세요. 채굴자는 이 컴퓨터에서만 접근할 수 있는 RPC 포트에서 작업을 받아 갑니다.",
    release: "릴리스",
    maintainedBy: "관리 주체",
    noRelease: "아직 없음",
    follow: "업데이트 받기",
    feed: "{name} 릴리스 (RSS)",
    email: "GitHub 이메일 알림",
    emailHow: "저장소에서 Watch, Custom, Releases를 선택하세요.",
    all: "다섯 클라이언트 전체와 포크 일정 (RSS)",
    more: "더 보기",
    page: "소개",
    docsSite: "문서",
    repo: "GitHub",
    copy: "복사",
    copied: "복사됨",
    manual: "여기에는 {tag}용 명령이 없습니다. 해당 릴리스 페이지에서 받으세요.",
    clients: {
      "core-geth": {
        about:
          "Ethereum Classic과 그 밖의 작업 증명 체인을 위한 go-ethereum 버전으로, Go로 작성되었습니다.",
        wasp: "브랜치에 있음",
        notes: {
          source: "Git, Go, C 컴파일러가 필요합니다.",
        },
      },
      fukuii: {
        about: "Scala로 작성된 독립 클라이언트로, Input Output의 Mantis를 이어받았습니다.",
        wasp: "릴리스에 포함, 꺼진 상태",
        feedNote: "야간 빌드도 함께 올라옵니다.",
        notes: {
          binary:
            "Java 25 이상이 필요합니다. 1.0 이전의 데이터는 열리지 않으므로, 해당 노드는 다시 동기화합니다.",
          source: "Git, Java 25, sbt가 필요합니다.",
          docker: "RPC는 컨테이너 내부에서만 응답합니다.",
        },
        mining:
          "지급받을 주소를 넣으세요. 채굴자는 8546 포트의 RPC를 쓰거나 8008 포트의 Stratum을 씁니다. Stratum에서는 채굴자마다 자신의 주소로 로그인합니다.",
      },
      "geth-classic": {
        about:
          "Go Ethereum Classic의 줄임말입니다. Go로 작성된 최신 go-ethereum에 Ethereum Classic 규칙을 적용했습니다.",
        wasp: "브랜치에 있음",
        notes: {
          source:
            "Git, Go 1.25 이상, C 컴파일러가 필요합니다. Core-Geth를 실행했던 컴퓨터에서는 그 데이터를 이어받으므로, 먼저 Core-Geth를 중지하고 사본을 보관하세요.",
          binary:
            "Core-Geth를 실행했던 컴퓨터에서는 그 데이터를 이어받으므로, 먼저 Core-Geth를 중지하고 사본을 보관하세요.",
          nix: "Core-Geth를 실행했던 컴퓨터에서는 그 데이터를 이어받으므로, 먼저 Core-Geth를 중지하고 사본을 보관하세요.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "C#으로 작성된 Nethermind 클라이언트에 Ethereum Classic 규칙을 더하는 플러그인을 적용한 것입니다.",
        wasp: "브랜치에 있음",
        notes: {
          source:
            "바이너리로 설치한 Nethermind에 쓸 플러그인만 빌드합니다. Git과 .NET SDK가 필요합니다.",
        },
      },
      retc: {
        about: "Rust로 작성된 Reth 클라이언트에 작업 증명과 Ethereum Classic 규칙을 추가했습니다.",
        wasp: "브랜치에 있음",
        notes: {
          binary:
            "프로젝트는 실험적이라고 밝히고 있습니다. AVX2를 지원하는 x86-64 프로세서와 glibc 2.34 이상, 그리고 다운로드를 확인할 GitHub CLI가 필요합니다. 첫 동기화는 체인 전체를 다시 실행하거나 `retc download`로 받은 스냅샷에서 시작합니다.",
          source:
            "프로젝트는 실험적이라고 밝히고 있습니다. Git과 Rust 1.100 이상이 필요합니다. 첫 동기화는 체인 전체를 다시 실행하거나 `retc download`로 받은 스냅샷에서 시작합니다.",
        },
      },
    },
  },
};
