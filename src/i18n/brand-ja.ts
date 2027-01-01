import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "ブランドとプレスキット",
  description:
    "Ethereum Classic のロゴ、色、書体。ダウンロードできるファイルと使用ルールも掲載しています。",
  lede: "Ethereum Classic のロゴ、色、フォントです。ここにあるものはすべて無料でダウンロードして使えます。",
  logos: {
    heading: "ロゴ",
    onLight: "明るい背景",
    onDark: "暗い背景",
    neoLogo: {
      name: "Neo Logo",
      credit: "原型は b3n による 2016 年の単色マーク、2026 年に Istora が再制作",
      text: "Neo Logo の原型は、b3n が 2016 年に最初の ethereumclassic.org のために描いたマークです。サイトのヘッダーで 10 年間使われました。2026 年に Istora がプロポーションを整えて描き直しました。フラットでどんな色にもできるため、明るい背景でも暗い背景でも、小さなサイズでも使えます。このサイトではヘッダー、フッター、アイコンに使っています。",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "原型は 2016 年のカット面のある宝石、2026 年に lal が再制作",
      text: "Lal Logo は、取引所や価格サイトで見かける、カット面のある緑の宝石です。Ethereum Classic がすでに公開しているロゴ画像をもとに、lal が 2026 年にきれいなベクターデータとして作り直しました。フルカラーの 1 種類だけで、ステッカー、コイン、グッズなど、おなじみの緑の宝石を使いたい場面に向いています。{pr} で Media Kit への追加が提案されています。",
      pr: "プルリクエスト 19",
      licence:
        "Ethereum Classic のロゴ (Ethereum Classic Media Kit、CC BY 4.0) をもとに作り直したベクターデータ。改変と再制作は lal のスタジオチーム (brolal) によるものです。",
    },
  },
  downloads: {
    label: "ダウンロード",
    svgGreen: "SVG、Media Kit グリーン",
    svgCurrent: "SVG、currentColor",
    svgBlack: "SVG、黒",
    svgWhite: "SVG、白",
    pngBlack: "PNG、黒、2048 px",
    pngWhite: "PNG、白、2048 px",
    svgFull: "SVG、フルカラー",
    pngFull: "PNG、フルカラー、2000 px",
    svg: "SVG",
  },
  history: {
    heading: "歴史",
    intro:
      "Ethereum Classic の最初のロゴは、点と線の網に囲まれた緑の宝石でした。フォーク前日の 2016-07-19 には、すでに ethereumclassic.org に載っていました ([コミット 968f048](firstLogo))。数週間後、宝石だけの図が 2 種類描かれました。カット面のあるものと、フラットなものです。前者が Lal Logo の、後者が Neo Logo の原型です。当時のファイルは今もすべて [Ethereum Classic Media Kit](mediaKit) にあります。",
    firstLogo: {
      alt: "Ethereum Classic の最初のロゴ",
      caption: "最初のロゴ、2016 年 7 月",
    },
    neoLogo: {
      heading: "Neo Logo の由来",
      origin:
        "Neo Logo は 2016 年の b3n の作品に始まります。dax-classix が 2016-08-12 に、b3n のフラットなマークを新しい ethereumclassic.org のヘッダーに入れました ([コミット 7de9714](flatHeader))。その 2 日後、サイトのクレジットに「Logo Design & Graphics」の担当として b3n の名前が載りました ([コミット b903161](flatCredit))。2016-08-23 には arvicco が b3n のデザインシートを Media Kit に加えました ([etc.svg](designSheet))。マーク単体、円の中に置いたもの、ワードマークと組み合わせたものが並び、b3n の署名と次のメモが添えられています。",
      picture: {
        alt: "b3n のデザインシート。フラットなロゴの単体、円の中に置いたもの、ワードマーク付きのものが並び、b3n の署名がある",
        caption: "b3n のデザインシート、2016 年 8 月",
      },
      kept: "サイトは 2019 年と 2021 年に作り直されましたが、ヘッダーのマークはそのまま引き継がれました ([icons.js](flatIcons))。",
      redrawn:
        "2026 年 10 月、Istora がこのマークを Neo Logo として描き直しました。新しい図は左右対称で、幅がわずかに広く、高さの 0.618 倍、つまり黄金比になっています。2027-01-01 からこのサイトのロゴです。",
    },
    lalLogo: {
      heading: "Lal Logo の由来",
      origin:
        "カット面のある宝石は、2016 年 7 月の最初のロゴの中央にありました。2016-08-23、arvicco が周りの網を外し、宝石だけを Media Kit に加えました ([コミット 19e45d1](gemAlone))。誰が描いたのか、Media Kit には書かれていません。",
      picture: {
        alt: "4 色の緑で描かれた 2016 年のカット面のある宝石と、その下の Ethereum Classic のワードマーク",
        caption: "元の宝石、2016 年 8 月",
      },
      rebuilt:
        "2026 年、lal が Ethereum Classic の公開済みの画像をもとに、宝石をベクターデータとして作り直しました ([README](lalReadme))。",
    },
  },
  folders: {
    logoNetwork: "最初のロゴ、点と線の網に囲まれた宝石",
    logoEtc: "カット面のある元の宝石、緑、黒、白",
    logoWebsite: "旧サイトのフラットなロゴ",
    logoMatte: "b3n による 2016 年のフラットなロゴのデザインシート",
    guide: "2025 年版ロゴのブランドガイド (PDF)",
  },
  variants: {
    heading: "Neo Logo のバリエーション",
    text: "Neo Logo には 3 つの描き方があります。「ソリッド」は 1 色のベタ塗り、「トーン」は上のパーツが明るく V 字のパーツが暗い配色、「アウトライン」は 1 本の線です。色を選ぶと、プレビューとダウンロードファイルもその色に変わります。",
    colour: "色",
    custom: "カスタムカラー",
    showing: "Neo Logo を「{name}」({hex}) で表示しています。",
    noScript:
      "ファイルは Media Kit グリーンです。別の色を選ぶには JavaScript を有効にしてください。",
    modes: {
      solid: "ソリッド",
      tones: "トーン",
      outline: "アウトライン",
    },
    swatches: {
      mediaKit: "Media Kit グリーン",
      accentDark: "アクセントグリーン、ダーク",
      accentLight: "アクセントグリーン、ライト",
      ink: "インク",
      paper: "ペーパー",
      white: "ホワイト",
      gold: "ゴールド",
      purple: "パープル",
      custom: "カスタム",
    },
  },
  usage: {
    heading: "ロゴの使い方",
    text: "ほとんどの用途には Neo Logo を使ってください。どんな色にもできるので、ウェブサイト、アプリ、文書のほか、ライトとダークの両方のテーマがあるものに向いています。ステッカー、コイン、グッズなどで、おなじみの緑の宝石をそのまま使いたいときは Lal Logo を使ってください。",
    rules: [
      "Neo Logo はフラットなまま、一度に 1 色だけで使ってください。通常は緑、黒、白のいずれかです。カット面は付けないでください。",
      "Lal Logo はフルカラーのファイルだけを使ってください。色を変えたり、1 色につぶしたり、アウトラインにしたりしないでください。",
      "どちらのロゴも、内側にグラデーションを入れないでください。周りにやわらかなグローを付けるのは問題ありません。",
      "ロゴの周りには、上下左右ともロゴの幅の半分以上の余白を取ってください。",
      "高さは画面で 24 px、印刷で 8 mm を下回らないようにしてください。それより小さいとパーツがくっついて見え始めます。",
      "ファイルはそのまま使ってください。ロゴを描き直したり、引き伸ばしたり、回転させたり、傾けたりしないでください。線やドロップシャドウも加えないでください。",
      "要素の多い画像の上や、別の図形の中にロゴを置かないでください。",
      "製品や企業が Ethereum Classic を代表しているかのように見せるためにロゴを使わないでください。",
    ],
    terms:
      "どちらのロゴも、クレジットを表示すれば無料で使えます。ライセンスとクレジットの書き方は「{legal}」のページにあります。",
    legal: "法的事項",
  },
  colours: {
    heading: "色",
    text: "このサイトの色を OKLCH で示し、16 進数の値も併記しています。基本はダークテーマで、ライトテーマは長い文章を読むためのものです。1 つの面に使うアクセントカラーは 1 色です。パープルは Ethereum、ゴールドは Bitcoin を表します。どちらも Ethereum Classic の系譜の元になったチェーンで、この 2 色は線と輪郭だけに使います。",
    token: "カラートークン",
    dark: "ダーク",
    light: "ライト",
    copy: "コピー",
    copied: "コピー済み",
    copyLabel: "{value} をコピー",
    names: {
      ink: ["インク", "背景"],
      deep: ["ディープ", "一段上に重なる面"],
      accent: ["アクセント", "リンク、強調、マーク"],
      head: ["ヘッド", "見出しと、インクの上のマーク"],
      mediaKit: ["Media Kit グリーン", "2016 年の宝石の緑、バリエーションの初期設定の色"],
      purple: ["パープル", "Ethereum の側、線のみ"],
      gold: ["ゴールド", "Bitcoin の側、線のみ"],
      fault: ["エラー", "エラー表示のみ"],
    },
  },
  type: {
    heading: "タイポグラフィ",
    text: "このサイトでは 4 つのフォントファミリーを使っています。すべてオープンソースで、このサイト自身から配信しています。ライセンスは「{legal}」のページにあります。",
    legal: "法的事項",
    roles: {
      display: "{family}、ディスプレイ用、見出しに使用。",
      text: "{family}、テキスト用、読む文章すべてに使用。",
      wordmark: "{family}、ワードマーク用、Poppins Light を使用。",
      figures: "{family}、数字用、数値とラベルに使用。",
    },
  },
  mediaKit: {
    heading: "Media Kit の全体",
    text: "GitHub の {repo} リポジトリには、元のファイルのほか、ワードマーク、「Powered by ETC」ボタン、カンファレンスのアートワーク、以前のブランドガイドがあります。このページのロゴの元になっているのは次の部分です：",
    repo: "ethereumclassic/Media_Kit",
  },
};
