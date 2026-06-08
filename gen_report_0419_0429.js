const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak
} = require('docx');
const fs = require('fs');

const NAVY = "1A3C6E";
const GOLD = "C5A059";
const LIGHT_BLUE = "EEF3FA";
const GRAY = "666666";
const LIGHT = "999999";

const tb = (style, size, color) => ({ style, size, color });
const solidBorder = { style: BorderStyle.SINGLE, size: 4, color: NAVY };
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellB = { top: solidBorder, bottom: solidBorder, left: solidBorder, right: solidBorder };
const cellT = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };

const p = (runs, opts = {}) => new Paragraph({
  spacing: { before: 80, after: 80, line: 320, lineRule: "auto" },
  children: runs,
  ...opts
});
const t = (text, opts = {}) => new TextRun({ text, font: "宋体", size: 24, ...opts });
const tB = (text) => new TextRun({ text, font: "宋体", size: 24, bold: true });
const blank = () => new Paragraph({ children: [new TextRun("")], spacing: { before: 60, after: 60 } });
const divider = () => new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "CCCCCC" } },
  children: [new TextRun("")], spacing: { before: 160, after: 160 }
});

// 日期大标题
const dayTitle = (text) => new Paragraph({
  spacing: { before: 360, after: 120 },
  border: { left: { style: BorderStyle.SINGLE, size: 20, color: GOLD } },
  indent: { left: 240 },
  children: [new TextRun({ text, font: "黑体", size: 32, bold: true, color: NAVY })]
});

// 小节标题
const secTitle = (text) => new Paragraph({
  spacing: { before: 200, after: 80 },
  children: [new TextRun({ text, font: "黑体", size: 26, bold: true, color: NAVY })]
});

// 带序号的条目
const item = (num, label, content) => new Paragraph({
  spacing: { before: 80, after: 80, line: 320, lineRule: "auto" },
  indent: { left: 240 },
  children: [
    new TextRun({ text: `${num}.  `, font: "宋体", size: 24, bold: true }),
    new TextRun({ text: label, font: "宋体", size: 24, bold: true }),
    new TextRun({ text: content, font: "宋体", size: 24 })
  ]
});

// 子条目
const sub = (label, content) => new Paragraph({
  spacing: { before: 60, after: 60, line: 320, lineRule: "auto" },
  indent: { left: 480 },
  children: [
    new TextRun({ text: "·  ", font: "宋体", size: 24, color: GOLD }),
    label ? new TextRun({ text: label, font: "宋体", size: 24, bold: true }) : new TextRun(""),
    new TextRun({ text: content, font: "宋体", size: 24 })
  ]
});

