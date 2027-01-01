import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "2027 年クライアント多様化の取り組み",
  description:
    "PQAI とは何か、Ethereum Classic の Wasp と Stinger のフォークはいつ予定されているか、5 つのクライアントそれぞれをインストール、更新、フォローする方法を説明します。",
  dek: "Ethereum Classic はまもなく、耐量子かつ AI に対して安全にするための 2 つのプロトコルアップグレード、Wasp と Stinger を実施します。",
  goal: "現在、ネットワークの大部分は Core-Geth を動かしています。大半の運用者が別のクライアントに切り替えれば、ネットワークはより安全になります。このページでは、5 つのクライアントへの均等な分散に向けた進み具合を追い、それぞれの実行手順を紹介します。",
  newTab: "(新しいタブで開きます)",
  timeline: {
    label: "2 つのフォークまでの道のり",
    today: { name: "現在", when: "Spiral の規則" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "稼働中、誰でも参加可能",
        testnet: "2027 年 2 月上旬",
        mainnet: "2027 年第 1 四半期",
      },
      stinger: { fork: "2027 年第 2 四半期" },
    },
  },
  choose: "クライアントを選ぶ",
  what: {
    heading: "PQAI とは",
    lead: "PQAI は post-quantum (耐量子) と AI の略です。Ethereum Classic のアカウントを、量子コンピューターが偽造できない署名に移行する計画です。",
    items: {
      risk: {
        title: "リスク",
        text: "すべてのアカウントは ECDSA で署名しています。十分に大きな量子コンピューターがあれば破られる可能性があり、より速い攻撃を探すために AI も使われています。",
      },
      operators: {
        title: "ノード運用者",
        text: "ノードを動かしている場合は、各フォークの前に更新してください。ETC を保有しているだけなら、今のところ何もする必要はありません。",
      },
      wasp: {
        title: "最初は Wasp",
        text: "[Wasp](/wasp/) は、既存のアドレスがコントラクトコードを実行できるようにして Stinger への下地を整え、ベースフィーをゼロに固定します。すべてのノード運用者は、フォーク前に新しいリリースにアップグレードする必要があります。アップグレードしないノードはネットワークに追随できなくなります。",
      },
      stinger: {
        title: "Stinger で新しい署名を追加",
        text: "[Stinger](/stinger/) により、各アカウントはアドレスを保ったまま、量子コンピューターに耐えるように作られた署名に移行できます。",
      },
    },
    learn: "詳しく見る",
    more: {
      ecips: "ECIP",
      discussion: "ECIP の議論",
      calls: "コミュニティコール",
      info: "PQAI 情報",
    },
  },
  figure: {
    label: "2027 年の初めから目標までの各クライアントの割合",
    nav: "手順を表示するクライアントを選ぶ",
    today: "現在",
    acceptable: "目標",
    acceptableWhy:
      "半数未満なら、1 つのクライアントの不具合でネットワークの大部分が巻き込まれることはありません。",
    ideal: "理想",
    idealShare: "各クライアント 20%",
    idealWhy:
      "5 つの均等な割合です。どれか 1 つのクライアントが故障しても、80% のノードは動き続けます。",
    nodes: "{count} ノード",
    share: "{name} は {share}",
  },
  draw: {
    heading: "あなたのクライアントを見つける",
    plain:
      "個人の利用者なら、Core-Geth 以外の 4 つのうち 1 つを選びます。多くの利用者を抱えるプールや取引所を運営するなら、5 つのうち任意の 3 つを選びます。",
    roles: {
      solo: {
        name: "個人の利用者です",
        about: "少数派のクライアントを無作為に 1 つ選ぶことをお勧めします。",
        why: "Core-Geth 以外のノードが 1 つ増えるごとに、ネットワークは均等な分散に近づきます。",
      },
      pool: {
        name: "多くの利用者を抱えるプールや取引所を運営しています",
        about: "無作為に 3 つのクライアントを選ぶことをお勧めします。",
        why: "1 つが同期から外れても、一致している他の 2 つにすぐ切り替えられます。",
      },
    },
  },
  why: {
    heading: "フォークの前に準備を",
    items: {
      update: {
        title: "全員の更新が必要",
        text: "直近のハードフォークは 2024 年 2 月の [Spiral](/spiral/) でした。Wasp が有効になると、古いバージョンは同期できなくなります。",
      },
      practise: {
        title: "今のうちに練習",
        text: "現在、5 つのクライアントは Spiral に対応しているので、次のフォークまで十分な時間の余裕をもって、切り替え、同期、更新ができます。",
      },
      follow: {
        title: "リリースをフォロー",
        text: "Wasp は、まだ公開されていない新しいバージョンに含まれます。[購読](/feeds/pqai.xml)して知らせを受け取り、公開されたらアップグレードしてください。",
      },
    },
  },
  pick: {
    heading: "クライアントを選ぶ",
    methods: { source: "ソース", binary: "バイナリ", nix: "Nix", docker: "Docker" },
    missing: {
      source: "ソースはまだありません",
      binary: "バイナリはまだありません",
      nix: "動作する Nix パッケージはまだありません",
      docker: "Docker イメージはまだありません",
    },
    docs: "{name} のインストール手順",
    guide: "Kevin Lord によるステップごとのガイド",
    options: { mordor: "Mordor テストネット", mine: "マイニング", ports: "他と併用" },
    install: "インストール",
    installStart: "インストールして起動",
    start: "起動",
    update: {
      binary:
        "更新するには、ノードを停止し、もう一度インストールしてから起動します。チェーンデータは残ります。",
      source: "更新するには、ノードを停止し、次を実行してから起動します",
      nix: "更新するには、新しいバージョンとハッシュ (どちらもここに入力済み) を入れて、次を実行します",
      docker: "更新するには、次を実行してもう一度インストールします。チェーンデータは残ります。",
    },
    mining:
      "支払いを受けるアドレスを入力してください。マイナーは RPC ポートから作業を取得します。このポートにはこのマシンからのみ接続できます。",
    release: "リリース",
    maintainedBy: "メンテナー",
    noRelease: "まだなし",
    follow: "更新をフォロー",
    feed: "RSS で {name} のリリース",
    email: "GitHub からのメール",
    emailHow: "リポジトリで Watch、Custom、Releases を選びます。",
    all: "5 つすべてとフォークの日程を RSS で",
    more: "その他",
    page: "概要",
    docsSite: "ドキュメント",
    repo: "GitHub",
    copy: "コピー",
    copied: "コピー済み",
    manual: "ここには {tag} 用のコマンドがありません。リリースページから入手してください。",
    clients: {
      "core-geth": {
        about:
          "Ethereum Classic などのプルーフ・オブ・ワークのチェーン向けの go-ethereum の派生版で、Go で書かれています。",
        wasp: "ブランチ上",
        notes: {
          source: "Git、Go、C コンパイラーが必要です。",
        },
      },
      fukuii: {
        about:
          "Scala で書かれた独立したクライアントで、Input Output の Mantis を引き継いでいます。",
        wasp: "リリースに含むが無効",
        feedNote: "ナイトリービルドも配信されます。",
        notes: {
          binary:
            "Java 25 以降が必要です。1.0 より前のデータは開けないため、該当するノードは同期し直します。",
          source: "Git、Java 25、sbt が必要です。",
          docker: "RPC はコンテナ内でのみ応答します。",
        },
        mining:
          "支払いを受けるアドレスを入力してください。マイナーはポート 8546 の RPC か、ポート 8008 の Stratum を使います。Stratum では各マイナーが自分のアドレスでログインします。",
      },
      "geth-classic": {
        about:
          "Go Ethereum Classic の略です。Go で書かれた現行の go-ethereum に Ethereum Classic の規則を加えたものです。",
        wasp: "ブランチ上",
        notes: {
          source:
            "Git、Go 1.25 以降、C コンパイラーが必要です。Core-Geth を動かしていたマシンではそのデータを引き継ぐため、先に Core-Geth を停止してコピーを保存してください。",
          binary:
            "Core-Geth を動かしていたマシンではそのデータを引き継ぐため、先に Core-Geth を停止してコピーを保存してください。",
          nix: "Core-Geth を動かしていたマシンではそのデータを引き継ぐため、先に Core-Geth を停止してコピーを保存してください。",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "C# で書かれた Nethermind クライアントに、Ethereum Classic の規則を追加するプラグインを組み合わせたものです。",
        wasp: "ブランチ上",
        notes: {
          source:
            "これはプラグインのみをビルドします。バイナリからインストールした Nethermind 向けです。Git と .NET SDK が必要です。",
        },
      },
      retc: {
        about:
          "Rust で書かれた Reth クライアントに、プルーフ・オブ・ワークと Ethereum Classic の規則を追加したものです。",
        wasp: "ブランチ上",
        notes: {
          binary:
            "プロジェクトは実験的なものとしています。AVX2 対応の x86-64 プロセッサ、glibc 2.34 以降、ダウンロードの検証用に GitHub CLI が必要です。初回の同期ではチェーン全体を再実行するか、`retc download` で取得したスナップショットから開始します。",
          source:
            "プロジェクトは実験的なものとしています。Git と Rust 1.100 以降が必要です。初回の同期ではチェーン全体を再実行するか、`retc download` で取得したスナップショットから開始します。",
        },
      },
    },
  },
};
