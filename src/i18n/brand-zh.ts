import type { BrandStrings } from "./brand";

export const brand: BrandStrings = {
  title: "品牌与媒体资料",
  description: "Ethereum Classic 的标志、颜色和字体，附可下载的文件和使用规则。",
  lede: "Ethereum Classic 的标志、颜色和字体。这里的所有内容均可免费下载和使用。",
  logos: {
    heading: "标志",
    onLight: "浅色背景",
    onDark: "深色背景",
    neoLogo: {
      name: "Neo Logo",
      credit: "原型为 b3n 2016 年的实心标志，2026 年由 Istora 重绘",
      text: "Neo Logo 源自 b3n 2016 年为最初的 ethereumclassic.org 绘制的标志，它在网站页眉中用了十年。2026 年，Istora 重新绘制了它，比例更加匀称。它是扁平的，可以用任何颜色，因此在浅色和深色背景上以及小尺寸下都适用。本站的页眉、页脚和图标用的就是它。",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "原型为 2016 年的切面宝石，2026 年由 lal 重制",
      text: "Lal Logo 就是你在交易所和行情网站上看到的那颗带切面的绿色宝石。2026 年，lal 根据 Ethereum Classic 已发布的标志图片，将它重制为干净的矢量图。它只有一个全彩版本，用于需要经典绿色宝石的地方，例如贴纸、硬币和周边商品。{pr} 提议将它收入 Media Kit。",
      pr: "拉取请求 19",
      licence:
        "矢量图根据 Ethereum Classic 标志（Ethereum Classic Media Kit，CC BY 4.0）重制，由 lal 的工作室团队（brolal）修改和重制。",
    },
  },
  downloads: {
    label: "下载",
    svgGreen: "SVG，Media Kit 绿",
    svgCurrent: "SVG，currentColor",
    svgBlack: "SVG，黑色",
    svgWhite: "SVG，白色",
    pngBlack: "PNG，黑色，2048 px",
    pngWhite: "PNG，白色，2048 px",
    svgFull: "SVG，全彩",
    pngFull: "PNG，全彩，2000 px",
    svg: "SVG",
  },
  history: {
    heading: "历史",
    intro:
      "Ethereum Classic 的第一个标志是一颗绿色宝石，周围环绕着由点和线组成的网络。最晚在 2016-07-19，也就是分叉的前一天，它已经出现在 ethereumclassic.org 上（[提交 968f048](firstLogo)）。几周后，宝石被单独画了出来，一版带切面，一版是扁平图形。Lal Logo 源自前者，Neo Logo 源自后者。旧文件都还保存在 [Ethereum Classic Media Kit](mediaKit) 中。",
    firstLogo: {
      alt: "Ethereum Classic 的第一个标志",
      caption: "第一个标志，2016 年 7 月",
    },
    neoLogo: {
      heading: "Neo Logo 的由来",
      origin:
        "Neo Logo 最早出自 b3n 之手，时间是 2016 年。2016-08-12，dax-classix 把 b3n 的扁平标志放进了新版 ethereumclassic.org 的页眉（[提交 7de9714](flatHeader)）。两天后，网站的致谢名单为 b3n 列出了“Logo Design & Graphics”一项（[提交 b903161](flatCredit)）。2016-08-23，arvicco 将 b3n 的设计稿加入 Media Kit（[etc.svg](designSheet)）。稿中展示了单独的标志、置于圆形中的标志以及与字标组合的标志，b3n 在上面署了名，并写下这段说明。",
      picture: {
        alt: "b3n 的设计稿，包括单独的扁平标志、圆形中的标志和带字标的标志，有 b3n 的署名",
        caption: "b3n 的设计稿，2016 年 8 月",
      },
      kept: "网站在 2019 年和 2021 年两次重建，页眉一直沿用这个标志（[icons.js](flatIcons)）。",
      redrawn:
        "2026 年 10 月，Istora 将这个标志重绘为 Neo Logo。新图形左右对称，略宽一些，宽度是高度的 0.618，即黄金比例。自 2027-01-01 起，它一直是本站的标志。",
    },
    lalLogo: {
      heading: "Lal Logo 的由来",
      origin:
        "2016 年 7 月的第一个标志，中心就是这颗切面宝石。2016-08-23，arvicco 将它单独加入 Media Kit，去掉了周围的网络（[提交 19e45d1](gemAlone)）。Media Kit 没有说明它是谁画的。",
      picture: {
        alt: "2016 年的切面宝石，由四种绿色构成，下方是 Ethereum Classic 字标",
        caption: "最初的宝石，2016 年 8 月",
      },
      rebuilt:
        "2026 年，lal 根据 Ethereum Classic 已发布的图片，将宝石重制为矢量图（[README](lalReadme)）。",
    },
  },
  folders: {
    logoNetwork: "第一个标志，点线网络中的宝石",
    logoEtc: "最初的切面宝石，有绿色、黑色和白色",
    logoWebsite: "旧网站的扁平标志",
    logoMatte: "b3n 2016 年的扁平标志设计稿",
    guide: "2025 年标志品牌指南（PDF）",
  },
  variants: {
    heading: "Neo Logo 的变体",
    text: "Neo Logo 有三种画法。“实心”是单一的平涂色，“明暗”的顶部较浅、V 形部分较深，“轮廓”只有一条线。选择一种颜色，预览和下载文件会随之改变。",
    colour: "颜色",
    custom: "自定义颜色",
    showing: "当前以“{name}”（{hex}）显示 Neo Logo。",
    noScript: "这些文件使用 Media Kit 绿。启用 JavaScript 后可选择其他颜色。",
    modes: {
      solid: "实心",
      tones: "明暗",
      outline: "轮廓",
    },
    swatches: {
      mediaKit: "Media Kit 绿",
      accentDark: "强调绿，深色主题",
      accentLight: "强调绿，浅色主题",
      ink: "墨色",
      paper: "纸色",
      white: "白色",
      gold: "金色",
      purple: "紫色",
      custom: "自定义",
    },
  },
  usage: {
    heading: "使用标志",
    text: "大多数情况下请使用 Neo Logo。它可以是任何颜色，适合网站、应用、文档，以及任何有浅色和深色主题的地方。如果想要原汁原味的经典绿色宝石，例如用在贴纸、硬币或周边商品上，请使用 Lal Logo。",
    rules: [
      "Neo Logo 要保持扁平，每次只用一种颜色。通常选用绿色、黑色或白色。不要给它添加切面。",
      "Lal Logo 只能使用全彩文件。不要改变它的颜色，不要压成单色，也不要改成轮廓线。",
      "不要在任何一个标志内部使用渐变。标志周围可以有柔和的光晕。",
      "标志四周要留白，每一侧至少为标志宽度的一半。",
      "屏幕上的高度不要小于 24 px，印刷时不要小于 8 mm，否则各部分会开始粘连。",
      "请按原样使用文件。不要重画、拉伸、旋转或倾斜标志，也不要添加描边或投影。",
      "不要把标志放在杂乱的图片上，也不要放进其他图形里。",
      "不要用标志暗示某个产品或公司代表 Ethereum Classic。",
    ],
    terms: "两个标志均可免费使用，但须署名。许可证和署名方式见“{legal}”页面。",
    legal: "法律信息",
  },
  colours: {
    heading: "颜色",
    text: "这些是本站的颜色，以 OKLCH 标注，并附十六进制值。深色主题是主要主题，浅色主题用于长时间阅读。每个界面层只用一种强调色。紫色和金色分别代表 Ethereum 和 Bitcoin，也就是 Ethereum Classic 所承袭的两条链，只用于线条和轮廓。",
    token: "颜色变量",
    dark: "深色",
    light: "浅色",
    copy: "复制",
    copied: "已复制",
    copyLabel: "复制 {value}",
    names: {
      ink: ["墨色", "背景"],
      deep: ["深墨", "凸起的界面层"],
      accent: ["强调色", "链接、高亮和标志"],
      head: ["标题色", "标题，以及墨色背景上的标志"],
      mediaKit: ["Media Kit 绿", "2016 年宝石的绿色，各变体的默认色"],
      purple: ["紫色", "代表 Ethereum，仅用于线条"],
      gold: ["金色", "代表 Bitcoin，仅用于线条"],
      fault: ["错误色", "仅用于错误"],
    },
  },
  type: {
    heading: "字体",
    text: "本站使用四个字体家族，全部开源并由本站自行托管。它们的许可证见“{legal}”页面。",
    legal: "法律信息",
    roles: {
      display: "{family}，展示字体，用于标题。",
      text: "{family}，正文字体，用于所有阅读内容。",
      wordmark: "{family}，字标字体，使用 Poppins Light。",
      figures: "{family}，数字字体，用于数字和标签。",
    },
  },
  mediaKit: {
    heading: "完整的 Media Kit",
    text: "GitHub 上的 {repo} 仓库收录了原始文件，以及字标、“Powered by ETC”按钮、会议图稿和较早的品牌指南。本页的标志来自其中的以下部分：",
    repo: "ethereumclassic/Media_Kit",
  },
};
