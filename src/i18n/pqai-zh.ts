import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "2027 客户端多样化行动",
  description:
    "PQAI 是什么，Wasp 和 Stinger 两次分叉预计何时在 Ethereum Classic 上启用，以及如何安装、更新和关注五个客户端中的每一个。",
  dek: "Ethereum Classic 即将进行 Wasp 和 Stinger 两次协议升级，使其能够抵御量子计算和 AI 的威胁。",
  goal: "目前网络中的大多数节点运行 Core-Geth，如果多数运营者改用其他客户端，网络会更安全。本页记录网络向五个客户端均分迈进的进展，并提供每个客户端的运行说明。",
  newTab: "（在新标签页中打开）",
  timeline: {
    label: "通向两次分叉的路线",
    today: { name: "今天", when: "Spiral 规则" },
    stages: { devnet: "开发网", testnet: "测试网", mainnet: "主网" },
    when: {
      wasp: {
        devnet: "运行中，向所有人开放",
        testnet: "2027 年 2 月初",
        mainnet: "2027 年第一季度",
      },
      stinger: { fork: "2027 年第二季度" },
    },
  },
  choose: "选择客户端",
  what: {
    heading: "什么是 PQAI？",
    lead: "PQAI 是后量子（post-quantum）与 AI 的缩写。这项计划要让 Ethereum Classic 账户改用量子计算机无法伪造的签名。",
    items: {
      risk: {
        title: "风险",
        text: "每个账户都使用 ECDSA 签名。足够大的量子计算机可以破解它，AI 也正被用来寻找更快的攻击方法。",
      },
      operators: {
        title: "节点运营者",
        text: "如果你运行节点，请在每次分叉前更新。如果你只是持有 ETC，目前无需做任何事。",
      },
      wasp: {
        title: "Wasp 先行",
        text: "[Wasp](/wasp/) 让现有地址可以运行合约代码，为 Stinger 打下基础，并将基础费用固定为零。所有节点运营者都需要在分叉前升级到新版本。未升级的节点将无法继续跟随网络。",
      },
      stinger: {
        title: "Stinger 引入新签名",
        text: "[Stinger](/stinger/) 让每个账户可以改用能抵御量子计算机的签名，同时保留原地址。",
      },
    },
    learn: "了解更多",
    more: {
      ecips: "ECIPs",
      discussion: "ECIP 讨论",
      calls: "社区电话会",
      info: "PQAI 资料",
    },
  },
  figure: {
    label: "各客户端的占比，从 2027 年初到目标状态",
    nav: "选择客户端以查看其说明",
    today: "今天",
    acceptable: "目标",
    acceptableWhy: "占比低于一半，单个客户端的漏洞就无法拖垮网络的大部分。",
    ideal: "理想",
    idealShare: "每个客户端 20%",
    idealWhy: "五等分。任何一个客户端发生故障，仍有 80% 的节点照常运行。",
    nodes: "{count} 个节点",
    share: "{name} 占 {share}",
  },
  draw: {
    heading: "找到适合你的客户端",
    plain:
      "如果你是个人用户，请在 Core-Geth 以外的四个客户端中选一个。如果你运营的是拥有大量用户的矿池或交易所，请在五个客户端中任选三个。",
    roles: {
      solo: {
        name: "我是个人用户",
        about: "建议随机选用一个少数派客户端。",
        why: "每一个不运行 Core-Geth 的节点，都让网络离均分更近一步。",
      },
      pool: {
        name: "我运营拥有大量用户的矿池或交易所",
        about: "建议随机选用三个客户端。",
        why: "如果其中一个不同步，你可以迅速切换到结果一致的另外两个。",
      },
    },
  },
  why: {
    heading: "在分叉前做好准备",
    items: {
      update: {
        title: "所有人都必须更新",
        text: "最近一次硬分叉是 2024 年 2 月的 [Spiral](/spiral/)。Wasp 启用后，旧版本将无法同步。",
      },
      practise: {
        title: "现在就练习",
        text: "如今，这 5 个客户端都支持 Spiral，因此你可以在下一次分叉之前从容地完成切换、同步和更新。",
      },
      follow: {
        title: "关注版本发布",
        text: "Wasp 将随尚未发布的新版本推出。[订阅](/feeds/pqai.xml)以获知消息，并在新版本就绪后升级。",
      },
    },
  },
  pick: {
    heading: "选择客户端",
    methods: { source: "源码", binary: "二进制", nix: "Nix", docker: "Docker" },
    missing: {
      source: "暂无源码",
      binary: "暂无二进制文件",
      nix: "暂无可用的 Nix 包",
      docker: "暂无 Docker 镜像",
    },
    docs: "{name} 安装说明",
    guide: "Kevin Lord 的分步指南",
    options: { mordor: "Mordor 测试网", mine: "挖矿", ports: "与其他客户端并行" },
    install: "安装",
    installStart: "安装并启动",
    start: "启动",
    update: {
      binary: "要更新，请停止节点，重新安装并启动。链数据会保留。",
      source: "要更新，请停止节点，运行以下命令后启动",
      nix: "要更新，请填入新的版本号和哈希（此处两者均已填好），然后运行",
      docker: "要更新，请运行以下命令后重新安装。链数据会保留。",
    },
    mining: "填入收款地址。矿工从 RPC 端口获取挖矿任务，该端口只有本机能访问。",
    release: "版本",
    maintainedBy: "维护者",
    noRelease: "暂无",
    follow: "关注更新",
    feed: "{name} 版本发布（RSS）",
    email: "GitHub 邮件通知",
    emailHow: "在代码仓库页面，依次选择 Watch、Custom、Releases。",
    all: "全部五个客户端及分叉日期（RSS）",
    more: "更多",
    page: "简介",
    docsSite: "文档",
    repo: "GitHub",
    copy: "复制",
    copied: "已复制",
    manual: "此处没有适用于 {tag} 的命令。请从其发布页面获取。",
    clients: {
      "core-geth": {
        about: "go-ethereum 的一个版本，面向 Ethereum Classic 及其他工作量证明链，用 Go 编写。",
        wasp: "在分支上",
        notes: {
          source: "需要 Git、Go 和 C 编译器。",
        },
      },
      fukuii: {
        about: "用 Scala 编写的独立客户端，延续自 Input Output 的 Mantis。",
        wasp: "已包含在发布版本中，未开启",
        feedNote: "其中也包含每夜构建版。",
        notes: {
          binary: "需要 Java 25 或更高版本。1.0 之前的数据无法打开，这类节点需重新同步。",
          source: "需要 Git、Java 25 和 sbt。",
          docker: "RPC 仅在容器内部响应。",
        },
        mining:
          "填入收款地址。矿工使用 8546 端口的 RPC，或 8008 端口的 Stratum，在后者上每个矿工用自己的地址登录。",
      },
      "geth-classic": {
        about:
          "Go Ethereum Classic 的简称。以当前的 go-ethereum 为基础，用 Go 编写，采用 Ethereum Classic 规则。",
        wasp: "在分支上",
        notes: {
          source:
            "需要 Git、Go 1.25 或更高版本以及 C 编译器。在运行过 Core-Geth 的机器上，它会接管其数据，因此请先停止 Core-Geth 并保留一份副本。",
          binary:
            "在运行过 Core-Geth 的机器上，它会接管其数据，因此请先停止 Core-Geth 并保留一份副本。",
          nix: "在运行过 Core-Geth 的机器上，它会接管其数据，因此请先停止 Core-Geth 并保留一份副本。",
        },
      },
      "nethermind-etc-plugin": {
        about: "用 C# 编写的 Nethermind 客户端，通过插件加入 Ethereum Classic 规则。",
        wasp: "在分支上",
        notes: {
          source: "此方式仅构建插件，供从二进制文件安装的 Nethermind 使用。需要 Git 和 .NET SDK。",
        },
      },
      retc: {
        about: "用 Rust 编写的 Reth 客户端，加入了工作量证明和 Ethereum Classic 规则。",
        wasp: "在分支上",
        notes: {
          binary:
            "项目方称其为实验性版本。需要支持 AVX2 的 x86-64 处理器、glibc 2.34 或更高版本，校验下载文件还需要 GitHub CLI。首次同步会重放整条链，也可以用 `retc download` 从快照开始。",
          source:
            "项目方称其为实验性版本。需要 Git 和 Rust 1.100 或更高版本。首次同步会重放整条链，也可以用 `retc download` 从快照开始。",
        },
      },
    },
  },
};
