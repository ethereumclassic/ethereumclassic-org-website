import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "브랜드 및 프레스 키트",
  description:
    "Ethereum Classic의 로고, 색상, 서체와 내려받을 수 있는 파일, 사용 규칙을 안내합니다.",
  lede: "Ethereum Classic의 로고, 색상, 글꼴입니다. 여기 있는 모든 것은 무료로 내려받아 사용할 수 있습니다.",
  logos: {
    heading: "로고",
    onLight: "밝은 배경",
    onDark: "어두운 배경",
    neoLogo: {
      name: "Neo Logo",
      credit: "원형은 b3n의 2016년 단색 마크, 2026년 Istora가 다시 제작",
      text: "Neo Logo의 원형은 b3n이 2016년에 첫 ethereumclassic.org를 위해 그린 마크로, 10년 동안 사이트 헤더에 쓰였습니다. 2026년에 Istora가 비례를 다듬어 다시 그렸습니다. 평면이고 어떤 색이든 쓸 수 있어 밝은 배경과 어두운 배경, 작은 크기에서도 잘 보입니다. 이 사이트는 헤더와 푸터, 아이콘에 이 로고를 사용합니다.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "원형은 2016년의 입체 보석, 2026년 lal이 다시 제작",
      text: "Lal Logo는 거래소와 시세 사이트에서 볼 수 있는, 여러 면으로 깎인 초록색 보석입니다. 2026년에 lal이 Ethereum Classic이 이미 공개한 로고 이미지를 바탕으로 깔끔한 벡터로 다시 만들었습니다. 풀 컬러 한 가지 버전만 있으며, 스티커, 주화, 굿즈처럼 클래식한 초록색 보석이 필요한 곳에 씁니다. {pr}에서 Media Kit에 추가하자는 제안이 올라와 있습니다.",
      pr: "풀 리퀘스트 19",
      licence:
        "Ethereum Classic 로고(Ethereum Classic Media Kit, CC BY 4.0)를 바탕으로 다시 만든 벡터이며, lal의 스튜디오 팀(brolal)이 수정하고 다시 제작했습니다.",
    },
  },
  downloads: {
    label: "다운로드",
    svgGreen: "SVG, Media Kit 그린",
    svgCurrent: "SVG, currentColor",
    svgBlack: "SVG, 검은색",
    svgWhite: "SVG, 흰색",
    pngBlack: "PNG, 검은색, 2048 px",
    pngWhite: "PNG, 흰색, 2048 px",
    svgFull: "SVG, 풀 컬러",
    pngFull: "PNG, 풀 컬러, 2000 px",
    svg: "SVG",
  },
  history: {
    heading: "역사",
    intro:
      "Ethereum Classic의 첫 로고는 점과 선으로 된 그물 안에 초록색 보석이 있는 모양이었습니다. 포크 전날인 2016-07-19에는 이미 ethereumclassic.org에 올라와 있었습니다([커밋 968f048](firstLogo)). 몇 주 뒤 보석만 따로 그린 그림이 두 가지 나왔는데, 하나는 깎인 면을 살린 것이고 하나는 평면 도형이었습니다. Lal Logo는 앞의 그림에서, Neo Logo는 뒤의 그림에서 나왔습니다. 옛 파일은 지금도 모두 [Ethereum Classic Media Kit](mediaKit)에 있습니다.",
    firstLogo: {
      alt: "Ethereum Classic의 첫 로고",
      caption: "첫 로고, 2016년 7월",
    },
    neoLogo: {
      heading: "Neo Logo의 유래",
      origin:
        'Neo Logo는 2016년 b3n의 작업에서 시작되었습니다. dax-classix가 2016-08-12에 b3n의 평면 마크를 새 ethereumclassic.org의 헤더에 넣었고([커밋 7de9714](flatHeader)), 이틀 뒤 사이트 크레딧에 b3n이 "Logo Design & Graphics" 담당으로 올랐습니다([커밋 b903161](flatCredit)). 2016-08-23에는 arvicco가 b3n의 디자인 시트를 Media Kit에 추가했습니다([etc.svg](designSheet)). 시트에는 마크만 있는 것, 원 안에 넣은 것, 워드마크와 함께 놓은 것이 있으며, b3n이 서명과 함께 다음 메모를 남겼습니다.',
      picture: {
        alt: "b3n의 디자인 시트. 평면 로고만 있는 것, 원 안에 넣은 것, 워드마크와 함께 놓은 것이 있고 b3n의 서명이 있음",
        caption: "b3n의 디자인 시트, 2016년 8월",
      },
      kept: "사이트는 2019년과 2021년에 다시 만들어질 때도 헤더에 이 마크를 그대로 두었습니다([icons.js](flatIcons)).",
      redrawn:
        "2026년 10월 Istora가 이 마크를 Neo Logo로 다시 그렸습니다. 새 그림은 좌우 대칭이고 폭이 조금 더 넓으며, 너비가 높이의 0.618배, 즉 황금비입니다. 2027-01-01부터 이 사이트의 로고로 쓰이고 있습니다.",
    },
    lalLogo: {
      heading: "Lal Logo의 유래",
      origin:
        "입체 보석은 2016년 7월 첫 로고의 한가운데에 있었습니다. 2016-08-23에 arvicco가 주변의 그물을 빼고 보석만 Media Kit에 추가했습니다([커밋 19e45d1](gemAlone)). 누가 그렸는지는 Media Kit에 나와 있지 않습니다.",
      picture: {
        alt: "네 가지 초록색으로 된 2016년의 입체 보석과 그 아래의 Ethereum Classic 워드마크",
        caption: "원래의 보석, 2016년 8월",
      },
      rebuilt:
        "2026년에 lal이 Ethereum Classic이 이미 공개한 이미지를 바탕으로 보석을 벡터로 다시 만들었습니다([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "첫 로고, 점과 선으로 된 그물 안의 보석",
    logoEtc: "원래의 입체 보석, 초록색, 검은색, 흰색",
    logoWebsite: "옛 웹사이트의 평면 로고",
    logoMatte: "b3n의 2016년 평면 로고 디자인 시트",
    guide: "2025년 로고 브랜드 가이드(PDF)",
  },
  variants: {
    heading: "Neo Logo 변형",
    text: "Neo Logo는 세 가지 방식으로 그릴 수 있습니다. '솔리드'는 한 색으로 채운 것이고, '톤'은 윗조각이 더 밝고 V자 조각이 더 어두우며, '아웃라인'은 선 하나로만 그린 것입니다. 색을 고르면 미리보기와 다운로드 파일도 그 색으로 바뀝니다.",
    colour: "색상",
    custom: "사용자 지정 색상",
    showing: "Neo Logo를 '{name}'({hex}) 색상으로 표시하고 있습니다.",
    noScript: "파일은 Media Kit 그린입니다. 다른 색을 고르려면 JavaScript를 켜세요.",
    modes: {
      solid: "솔리드",
      tones: "톤",
      outline: "아웃라인",
    },
    swatches: {
      mediaKit: "Media Kit 그린",
      accentDark: "강조 그린, 다크",
      accentLight: "강조 그린, 라이트",
      ink: "잉크",
      paper: "페이퍼",
      white: "화이트",
      gold: "골드",
      purple: "퍼플",
      custom: "사용자 지정",
    },
  },
  usage: {
    heading: "로고 사용하기",
    text: "대부분의 경우 Neo Logo를 사용하세요. 어떤 색이든 쓸 수 있어 웹사이트, 앱, 문서는 물론 라이트 테마와 다크 테마가 모두 있는 곳에 어울립니다. 스티커, 주화, 굿즈처럼 클래식한 초록색 보석을 그대로 쓰고 싶을 때는 Lal Logo를 사용하세요.",
    rules: [
      "Neo Logo는 평면으로, 한 번에 한 가지 색으로만 사용하세요. 보통 초록색, 검은색, 흰색을 씁니다. 입체 면을 추가하지 마세요.",
      "Lal Logo는 풀 컬러 파일로만 사용하세요. 색을 바꾸거나 단색으로 만들거나 아웃라인으로 바꾸지 마세요.",
      "두 로고 모두 안쪽에 그라데이션을 넣지 마세요. 주변에 은은한 빛 효과를 주는 것은 괜찮습니다.",
      "로고 주변에는 사방으로 로고 너비의 절반 이상 여백을 두세요.",
      "화면에서는 높이 24 px, 인쇄물에서는 8 mm보다 작게 쓰지 마세요. 더 작으면 조각들이 붙어 보이기 시작합니다.",
      "파일을 있는 그대로 사용하세요. 로고를 다시 그리거나 늘리거나 회전하거나 기울이지 말고, 테두리나 그림자도 추가하지 마세요.",
      "복잡한 이미지 위나 다른 도형 안에 로고를 놓지 마세요.",
      "제품이나 회사가 Ethereum Classic을 대변하는 것처럼 보이게 로고를 사용하지 마세요.",
    ],
    terms:
      "두 로고 모두 출처를 밝히면 무료로 사용할 수 있습니다. 라이선스와 출처 표기 방법은 '{legal}' 페이지에 있습니다.",
    legal: "법적 고지",
  },
  colours: {
    heading: "색상",
    text: "이 사이트의 색상을 OKLCH로 표기하고 16진수 값을 함께 적었습니다. 기본은 다크 테마이고, 라이트 테마는 긴 글을 읽기 위한 것입니다. 면마다 강조색은 하나만 사용합니다. 퍼플과 골드는 Ethereum Classic이 이어받은 두 체인인 Ethereum과 Bitcoin을 나타내며, 선과 윤곽선에만 사용합니다.",
    token: "색상 토큰",
    dark: "다크",
    light: "라이트",
    copy: "복사",
    copied: "복사됨",
    copyLabel: "{value} 복사",
    names: {
      ink: ["잉크", "배경"],
      deep: ["딥", "한 단계 떠 있는 면"],
      accent: ["강조색", "링크, 강조 표시, 마크"],
      head: ["헤드", "제목과 잉크 위의 마크"],
      mediaKit: ["Media Kit 그린", "2016년 보석의 초록색, 변형의 기본색"],
      purple: ["퍼플", "Ethereum 쪽, 선에만 사용"],
      gold: ["골드", "Bitcoin 쪽, 선에만 사용"],
      fault: ["오류", "오류에만 사용"],
    },
  },
  type: {
    heading: "타이포그래피",
    text: "이 사이트는 네 가지 글꼴 패밀리를 사용하며, 모두 오픈 소스이고 사이트에서 직접 호스팅합니다. 라이선스는 '{legal}' 페이지에 있습니다.",
    legal: "법적 고지",
    roles: {
      display: "{family}, 디스플레이, 제목에 사용합니다.",
      text: "{family}, 텍스트, 읽는 글 전체에 사용합니다.",
      wordmark: "{family}, 워드마크, Poppins Light를 사용합니다.",
      figures: "{family}, 숫자, 수치와 라벨에 사용합니다.",
    },
  },
  mediaKit: {
    heading: "전체 Media Kit",
    text: "GitHub의 {repo} 저장소에는 원본 파일과 함께 워드마크, 'Powered by ETC' 버튼, 콘퍼런스 아트워크, 이전 브랜드 가이드가 있습니다. 이 페이지의 로고는 그중 다음 부분에서 나왔습니다:",
    repo: "ethereumclassic/Media_Kit",
  },
};
