import { localized } from "./merge";
import { localeUi } from "./ui-locales";

const en = {
  search: {
    start: {
      wiki: "Explore",
      ecips: "ECIPs",
      news: "News",
      faqs: "FAQs",
      all: "Every Page",
    },
    startLabel: "Places to start",
  },
  stats: {
    kicker: "Network",
    title: "Statistics",
    description: "Live network figures, content counts and traffic for ethereumclassic.org.",
    overview: {
      charts: "Charts",
      websitePages: "Pages",
      allFigures: "Every live figure, the nodes and the mining pools",
      allCharts: "Every chart",
      allWebsite: "Content counts and traffic",
    },
    networkTitle: "Network Statistics",
    networkDescription:
      "Live Ethereum Classic network figures, where the nodes run and the daily chain metrics.",
    websiteTitle: "Website Statistics",
    websiteDescription: "Content counts and traffic for ethereumclassic.org.",
    tabs: { network: "Network", website: "Website" },
    dek: "Snapshot {time}. The live figures update while the page is open.",
    live: "Live",
    trend: { change: "{change} over {days} days" },
    daily: "Daily Figures",
    attribution: {
      one: "Source",
      many: "{n} sources",
      heading: "Sources",
      stale: "stale",
      agreed: "Drawn at random for this reading, and in agreement on it.",
    },
    network: "Network",
    pools: "Mining Pools",
    history: {
      page: "Network Charts",
      pageDescription:
        "The history of Ethereum Classic's network figures, from public records and the site's live figures.",
      dek: "Drag across a chart to zoom into a span of time.",
      groups: {
        market: "Market",
        mining: "Mining",
        blocks: "Blocks",
        fees: "Fees",
        issuance: "Issuance",
        activity: "Activity",
        "node-counts": "Nodes",
      },
      titles: {
        priceUsd: "Price",
        priceChange24h: "Price Change over 24 Hours",
        marketCapUsd: "Market Cap",
        hashrate: "Hashrate",
        difficulty: "Difficulty",
        totalDifficulty: "Cumulative Work",
        workShareOfEthFreeze: "Work against Ethereum's Freeze",
        blocksPerDay: "Blocks a Day",
        blockTime: "Block Time",
        blockTimeMax: "Longest Block Time of the Day",
        blockTimeHigh: "Highest Average Block Time of the Day",
        blockFullness: "Block Fullness",
        gasPrice: "Recommended Gas Price",
        averageGasPrice: "Average Gas Price Paid",
        averageGasUsed: "Average Gas Used a Block",
        averageGasLimit: "Average Gas Limit",
        averageBlockSize: "Average Block Size in Bytes",
        transactionFees: "Transaction Fees a Day",
        averageTransactionFee: "Average Transaction Fee",
        supply: "Supply",
        supplyCapShare: "Share of the Supply Cap Issued",
        blocksToNextEra: "Blocks to the Next Reduction",
        daysToNextEra: "Days to the Next Reduction",
        transactions24h: "Transactions a Day",
        transactionsTotal: "Total Transactions",
        accounts: "Accounts",
        accountsPerDay: "New Accounts a Day",
        addresses: "Addresses",
        activeAddresses: "Addresses Sending a Day",
        pendingTransactions: "Pending Transactions",
      },
      notes: {
        priceUsd:
          "The price at the end of each UTC day. Days before 2025-11-20 are CoinMarketCap's daily close, from ETC's first trading day on 2016-07-24, and later days are CoinGecko's price at 00:00 UTC of the next day, the same moment. CoinMarketCap averages many markets, and in June and December 2017 its close ran about 7 to 8 percent above the dollar close on single exchanges such as Bitfinex.",
        priceChange24h:
          "Each UTC day's change from the day before, in percent. Through 2025-11-20 it is worked out from CoinMarketCap's daily closes, and later from CoinGecko's.",
        marketCapUsd:
          "The market cap at the end of each UTC day. Days before 2025-11-20 are CoinMarketCap's, its daily close times the circulating supply it counted, kept where that supply is within 1 percent of the ETC the chain had issued. Other days are CoinMarketCap's close times the chain's own supply on that day, and a day is left out when the chain's supply for it is not yet known. From early 2020 to mid 2021 CoinMarketCap counted a supply that stood still, up to 9 percent short of the chain's. Later days are CoinGecko's.",
        hashrate: "Each UTC day's last difficulty over its block time.",
        difficulty: "The difficulty of each UTC day's last block.",
        totalDifficulty: "The cumulative work at each UTC day's last block.",
        workShareOfEthFreeze:
          "The cumulative work at each UTC day's last block as a percent of Ethereum's 58.75 ZH.",
        blocksPerDay: "Each UTC day's last block less the last block of the day before.",
        blockTime: "Each UTC day's seconds over its blocks.",
        blockTimeMax:
          "The longest wait between one block and the next in each UTC day, by the blocks' own timestamps, counted on the day of the later block.",
        blockTimeHigh:
          "The highest of each UTC day's block time readings. A reading is the average over the 2,000 blocks before it, about seven hours, so this is the slowest stretch of the day. The longest wait for a single block is the chart above.",
        blockFullness: "Gas used over the gas limit across each UTC day, in percent.",
        averageGasPrice:
          "The mean gas price of the transactions in each UTC day, in gwei, each transaction counted once whatever gas it used. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        averageGasUsed:
          "The mean gas used by the blocks in each UTC day. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        averageGasLimit:
          "The mean gas limit of the blocks in each UTC day. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        averageBlockSize:
          "The mean size of the blocks in each UTC day, in bytes. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        transactionFees:
          "The fees of every transaction in each UTC day added up, in ETC. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        averageTransactionFee:
          "The mean fee of the transactions in each UTC day, the gas each used times its gas price, in ETC. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        supply:
          "ETC issued to the last block of each UTC day. That is the genesis allocation plus every block reward under ECIP-1017 and every uncle reward, counted block by block from genesis.",
        supplyCapShare: "The supply as a percent of the 210,700,000 ETC cap.",
        blocksToNextEra: "Blocks from each UTC day's last block to the next ECIP-1017 era.",
        daysToNextEra: "Those blocks at the day's block time, in days.",
        transactions24h: "Transactions in each UTC day.",
        transactionsTotal: "Transactions to the end of each UTC day.",
        accounts: "The accounts that have sent at least one transaction.",
        accountsPerDay:
          "Each UTC day's account count less the count of the day before, the accounts that sent their first transaction that day.",
        addresses:
          "Every address the explorer has indexed, whether or not it ever sent a transaction. Contracts and addresses that only received are counted, so it runs to about sixty times the accounts above. The explorer keeps no past days of it.",
        activeAddresses:
          "The addresses that sent at least one transaction in each UTC day. Days on which Blockscout's count of blocks differs from the chain's are left out.",
        pendingTransactions:
          "Transactions waiting to be mined, each UTC day's mean of a sample every 15 minutes from the pools of a set of nodes. A node sees only its own pool, and no one sees every transaction waiting on the network.",
      },
      chart: {
        ranges: { week: "Week", month: "Month", year: "Year", all: "All" },
        range: "Range",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        earlier: "Earlier",
        later: "Later",
        reset: "Reset zoom",
        keys: "Arrow keys move the readout, plus and minus zoom, zero resets.",
        none: "no value",
        summary: "{label} from {from} to {to}, between {low} and {high}.",
        liveNone: "The points since publication load with JavaScript.",
        empty: "No history yet. The points start with the live figures.",
      },
    },
    networkNote: "The daily figures of {date}, from the monthly metrics.",
    networkEmpty:
      "No network history in this build. Monthly hashrate, difficulty and supply land here once the batch writes them.",
    content: "Content",
    traffic: "Traffic",
    trafficEmpty: "No traffic data in this build.",
    type: "Type",
    pages: "Pages",
    stubs: "Stubs",
    total: "Total",
    pageViews: "Page views",
    visitors: "Visitors",
    etcSupply: "ETC Supply",
    sourceNames: {
      headers: "Every block header and its uncles, read from public ETC nodes",
      archive: "Block archive",
      blockscoutCharts: "Blockscout charts",
      schedule: "ECIP-1017 reward schedule",
      blockList: "Block list from Blockscout and public nodes",
      firstBlock: "Block 1",
      supply:
        "Genesis allocation plus ECIP-1017 rewards to this block, uncles counted in BigQuery to block {block}",
    },
    liveNotes: {
      blockTimeMax:
        "The longest gap between the timestamps of two consecutive blocks in the last 24 hours.",
      blockFullness: "The mean from eth_feeHistory over about the last 24 hours of blocks.",
      pendingTransactions:
        "Transactions waiting in the pools of these nodes, the middle of their answers, averaged over up to 24 hours.",
    },
    victory: {
      heading: "Projected Vindication Day",
      reached: "ETC has passed Ethereum’s cumulative work at the Merge.",
      needs: "A projection needs both cumulative work and a positive ETC hashrate.",
      work: "Cumulative work",
      hashrate: "Hashrate",
      merge: "The Merge",
      ethHashrate: "Ethereum’s daily hashrate until the Merge",
      note: "ETC’s cumulative work is {work}. At a constant {rate} it passes the {threshold} Ethereum had at the Merge on this date, and changes in hashrate move the estimate. ZH means 10²¹ hashes. Ethereum’s work is estimated from its daily hashrate and held constant after the Merge.",
      projection: "Projection",
      etc: "Ethereum Classic",
      eth: "Ethereum mainnet",
      summary:
        "ETC work rises from {work} to Ethereum’s Merge threshold of {threshold} by {date} at {rate}.",
    },
    figures: {
      height: "Block height",
      hashrate: "Hashrate",
      difficulty: "Difficulty",
      supply: "Supply",
      transactions: "Transactions",
    },
    trafficView: {
      range: "The last {days} days, {from} to {to}, unless a part says otherwise.",
      note: "The counts include bots and crawlers.",
      viewsWindow: "Page views, 28 days",
      visitorsDay: "Visitors a day",
      countriesCount: "Countries",
      trendHeading: "Daily Page Views and Visitors",
      trendText:
        "Every day on record, {from} to {to}. Visitor counts start on {visitorsFrom}. The shaded band is the last 28 days.",
      trendLabel:
        "Line chart of daily page views and visitors from {from} to {to}. Page views ran from {minViews} to {maxViews} a day, highest on {maxDate}. Visitors ran from {minVisitors} to {maxVisitors} a day.",
      noVisitors: "no count",
      window: "28 days",
      countriesHeading: "Readers by Country",
      countriesText: "Page views by country over the last 28 days.",
      mapLabel: "World map of page views by country. The largest are {list}.",
      country: "{name}, {n} page views",
      countriesList: "Top 10 countries",
    },
  },
  contributors: {
    kicker: "People",
    title: "Website Contributors",
    description: "Everyone credited on ethereumclassic.org.",
    dek: "{n} people have written or edited ethereumclassic.org since 2016 and this site since 2026.",
    name: "Name",
    edits: "Edits",
    pages: "Pages",
    first: "First",
    last: "Last",
    profile: "Profile",
    github: "GitHub",
    help: "Help edit this site. The source is on {github} and the rules are in the {policy}.",
    policy: "Listing and Publication Policy",
    thirdParty: "Third-Party Assets",
    thirdPartyDek: "Work by others that this site uses. Their licences are on the {legal} page.",
    legal: "Legal",
    fonts: "The fonts {families}, under the {licence}.",
    ofl: "SIL Open Font License 1.1",
  },
  about: {
    kicker: "Site",
    title: "About This Website",
    description:
      "A bit of background on the Ethereum Classic website itself, including a list of contributors.",
    intro:
      "Since the creation of Ethereum Classic, ethereumclassic.org has served as an unofficial source of information about the project, and has been maintained by various community members throughout the years.",
    source:
      "In 2026 the site was rebuilt as a wiki of linked pages. Its source is on {github}, and the {policy} sets what it lists and how.",
    policy: "Listing and Publication Policy",
    wallTitle: "Thanks to Our Contributors",
    wallDek:
      "{n} people have written or edited the site since 2016. Their edits, pages and years are on {table}.",
    table: "the Website Contributors page",
  },
  atlas: {
    kicker: "Explore",
    dek: "Each dot is a page, post or video, coloured by type and larger the more links it has. Pages that link to each other sit close together, and a paler dot is a stub.",
  },
  notFound: {
    title: "Page Not Found",
    description: "This page does not exist.",
    before: "Nothing lives at",
    here: "this address",
    after: ". The old site's pages moved, and most have a new home.",
    logo: "Ethereum Classic logo",
    split:
      "Block 1,920,000. The other chain went that way. This one kept every block it had, and this address was never in any of them. Code is Law.",
    videos: {
      title: "Video Not Found",
      description: "This video is not here or is no longer available.",
      text: "This video is not here. It was never at this address, or it is no longer available where it was posted.",
      all: "All videos",
      latest: "Latest Videos",
    },
  },
};

