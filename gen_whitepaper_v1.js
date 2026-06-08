const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, ShadingType, PageNumber, Header, Footer,
  Table, TableRow, TableCell, WidthType, Border
} = require('docx');
const fs = require('fs');

const GOLD = "B8860B";
const DARK = "1A1A2E";
const GRAY = "555555";
const ACCENT = "2E4057";
const PF = "微软雅黑";

function t(text, bold = false, color = DARK, size = 24, italic = false) {
  return new TextRun({ text, bold, size, font: PF, color, italics: italic });
}

function p(runs, before = 80, after = 120, align = AlignmentType.LEFT) {
  const children = Array.isArray(runs) ? runs : [t(runs)];
  return new Paragraph({ spacing: { before, after }, alignment: align, children });
}

function h(level, text, color = DARK) {
  const sizes = [0, 42, 32, 28, 26];
  const hLevel = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4];
  return new Paragraph({
    heading: hLevel[level],
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, size: sizes[level], font: PF, color: level === 1 ? GOLD : color })]
  });
}

function bq(text) {
  return new Paragraph({
    spacing: { before: 120, after: 120 },
    indent: { left: 560, right: 560 },
    border: { left: { style: BorderStyle.SINGLE, size: 12, color: GOLD } },
    shading: { fill: "FFFFF8", type: ShadingType.CLEAR },
    children: [t(text, false, ACCENT, 24, true)]
  });
}

function cell(text, isHeader = false) {
  return new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text, bold: isHeader, size: 22, font: PF, color: isHeader ? "FFFFFF" : DARK })],
      alignment: AlignmentType.CENTER
    })],
    shading: isHeader ? { fill: ACCENT, type: ShadingType.CLEAR } : undefined,
    verticalAlign: "center",
  });
}

// ── Document Definition ──────────────────────────────────────────────────────

const children = [
  // Title Page
  new Paragraph({ spacing: { before: 1000 }, children: [] }),
  p([new TextRun({ text: "杨辉 OPC 思想体系白皮书", bold: true, size: 72, font: PF, color: DARK })], 200, 100, AlignmentType.CENTER),
  p([new TextRun({ text: "V1.0 (2026 纪念版)", bold: true, size: 36, font: PF, color: GOLD })], 0, 400, AlignmentType.CENTER),
  new Paragraph({ spacing: { before: 800 }, children: [] }),
  p([t("创始人：杨辉 (Yang Hui)")], 40, 40, AlignmentType.CENTER),
  p([t("机构：乡村硅谷 (Rural Silicon Valley)")], 40, 40, AlignmentType.CENTER),
  p([t("建立日期：2026年4月11日")], 40, 40, AlignmentType.CENTER),
  p([t("版本更新：2026年4月15日")], 40, 400, AlignmentType.CENTER),
  
  new Paragraph({ children: [new TextRun({ text: "", break: 1 })] }),

  h(2, "前言"),
  p("当 AI 时代的大幕拉开，我们不仅仅是在面对一种新的技术，更是在面对一种全新的文明形态。OPC（One Person Company，一人公司）不再是过去那种孤军奋战的代名词，它是技术平权、个体主权与 AI 杠杆共振下的必然产物。"),
  p("本白皮书系统性地总结了乡村硅谷创始人杨辉关于 OPC 的核心思考，旨在为新时代的创业者、科研者、治理者与创作者提供一套完整的思想坐标系。"),

  h(2, "一、 OPC 通识理论基石：五字诀"),
  p("这是杨辉对 OPC 最精炼的方法论概括。"),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [cell("字", true), cell("内涵", true), cell("解读", true)] }),
      new TableRow({ children: [cell("小 (Small)"), cell("经济原子化"), cell("个体即闭环，一人当千军。")] }),
      new TableRow({ children: [cell("易 (Easy)"), cell("智力平权化"), cell("普通人亦可轻松驾驭 AI 农具。")] }),
      new TableRow({ children: [cell("快 (Fast)"), cell("逻辑敏捷化"), cell("极速验证，以快打慢，变现闭环。")] }),
      new TableRow({ children: [cell("轻 (Light)"), cell("结构虚拟化"), cell("Agent 驱动，算力成本替代组织成本。")] }),
      new TableRow({ children: [cell("灵 (Agile)"), cell("路径柔性化"), cell("液态创业，进退自如，高容错率。")] }),
    ]
  }),

  h(2, "二、 OPC 的本质重定义"),
  bq("OPC 的本质不是公司，而是一种个体借助 AI 构建的专属数字组织能力。无论服务于商业、科研、治理还是创作，皆是 OPC。"),
  p("衡量标准不一定是金钱，而是：一个人是否借助 AI 构建了服务于自己目标的完整数字组织架构。"),

  h(2, "三、 精英 OPC 的四大分类"),
  p("1. 商业型：海归精英与技术天才，在特定领域实现商业闭环。"),
  p("2. 专家型：以 AlphaFold 获诺奖为标杆，实现『专业经验 × AI = 超级专家』的产出密度。"),
  p("3. 政务型：领导干部的『数字幕僚』，将治理经验转化为决策效能。杨辉是此命题的先发提出者。"),
  p("4. 创作型：个人工作室，一人包揽编导演，实现创意能量的无限放大。"),

  h(2, "四、 核心理念：杨辉思想十论"),
  h(3, "1. 技术平权论"),
  p("打破资本与学历的垄断，让创富机会回归个体。"),
  h(3, "2. 战胜自我论"),
  p("AI 的本质价值是让个体战胜昨天的自己（0→1），再战胜他人（1→100）。"),
  h(3, "3. 全民共富论"),
  p("『凡人 OPC』通过 AI 成为微型经济体，实现不仅依赖政策分配的内生性共富。"),
  h(3, "4. 银发 OPC 论"),
  p("退休人士不是时代的背影，而是积极的参与者。这是 AI 普惠中最有功德的一笔。"),
  h(3, "5. 杠杆文明论"),
  p("HACR（人机成本比）达 0.014，72 倍杠杆率重新定义人类效率。"),

  h(2, "五、 战略支撑与落地保障"),
  p("乡村硅谷不仅仅是理论的倡导者，更是标准的制定者与生态的搭建者。"),
  p("- 中关村大数据产业联盟：提供覆盖全业务的底层技术资源支持。"),
  p("- CQM (方圆标志认证)：建立『一次证明，重复采信』的信任桥梁，对接政府业务。"),
  p("- 顾问团：汇聚步超、陈向群、孙鹏、马懿宏等顶层智囊，确保战略高度。"),

  h(2, "六、 愿景：中国县域 AI 普惠第一样本"),
  p("以衢州为起点，深耕县域，让 AI 向上攀登高峰，向下走进万家。在下一个文明周期中，为国家与个人锚定坐标。"),

  new Paragraph({ spacing: { before: 400 }, children: [new TextRun({ text: "— 完 —", bold: true, size: 20, color: "BBBBBB" })], alignment: AlignmentType.CENTER }),
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: PF, size: 24, color: DARK } } },
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } }, children: [t("杨辉 OPC 思想体系白皮书 V1.0", false, "999999", 18)] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t("第 ", false, "AAAAAA", 18), new TextRun({ children: [PageNumber.CURRENT], size: 18, font: PF, color: "AAAAAA" }), t(" 页", false, "AAAAAA", 18)] })] }) },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  const out = "/Users/yanghui/Desktop/杨辉_OPC思想体系白皮书_V1.0.docx";
  fs.writeFileSync(out, buf);
  console.log("SUCCESS: " + out);
});