// 成果汇总表
const makeTable = (rows) => new Table({
  columnWidths: [2000, 7400],
  width: { size: 9400, type: WidthType.DXA },
  margins: { top: 100, bottom: 100, left: 180, right: 180 },
  rows: [
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          borders: cellB, shading: { fill: NAVY, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [p([new TextRun({ text: "维度", font: "黑体", size: 24, bold: true, color: "FFFFFF" })], { alignment: AlignmentType.CENTER })]
        }),
        new TableCell({
          borders: cellB, shading: { fill: NAVY, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [p([new TextRun({ text: "核心进展与成果", font: "黑体", size: 24, bold: true, color: "FFFFFF" })], { alignment: AlignmentType.CENTER })]
        })
      ]
    }),
    ...rows.map(([dim, content], i) => new TableRow({
      children: [
        new TableCell({
          borders: cellT,
          shading: { fill: i % 2 === 0 ? LIGHT_BLUE : "FFFFFF", type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [p([new TextRun({ text: dim, font: "宋体", size: 24, bold: true })], { alignment: AlignmentType.CENTER })]
        }),
        new TableCell({
          borders: cellT,
          shading: { fill: i % 2 === 0 ? LIGHT_BLUE : "FFFFFF", type: ShadingType.CLEAR },
          children: [p([new TextRun({ text: content, font: "宋体", size: 24 })])]
        })
      ]
    }))
  ]
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: "宋体", size: 24, color: "222222" } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: "黑体", size: 32, bold: true, color: NAVY },
        paragraph: { spacing: { before: 400, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: "黑体", size: 26, bold: true, color: NAVY },
        paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1 } }
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1600, right: 1260, bottom: 1600, left: 1260 } } },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" } },
        spacing: { after: 100 },
        children: [new TextRun({ text: "乡村硅谷  工作汇报  2026年4月19日—4月29日", font: "宋体", size: 18, color: LIGHT })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        border: { top: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" } },
        spacing: { before: 100 },
        children: [
          new TextRun({ text: "— ", font: "宋体", size: 18, color: LIGHT }),
          new TextRun({ children: [PageNumber.CURRENT], font: "宋体", size: 18, color: LIGHT }),
          new TextRun({ text: " —", font: "宋体", size: 18, color: LIGHT })
        ]
      })] })
    },
    children: [
      // === 封面 ===
      blank(), blank(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 200 },
        children: [new TextRun({ text: "乡村硅谷", font: "黑体", size: 56, bold: true, color: NAVY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120 },
        children: [new TextRun({ text: "工  作  汇  报", font: "黑体", size: 48, bold: true, color: NAVY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "2026年4月19日 — 4月29日", font: "宋体", size: 26, color: GRAY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "汇报主体：杨辉 / 乡村硅谷", font: "宋体", size: 24, color: GRAY })] }),
      blank(), blank(),
      divider(),
      blank(), blank(),
      new Paragraph({ children: [new PageBreak()] }),

      // === 一、工作概况 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、阶段工作概况")] }),
      p([t("本阶段（2026年4月19日至4月29日）是乡村硅谷发展的里程碑时期，核心进展聚焦于高层政务对接、国际业务突破、行业标准制定及理论体系固化：")]),
      blank(),
      p([tB("1.  顶级政务对话："), t("向衢江区四大班子进行 OPC 专题汇报并获深度认同，确立了下山参与衢江区 OPC 建设的合作意向。")], { indent: { left: 240 } }),
      p([tB("2.  国际业务实战："), t("全流程采用 AI 处理模式，成功完成并交付了瑞士某顶级会议的会务活动策划全案（招标文件）。")], { indent: { left: 240 } }),
      p([tB("3.  行业标准立旗："), t("正式向中关村创促会提交了《OPC 团体标准》起草第一稿，确立了乡村硅谷作为行业标准制定者的地位。")], { indent: { left: 240 } }),
      p([tB("4.  理论体系固化："), t("“AI 全链路赋能”理论正式定型，完成《OPC 思想体系白皮书 V1.0》，确立了“五字诀”及精英/凡人谱系全景。")], { indent: { left: 240 } }),
      p([tB("5.  基建与行政闭环："), t("完成康投项目工程交接，梳理并启动资规验收最终闭环程序。")], { indent: { left: 240 } }),
      blank(),
      divider(),

      // === 二、主要工作详情 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、主要工作详情")] }),

      dayTitle("4月19日—20日：理论固化与政协赋能筹备"),
      sub("理论体系定型：", "完成《杨辉_OPC思想体系白皮书_V1.0》，确立“小、易、快、轻、灵”五字诀，明确“精英/凡人/银发”分类逻辑。"),
      sub("AI全链路赋能：", "正式提出该术语并应用于政协授课筹备，完成《顶级授课脚本》及 H5 交互演示器制作。"),
      sub("视觉资产：", "调用“即梦”Seedance 2.0 模型生成史诗级长镜头视频，展现 AI 工业化制片顶级水准。"),
      blank(),

      dayTitle("4月21日—23日：国企赋能探讨与商务谈判"),
      sub("国企AI赋能：", "调研衢州市人才科创集团，探讨 AI 赋能现有系统路径，达成向国企范围铺开合作的初步意向。"),
      sub("宁衢交流：", "接待宁波发改委吴主任一行莅临乡村硅谷考察调研。"),
      sub("康投商谈：", "针对康投股权收购事宜进行 6 小时高强度商务谈判。"),
      sub("形象片开发：", "完成 160 秒 H5 高清视频《山间的鸿毛》，确立“精神避风港、OPC道场”叙事定义。"),
      blank(),

      dayTitle("4月24日：衢江区四大班子高层汇报（核心突破）"),
      sub("汇报概况：", "向衢江区四大班子（含法检两院及局办负责人）汇报 OPC 通识与实务。"),
      sub("会议成果：", "区委归书记高度认可，正式邀请乡村硅谷参与衢江区 OPC 建设。"),
      sub("国际订单：", "下午正式获取并启动瑞士顶级会议会务全案订单。"),
      blank(),

      dayTitle("4月25日—28日：高压交付与标准提交"),
      sub("瑞士全案：", "封闭开发 4 天，利用 AI 成功完成瑞士会议招标文件交付，交付质量远超预期。"),
      sub("标准起草：", "完成并提交《OPC 团体标准》第一稿至中关村创促会（ZSA），杨辉担任主起草人。"),
      sub("金融AI：", "设计金丰木业 AI 财务 Agent 矩阵，完成多币种结算自动化模版。"),
      blank(),

      dayTitle("4月29日：衢江区落地实务推进"),
      sub("政务深度对接：", "上午在衢江区政府沟通 OPC 社区发展思路。"),
      sub("基层实务探讨：", "下午与社区中心刘曦主任深入探讨 OPC 在社区落地的具体方式方法。"),
      blank(),

      // === 三、核心成果汇总 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、核心成果汇总")] }),
      blank(),
      makeTable([
        ["政务关系", "获衢江区四大班子深度认可，归书记邀请参与全区 OPC 建设；接待宁波发改委调研"],
        ["行业地位", "中关村 OPC 团体标准首稿提交，杨辉担任主起草负责人"],
        ["业务营收", "顺利交付瑞士顶级会议会务全案招标文件，实现高净值订单闭环"],
        ["理论体系", "《OPC 思想体系白皮书 V1.0》发布；“AI 全链路赋能”理论正式应用于政务授课"],
        ["技术资产", "《山间的鸿毛》160s 4K H5 交互预览器；姑蔑古国 H5 演示器；AI 财务结算矩阵"],
        ["基建行政", "康投项目工程正式移交远程；资规验收最后闭环流程（胡斌科长对接）已启动"],
        ["小说创作", "《三国演算》第 8-11 章完成，伏笔系统升级至 F-42"]
      ]),
      blank(),
      divider(),

      // === 四、下阶段重点 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、下阶段工作重点")] }),
      blank(),
      p([t("1.  衢江区落地："), t("将与刘曦主任讨论的“社区实务方法”转化为可落地的试点方案及操作手册。")], { indent: { left: 240 } }),
      p([t("2.  资规验收："), t("派人递送资料，确保“资规确认书”在近 1-2 周内正式办结。")], { indent: { left: 240 } }),
      p([t("3.  国企赋能："), t("启动与人才科创集团的二轮对接，细化国企范围 AI 赋能的铺开方案。")], { indent: { left: 240 } }),
      p([t("4.  标准深化："), t("跟进中关村创促会对标准首稿的反馈意见，启动第二阶段修订。")], { indent: { left: 240 } }),
      blank(), blank(),
      p([t("汇报人：杨辉")], { alignment: AlignmentType.RIGHT }),
      p([t("2026年4月29日")], { alignment: AlignmentType.RIGHT })
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/Users/yanghui/Desktop/乡村硅谷工作汇报_2026Q2_0419-0429.docx', buf);
  console.log('汇报已保存到桌面');
});