export type PagesUi = typeof en;

const ja: PagesUi = {
  search: {
    start: {
      wiki: "探索",
      ecips: "ECIP",
      news: "ニュース",
      faqs: "よくある質問",
      all: "すべてのページ",
    },
    startLabel: "ここから始める",
  },
  stats: {
    kicker: "ネットワーク",
    title: "統計",
    description: "ethereumclassic.org のネットワークの数値、コンテンツの数、アクセス数。",
    overview: {
      charts: "チャート",
      websitePages: "ページ",
      allFigures: "ライブの数値すべて、ノード、マイニングプール",
      allCharts: "すべてのチャート",
      allWebsite: "コンテンツの数とアクセス数",
    },
    networkTitle: "ネットワーク統計",
    networkDescription:
      "Ethereum Classic ネットワークのライブの数値、ノードの所在地、日次のチェーン指標。",
    websiteTitle: "ウェブサイト統計",
    websiteDescription: "ethereumclassic.org のコンテンツの数とアクセス数。",
    tabs: { network: "ネットワーク", website: "ウェブサイト" },
    dek: "{time} 時点の数値です。ページを開いている間、ライブの数値は更新されます。",
    live: "ライブ",
    trend: { change: "{days} 日間で {change}" },
    daily: "日次の数値",
    attribution: {
      one: "出典",
      many: "出典 {n} 件",
      heading: "出典",
      stale: "古い",
      agreed: "この値のために無作為に選ばれ、いずれも同じ値を返しています。",
    },
    network: "ネットワーク",
    pools: "マイニングプール",
    history: {
      page: "ネットワークのチャート",
      pageDescription:
        "Ethereum Classic のネットワーク数値の推移。公開の記録と、このサイトのライブの数値をもとにしています。",
      dek: "チャートの上をドラッグすると、その期間を拡大できます。",
      groups: {
        market: "市場",
        mining: "マイニング",
        blocks: "ブロック",
        fees: "手数料",
        issuance: "発行",
        activity: "利用状況",
        "node-counts": "ノード",
      },
      titles: {
        priceUsd: "価格",
        priceChange24h: "24時間の価格の変動",
        marketCapUsd: "時価総額",
        hashrate: "ハッシュレート",
        difficulty: "難易度",
        totalDifficulty: "累積の仕事量",
        workShareOfEthFreeze: "Ethereum が止まった時点に対する仕事量",
        blocksPerDay: "1日のブロック数",
        blockTime: "ブロック時間",
        blockTimeMax: "1日の最長のブロック時間",
        blockTimeHigh: "1日の平均ブロック時間の最高値",
        blockFullness: "ブロック使用率",
        gasPrice: "推奨ガス価格",
        averageGasPrice: "支払われたガス価格の平均",
        averageGasUsed: "1ブロックあたりの平均ガス使用量",
        averageGasLimit: "平均ガス上限",
        averageBlockSize: "平均ブロックサイズ（バイト）",
        transactionFees: "1日のトランザクション手数料",
        averageTransactionFee: "平均トランザクション手数料",
        supply: "供給量",
        supplyCapShare: "供給量の上限に対する発行済みの割合",
        blocksToNextEra: "次の削減までのブロック数",
        daysToNextEra: "次の削減までの日数",
        transactions24h: "1日のトランザクション数",
        transactionsTotal: "トランザクション総数",
        accounts: "アカウント",
        accountsPerDay: "1日の新規アカウント数",
        addresses: "アドレス",
        activeAddresses: "1日の送信アドレス数",
        pendingTransactions: "保留中のトランザクション",
      },
      notes: {
        priceUsd:
          "UTC での各日の終わりの価格です。2025年11月20日より前は、ETC の取引初日である2016年7月24日からの CoinMarketCap の日次終値です。それ以降は CoinGecko の翌日 00:00 UTC の価格で、時点は同じです。CoinMarketCap は多くの市場を平均しており、2017年6月と12月の終値は、Bitfinex など個別の取引所のドル建て終値を約7～8%上回っていました。",
        priceChange24h:
          "UTC での各日の前日からの変動率（%）です。2025年11月20日までは CoinMarketCap の日次終値から、その後は CoinGecko の価格から計算しています。",
        marketCapUsd:
          "UTC での各日の終わりの時価総額です。2025年11月20日より前は CoinMarketCap の値で、日次終値に同社が集計した循環供給量を掛けたものです。この値は、その供給量とチェーンが発行済みの ETC との差が1%以内の日に使っています。ほかの日は、CoinMarketCap の終値にその日のチェーン自体の供給量を掛けています。その日のチェーンの供給量がまだわからない場合は除いています。2020年初めから2021年半ばまで、CoinMarketCap が集計した供給量は変わらないままで、チェーンの供給量より最大9%少なくなっていました。それ以降の日は CoinGecko の値です。",
        hashrate: "UTC での各日の最後の難易度を、その日のブロック時間で割った値です。",
        difficulty: "UTC での各日の最後のブロックの難易度です。",
        totalDifficulty: "UTC での各日の最後のブロックまでの累積の仕事量です。",
        workShareOfEthFreeze:
          "UTC での各日の最後のブロックまでの累積の仕事量を、Ethereum の 58.75 ZH に対する割合（%）で示します。",
        blocksPerDay:
          "UTC での各日の最後のブロックの番号から、前日の最後のブロックの番号を引いた数です。",
        blockTime: "UTC での各日の秒数を、その日のブロック数で割った値です。",
        blockTimeMax:
          "UTC での各日で、あるブロックから次のブロックまでの間隔が最も長かったものです。ブロック自体のタイムスタンプで測り、後のブロックの日に数えています。",
        blockTimeHigh:
          "UTC での各日に記録したブロック時間のうち最も高い値です。1回の記録は直前の 2,000 ブロック（約7時間分）の平均なので、その日で最も遅かった時間帯を表します。1つのブロックを待った最長の時間は、上のチャートにあります。",
        blockFullness: "UTC での各日全体のガス使用量を、ガス上限に対する割合（%）で示します。",
        averageGasPrice:
          "UTC での各日のトランザクションのガス価格の平均（gwei）です。使ったガスの量にかかわらず、どのトランザクションも1件として数えています。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        averageGasUsed:
          "UTC での各日のブロックが使ったガスの平均です。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        averageGasLimit:
          "UTC での各日のブロックのガス上限の平均です。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        averageBlockSize:
          "UTC での各日のブロックの平均サイズ（バイト）です。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        transactionFees:
          "UTC での各日の全トランザクションの手数料の合計（ETC）です。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        averageTransactionFee:
          "UTC での各日のトランザクション手数料の平均（ETC）です。手数料は、各トランザクションが使ったガスにそのガス価格を掛けたものです。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        supply:
          "UTC での各日の最後のブロックまでに発行された ETC です。ジェネシスでの割り当てに、ECIP-1017 に基づくすべてのブロック報酬とすべてのアンクル報酬を加えたもので、ジェネシスから1ブロックずつ数えています。",
        supplyCapShare: "上限の 210,700,000 ETC に対する供給量の割合（%）です。",
        blocksToNextEra:
          "UTC での各日の最後のブロックから、ECIP-1017 の次の報酬期までのブロック数です。",
        daysToNextEra: "上のブロック数を、その日のブロック時間で日数に換算したものです。",
        transactions24h: "UTC での各日のトランザクション数です。",
        transactionsTotal: "UTC での各日の終わりまでのトランザクションの総数です。",
        accounts: "トランザクションを1回以上送信したことのあるアカウントの数です。",
        accountsPerDay:
          "UTC での各日のアカウント数から前日の数を引いたもので、その日に初めてトランザクションを送信したアカウントの数です。",
        addresses:
          "トランザクションを送信したことがあるかどうかにかかわらず、エクスプローラーがインデックスに登録したすべてのアドレスです。コントラクトや受け取りだけのアドレスも含むため、上のアカウント数の約60倍になります。エクスプローラーは過去の日の値を保存していません。",
        activeAddresses:
          "UTC での各日にトランザクションを1回以上送信したアドレスの数です。Blockscout のブロック数がチェーンのブロック数と異なる日は除いています。",
        pendingTransactions:
          "ブロックに取り込まれるのを待っているトランザクションの数です。複数のノードのプールから15分ごとに取った値を、UTC での1日ごとに平均しています。ノードに見えるのは自分のプールだけで、ネットワーク全体で待っているトランザクションをすべて見られる人はいません。",
      },
      chart: {
        ranges: { week: "1週間", month: "1か月", year: "1年", all: "すべて" },
        range: "期間",
        zoomIn: "拡大",
        zoomOut: "縮小",
        earlier: "前へ",
        later: "次へ",
        reset: "拡大をリセット",
        keys: "矢印キーで読み取り位置を動かし、プラスとマイナスで拡大縮小し、0 でリセットします。",
        none: "値なし",
        summary: "{from} から {to} までの {label}。{low} から {high} の間。",
        liveNone: "公開以降の点は JavaScript で読み込みます。",
        empty: "まだ推移はありません。点はライブの数値から始まります。",
      },
    },
    networkNote: "{date} の日次の数値です。月次の集計から取っています。",
    networkEmpty:
      "このビルドにはネットワークの履歴がありません。月次のハッシュレート、難易度、供給量は集計が書き出された後にここに載ります。",
    content: "コンテンツ",
    traffic: "アクセス",
    trafficEmpty: "このビルドにはアクセスのデータがありません。",
    type: "種類",
    pages: "ページ",
    stubs: "書きかけ",
    total: "合計",
    pageViews: "ページビュー",
    visitors: "訪問者",
    etcSupply: "ETC の供給量",
    sourceNames: {
      headers: "公開 ETC ノードから読み取った、すべてのブロックヘッダーとそのアンクル",
      archive: "ブロックのアーカイブ",
      blockscoutCharts: "Blockscout のチャート",
      schedule: "ECIP-1017 の報酬スケジュール",
      blockList: "Blockscout と公開ノードのブロック一覧",
      firstBlock: "ブロック 1",
      supply:
        "ジェネシスでの割り当てに、このブロックまでの ECIP-1017 の報酬を加えた値。アンクルはブロック {block} まで BigQuery で集計",
    },
    liveNotes: {
      blockTimeMax:
        "直近24時間で、連続する2つのブロックのタイムスタンプの間隔が最も長かったものです。",
      blockFullness: "直近約24時間分のブロックについて、eth_feeHistory から求めた平均です。",
      pendingTransactions:
        "これらのノードのプールで待っているトランザクションの数です。各ノードの回答の中央値を取り、最大24時間分を平均しています。",
    },
    victory: {
      heading: "ETC の正しさが証明される日（予測）",
      reached: "ETC の累積の仕事量は、The Merge 時点の Ethereum を超えました。",
      needs: "予測には、累積の仕事量と、ゼロより大きい ETC のハッシュレートの両方が必要です。",
      work: "累積の仕事量",
      hashrate: "ハッシュレート",
      merge: "The Merge",
      ethHashrate: "The Merge までの Ethereum の日次ハッシュレート",
      note: "ETC の累積の仕事量は {work} です。ハッシュレートが {rate} のまま変わらなければ、The Merge 時点の Ethereum の {threshold} をこの日に超えます。ハッシュレートが変わると、予測日も動きます。ZH は 10²¹ ハッシュを表します。Ethereum の仕事量は日次のハッシュレートから推定したもので、The Merge の後は一定としています。",
      projection: "予測",
      etc: "Ethereum Classic",
      eth: "Ethereum メインネット",
      summary:
        "ETC の仕事量は、{rate} で {work} から増え、{date} までに The Merge 時点の Ethereum の水準である {threshold} に達します。",
    },
    figures: {
      height: "ブロック高",
      hashrate: "ハッシュレート",
      difficulty: "難易度",
      supply: "供給量",
      transactions: "トランザクション",
    },
    trafficView: {
      range: "特に記載がない限り、直近 {days} 日間（{from} から {to}）の数値です。",
      note: "数値にはボットやクローラーも含まれます。",
      viewsWindow: "ページビュー（28 日間）",
      visitorsDay: "1 日あたりの訪問者",
      countriesCount: "国",
      trendHeading: "日ごとのページビューと訪問者",
      trendText:
        "記録のあるすべての日、{from} から {to} まで。訪問者数は {visitorsFrom} からです。網掛けの帯は直近 28 日間です。",
      trendLabel:
        "{from} から {to} までの日ごとのページビューと訪問者の折れ線グラフ。ページビューは 1 日 {minViews} から {maxViews} で、最多は {maxDate} でした。訪問者は 1 日 {minVisitors} から {maxVisitors} でした。",
      noVisitors: "記録なし",
      window: "28 日間",
      countriesHeading: "国別の読者",
      countriesText: "直近 28 日間の国別ページビュー。",
      mapLabel: "国別ページビューの世界地図。上位は {list} です。",
      country: "{name}、ページビュー {n}",
      countriesList: "上位 10 か国",
    },
  },
  contributors: {
    kicker: "人",
    title: "ウェブサイト貢献者",
    description: "ethereumclassic.org にクレジットされているすべての人。",
    dek: "2016 年から ethereumclassic.org を、2026 年からこのサイトを書いたり編集したりした人は {n} 人です。",
    name: "名前",
    edits: "編集",
    pages: "ページ",
    first: "最初",
    last: "最後",
    profile: "プロフィール",
    github: "GitHub",
    help: "このサイトの編集に参加できます。ソースは {github} にあり、ルールは「{policy}」にあります。",
    policy: "掲載と公開の方針",
    thirdParty: "第三者の素材",
    thirdPartyDek: "このサイトが使っている他者の作品。ライセンスは「{legal}」のページにあります。",
    legal: "法的事項",
    fonts: "フォント {families}、{licence}。",
    ofl: "SIL Open Font License 1.1",
  },
  about: {
    kicker: "サイト",
    title: "このサイトについて",
    description: "Ethereum Classic のウェブサイトそのものの経緯と、貢献者の一覧です。",
    intro:
      "Ethereum Classic の誕生以来、ethereumclassic.org はプロジェクトについての非公式の情報源であり続け、長年にわたってさまざまなコミュニティメンバーが運営してきました。",
    source:
      "2026 年、サイトはリンクでつながるページのウィキとして作り直されました。ソースは {github} にあり、何をどう掲載するかは「{policy}」で決めています。",
    policy: "掲載と公開の方針",
    wallTitle: "貢献者の皆さんに感謝します",
    wallDek:
      "2016 年から {n} 人がこのサイトを書いたり編集したりしてきました。編集数、ページ、年は{table}にあります。",
    table: "ウェブサイト貢献者のページ",
  },
  atlas: {
    kicker: "探索",
    dek: "点はそれぞれ1つのページ、投稿、動画です。種類ごとに色分けし、リンクが多いほど大きくしています。リンクし合うページは近くに集まり、色の薄い点は書きかけのページです。",
  },
  notFound: {
    title: "ページが見つかりません",
    description: "このページはありません。",
    before: "",
    here: "このアドレス",
    after: " にはページがありません。旧サイトのページは移動し、ほとんどは新しい場所にあります。",
    logo: "Ethereum Classic のロゴ",
    split:
      "ブロック 1,920,000。もう一方のチェーンはあちらへ進みました。こちらはすべてのブロックをそのまま保ち、このアドレスはそのどれにもありませんでした。Code is Law。",
    videos: {
      title: "動画が見つかりません",
      description: "この動画はここにないか、公開されていません。",
      text: "この動画はここにありません。このアドレスにはもともとなかったか、投稿先で公開されなくなりました。",
      all: "すべての動画",
      latest: "最新の動画",
    },
  },
};

const he: PagesUi = {
  search: {
    start: {
      wiki: "גלו",
      ecips: "ECIPs",
      news: "חדשות",
      faqs: "שאלות נפוצות",
      all: "כל הדפים",
    },
    startLabel: "מקומות להתחיל בהם",
  },
  stats: {
    kicker: "רשת",
    title: "סטטיסטיקה",
    description: "נתוני רשת חיים, ספירת תוכן ותנועה באתר ethereumclassic.org.",
    overview: {
      charts: "תרשימים",
      websitePages: "דפים",
      allFigures: "כל הנתונים החיים, הצמתים ובריכות הכרייה",
      allCharts: "כל התרשימים",
      allWebsite: "ספירת תוכן ותנועה",
    },
    networkTitle: "סטטיסטיקת רשת",
    networkDescription:
      "נתוני רשת חיים של Ethereum Classic, היכן הצמתים רצים ומדדי השרשרת היומיים.",
    websiteTitle: "סטטיסטיקת האתר",
    websiteDescription: "ספירת תוכן ותנועה באתר ethereumclassic.org.",
    tabs: { network: "רשת", website: "אתר" },
    dek: "תמונת מצב {time}. הנתונים החיים מתעדכנים כל עוד הדף פתוח.",
    live: "חי",
    trend: { change: "{change} ב-{days} ימים" },
    daily: "נתונים יומיים",
    attribution: {
      one: "מקור",
      many: "{n} מקורות",
      heading: "מקורות",
      stale: "לא עדכני",
      agreed: "נבחרו באקראי לקריאה הזו, וכולם מסכימים עליה.",
    },
    network: "רשת",
    pools: "בריכות כרייה",
    history: {
      page: "תרשימי הרשת",
      pageDescription:
        "ההיסטוריה של נתוני הרשת של Ethereum Classic, מרשומות ציבוריות ומהנתונים החיים של האתר.",
      dek: "גררו על פני תרשים כדי להתקרב לפרק זמן.",
      groups: {
        market: "שוק",
        mining: "כרייה",
        blocks: "בלוקים",
        fees: "עמלות",
        issuance: "הנפקה",
        activity: "פעילות",
        "node-counts": "צמתים",
      },
      titles: {
        priceUsd: "מחיר",
        priceChange24h: "שינוי מחיר ב-24 שעות",
        marketCapUsd: "שווי שוק",
        hashrate: "קצב גיבוב",
        difficulty: "קושי",
        totalDifficulty: "עבודה מצטברת",
        workShareOfEthFreeze: "עבודה מול הסך שבו Ethereum קפאה",
        blocksPerDay: "בלוקים ביום",
        blockTime: "זמן בלוק",
        blockTimeMax: "זמן הבלוק הארוך ביותר ביום",
        blockTimeHigh: "זמן הבלוק הממוצע הגבוה ביותר ביום",
        blockFullness: "תפוסת בלוקים",
        gasPrice: "מחיר גז מומלץ",
        averageGasPrice: "מחיר גז ממוצע ששולם",
        averageGasUsed: "צריכת גז ממוצעת לבלוק",
        averageGasLimit: "מגבלת גז ממוצעת",
        averageBlockSize: "גודל בלוק ממוצע בבתים",
        transactionFees: "עמלות עסקאות ביום",
        averageTransactionFee: "עמלת עסקה ממוצעת",
        supply: "היצע",
        supplyCapShare: "החלק שהונפק מתקרת ההיצע",
        blocksToNextEra: "בלוקים עד ההפחתה הבאה",
        daysToNextEra: "ימים עד ההפחתה הבאה",
        transactions24h: "עסקאות ביום",
        transactionsTotal: "סך כל העסקאות",
        accounts: "חשבונות",
        accountsPerDay: "חשבונות חדשים ביום",
        addresses: "כתובות",
        activeAddresses: "כתובות ששלחו עסקה ביום",
        pendingTransactions: "עסקאות ממתינות",
      },
      notes: {
        priceUsd:
          "המחיר בסוף כל יום לפי UTC. הימים שלפני 20 בנובמבר 2025 הם שער הסגירה היומי של CoinMarketCap, החל ביום המסחר הראשון של ETC ב-24 ביולי 2016, והימים שאחר כך הם המחיר של CoinGecko בשעה 00:00 UTC של היום הבא, שהיא אותו רגע. CoinMarketCap מחשב ממוצע של שווקים רבים, וביוני ובדצמבר 2017 שער הסגירה שלו היה גבוה בכ-7 עד 8 אחוזים משער הסגירה הדולרי בבורסות בודדות כמו Bitfinex.",
        priceChange24h:
          "השינוי בכל יום לפי UTC לעומת היום הקודם, באחוזים. עד 20 בנובמבר 2025 הוא מחושב משערי הסגירה היומיים של CoinMarketCap, ואחר כך מאלה של CoinGecko.",
        marketCapUsd:
          "שווי השוק בסוף כל יום לפי UTC. הימים שלפני 20 בנובמבר 2025 הם של CoinMarketCap, שער הסגירה היומי שלו כפול ההיצע במחזור שהוא ספר, ונשמרו כשההיצע הזה רחוק לכל היותר אחוז אחד מכמות ה-ETC שהשרשרת הנפיקה. ימים אחרים הם שער הסגירה של CoinMarketCap כפול ההיצע של השרשרת עצמה באותו יום, ויום שבו היצע השרשרת עדיין לא ידוע אינו נכלל. מתחילת 2020 עד אמצע 2021 ספר CoinMarketCap היצע שלא זז, נמוך בעד 9 אחוזים מזה של השרשרת. הימים שאחר כך הם של CoinGecko.",
        hashrate: "הקושי האחרון של כל יום לפי UTC חלקי זמן הבלוק של אותו יום.",
        difficulty: "הקושי של הבלוק האחרון בכל יום לפי UTC.",
        totalDifficulty: "העבודה המצטברת בבלוק האחרון של כל יום לפי UTC.",
        workShareOfEthFreeze:
          "העבודה המצטברת בבלוק האחרון של כל יום לפי UTC, כאחוז מ-58.75 ZH של Ethereum.",
        blocksPerDay: "מספר הבלוק האחרון של כל יום לפי UTC פחות מספר הבלוק האחרון של היום הקודם.",
        blockTime: "מספר השניות בכל יום לפי UTC חלקי מספר הבלוקים שלו.",
        blockTimeMax:
          "ההמתנה הארוכה ביותר בין בלוק אחד לבא אחריו בכל יום לפי UTC, על פי חותמות הזמן של הבלוקים עצמם, ונזקפת ליום של הבלוק המאוחר.",
        blockTimeHigh:
          "הקריאה הגבוהה ביותר של זמן הבלוק בכל יום לפי UTC. כל קריאה היא הממוצע של 2,000 הבלוקים שלפניה, כשבע שעות, ולכן זה הפרק האיטי ביותר ביום. ההמתנה הארוכה ביותר לבלוק יחיד מופיעה בתרשים שלמעלה.",
        blockFullness: "הגז שנוצל חלקי מגבלת הגז לאורך כל יום לפי UTC, באחוזים.",
        averageGasPrice:
          "מחיר הגז הממוצע של העסקאות בכל יום לפי UTC, ב-gwei, כשכל עסקה נספרת פעם אחת בלי קשר לכמות הגז שניצלה. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        averageGasUsed:
          "הגז הממוצע שניצלו הבלוקים בכל יום לפי UTC. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        averageGasLimit:
          "מגבלת הגז הממוצעת של הבלוקים בכל יום לפי UTC. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        averageBlockSize:
          "הגודל הממוצע של הבלוקים בכל יום לפי UTC, בבתים. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        transactionFees:
          "סכום העמלות של כל העסקאות בכל יום לפי UTC, ב-ETC. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        averageTransactionFee:
          "העמלה הממוצעת של העסקאות בכל יום לפי UTC, כלומר הגז שכל עסקה ניצלה כפול מחיר הגז שלה, ב-ETC. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        supply:
          "כמות ה-ETC שהונפקה עד הבלוק האחרון של כל יום לפי UTC. זו ההקצאה של בלוק הבראשית ועוד כל תגמולי הבלוקים לפי ECIP-1017 וכל תגמולי בלוקי הדוד, בספירה בלוק אחר בלוק מבלוק הבראשית.",
        supplyCapShare: "ההיצע כאחוז מהתקרה של 210,700,000 ETC.",
        blocksToNextEra: "מספר הבלוקים מהבלוק האחרון של כל יום לפי UTC עד העידן הבא של ECIP-1017.",
        daysToNextEra: "הזמן שיידרש לבלוקים האלה לפי זמן הבלוק של אותו יום, בימים.",
        transactions24h: "מספר העסקאות בכל יום לפי UTC.",
        transactionsTotal: "מספר העסקאות עד סוף כל יום לפי UTC.",
        accounts: "החשבונות ששלחו לפחות עסקה אחת.",
        accountsPerDay:
          "מספר החשבונות בכל יום לפי UTC פחות המספר ביום הקודם, כלומר החשבונות ששלחו באותו יום את העסקה הראשונה שלהם.",
        addresses:
          "כל כתובת שהסייר אינדקס, בין ששלחה אי פעם עסקה ובין שלא. נספרים גם חוזים וכתובות שרק קיבלו, ולכן המספר גדול בערך פי שישים ממספר החשבונות שלמעלה. הסייר לא שומר את הנתון לימים שעברו.",
        activeAddresses:
          "הכתובות ששלחו לפחות עסקה אחת בכל יום לפי UTC. ימים שבהם ספירת הבלוקים של Blockscout שונה מזו של השרשרת אינם נכללים.",
        pendingTransactions:
          "עסקאות שממתינות לכרייה. הנתון של כל יום לפי UTC הוא הממוצע של דגימות שנלקחות כל 15 דקות ממאגרי העסקאות של קבוצת צמתים. צומת רואה רק את המאגר שלו, ואיש אינו רואה את כל העסקאות שממתינות ברשת.",
      },
      chart: {
        ranges: { week: "שבוע", month: "חודש", year: "שנה", all: "הכול" },
        range: "טווח",
        zoomIn: "התקרבות",
        zoomOut: "התרחקות",
        earlier: "מוקדם יותר",
        later: "מאוחר יותר",
        reset: "איפוס ההגדלה",
        keys: "מקשי החצים מזיזים את הקריאה, פלוס ומינוס משנים את ההגדלה, אפס מאפס.",
        none: "אין ערך",
        summary: "{label} מ-{from} עד {to}, בין {low} ל-{high}.",
        liveNone: "הנקודות מאז הפרסום נטענות עם JavaScript.",
        empty: "אין עדיין היסטוריה. הנקודות מתחילות עם הנתונים החיים.",
      },
    },
    networkNote: "הנתונים היומיים של {date}, מתוך המדדים החודשיים.",
    networkEmpty:
      "אין היסטוריית רשת בבנייה הזו. קצב הגיבוב, הקושי וההיצע החודשיים יופיעו כאן כשהעיבוד יכתוב אותם.",
    content: "תוכן",
    traffic: "תנועה",
    trafficEmpty: "אין נתוני תנועה בבנייה הזו.",
    type: "סוג",
    pages: "דפים",
    stubs: "קצרמרים",
    total: "סך הכול",
    pageViews: "צפיות בדפים",
    visitors: "מבקרים",
    etcSupply: "היצע ETC",
    sourceNames: {
      headers: "כותרות כל הבלוקים ובלוקי הדוד שלהם, כפי שנקראו מצמתי ETC ציבוריים",
      archive: "ארכיון הבלוקים",
      blockscoutCharts: "התרשימים של Blockscout",
      schedule: "לוח התגמולים של ECIP-1017",
      blockList: "רשימת הבלוקים מ-Blockscout ומצמתים ציבוריים",
      firstBlock: "בלוק 1",
      supply:
        "ההקצאה של בלוק הבראשית ועוד תגמולי ECIP-1017 עד הבלוק הזה, בלוקי הדוד נספרו ב-BigQuery עד בלוק {block}",
    },
    liveNotes: {
      blockTimeMax: "הפער הארוך ביותר בין חותמות הזמן של שני בלוקים עוקבים ב-24 השעות האחרונות.",
      blockFullness: "הממוצע מ-eth_feeHistory על פני הבלוקים של 24 השעות האחרונות בערך.",
      pendingTransactions:
        "עסקאות שממתינות במאגרי העסקאות של הצמתים האלה. נלקח הערך האמצעי מבין התשובות שלהם, בממוצע על פני עד 24 שעות.",
    },
    victory: {
      heading: "היום המשוער שבו יוכח ש-ETC צדק",
      reached: "ETC עבר את העבודה המצטברת של Ethereum ב-The Merge.",
      needs: "לתחזית דרושים גם עבודה מצטברת וגם קצב גיבוב חיובי של ETC.",
      work: "עבודה מצטברת",
      hashrate: "קצב גיבוב",
      merge: "The Merge",
      ethHashrate: "קצב הגיבוב היומי של Ethereum עד ה-Merge",
      note: "העבודה המצטברת של ETC היא {work}. בקצב קבוע של {rate} היא תעבור בתאריך הזה את {threshold} שהיו ל-Ethereum ב-The Merge, ושינויים בקצב הגיבוב מזיזים את האומדן. ZH הוא 10²¹ גיבובים. העבודה של Ethereum נאמדת לפי קצב הגיבוב היומי שלה ונשארת קבועה אחרי The Merge.",
      projection: "תחזית",
      etc: "Ethereum Classic",
      eth: "הרשת הראשית של Ethereum",
      summary:
        "העבודה של ETC עולה מ-{work} לסף של Ethereum ב-The Merge, {threshold}, עד {date} בקצב של {rate}.",
    },
    figures: {
      height: "גובה בלוק",
      hashrate: "קצב גיבוב",
      difficulty: "קושי",
      supply: "היצע",
      transactions: "עסקאות",
    },
    trafficView: {
      range: "{days} הימים האחרונים, {from} עד {to}, אלא אם חלק מסוים אומר אחרת.",
      note: "הספירות כוללות בוטים וסורקים.",
      viewsWindow: "צפיות בדפים, 28 ימים",
      visitorsDay: "מבקרים ביום",
      countriesCount: "מדינות",
      trendHeading: "צפיות ומבקרים ביום",
      trendText:
        "כל יום מתועד, {from} עד {to}. ספירת המבקרים מתחילה ב-{visitorsFrom}. הרצועה המוצללת היא 28 הימים האחרונים.",
      trendLabel:
        "תרשים קווי של צפיות ומבקרים ביום מ-{from} עד {to}. הצפיות נעו בין {minViews} ל-{maxViews} ביום, והשיא היה ב-{maxDate}. המבקרים נעו בין {minVisitors} ל-{maxVisitors} ביום.",
      noVisitors: "אין ספירה",
      window: "28 ימים",
      countriesHeading: "קוראים לפי מדינה",
      countriesText: "צפיות לפי מדינה ב-28 הימים האחרונים.",
      mapLabel: "מפת עולם של צפיות לפי מדינה. הגדולות הן {list}.",
      country: "{name}, {n} צפיות",
      countriesList: "10 המדינות המובילות",
    },
  },
  contributors: {
    kicker: "אנשים",
    title: "תורמי האתר",
    description: "כל מי שמופיע בקרדיטים של ethereumclassic.org.",
    dek: "{n} אנשים כתבו או ערכו את ethereumclassic.org מאז 2016 ואת האתר הזה מאז 2026.",
    name: "שם",
    edits: "עריכות",
    pages: "דפים",
    first: "ראשונה",
    last: "אחרונה",
    profile: "פרופיל",
    github: "GitHub",
    help: "עזרו לערוך את האתר. הקוד נמצא ב-{github} והכללים ב{policy}.",
    policy: "מדיניות הרישום והפרסום",
    thirdParty: "נכסים של צד שלישי",
    thirdPartyDek: "עבודות של אחרים שהאתר משתמש בהן. הרישיונות שלהן נמצאים בדף {legal}.",
    legal: "מידע משפטי",
    fonts: "הגופנים {families}, תחת {licence}.",
    ofl: "SIL Open Font License 1.1",
  },
  about: {
    kicker: "האתר",
    title: "על האתר",
    description: "קצת רקע על אתר Ethereum Classic עצמו, כולל רשימת התורמים.",
    intro:
      "מאז שנוצר Ethereum Classic, האתר ethereumclassic.org משמש מקור מידע לא רשמי על הפרויקט, ולאורך השנים תחזקו אותו חברים שונים בקהילה.",
    source:
      "ב-2026 האתר נבנה מחדש כוויקי של דפים מקושרים. הקוד שלו נמצא ב-{github}, ו{policy} קובעת מה הוא מציג ואיך.",
    policy: "מדיניות הרישום והפרסום",
    wallTitle: "תודה לתורמים שלנו",
    wallDek: "{n} אנשים כתבו או ערכו את האתר מאז 2016. העריכות, הדפים והשנים שלהם נמצאים ב{table}.",
    table: "דף תורמי האתר",
  },
  atlas: {
    kicker: "גלו",
    dek: "כל נקודה היא דף, פוסט או סרטון, צבועה לפי הסוג וגדולה יותר ככל שיש לה יותר קישורים. דפים שמקשרים זה לזה יושבים קרוב, ונקודה חיוורת יותר היא קצרמר.",
  },
  notFound: {
    title: "הדף לא נמצא",
    description: "הדף הזה לא קיים.",
    before: "אין שום דבר בנתיב",
    here: "הזה",
    after: ". הדפים של האתר הישן עברו, ולרובם יש בית חדש.",
    logo: "הלוגו של Ethereum Classic",
    split:
      "בלוק 1,920,000. השרשרת האחרת הלכה לשם. זו שמרה על כל בלוק שהיה בה, והכתובת הזו מעולם לא הייתה באף אחד מהם. Code is Law.",
    videos: {
      title: "הסרטון לא נמצא",
      description: "הסרטון הזה לא נמצא כאן או שאינו זמין עוד.",
      text: "הסרטון הזה לא נמצא כאן. הוא מעולם לא היה בכתובת הזו, או שאינו זמין עוד במקום שבו פורסם.",
      all: "כל הסרטונים",
      latest: "סרטונים אחרונים",
    },
  },
};

const strings: Record<string, PagesUi> = { en, ja, he };

export const pagesTables = { en, full: strings };

const merged = localized(en, (locale) => localeUi(locale)?.pages);

export function uiPages(locale: string): PagesUi {
  return strings[locale] ?? merged(locale);
}
