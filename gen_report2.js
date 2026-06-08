const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak
} = require('docx');
const fs = require('fs');

const NAVY = "1A3C6E";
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

// 日期大标题（带色块背景感）
const dayTitle = (text) => new Paragraph({
  spacing: { before: 360, after: 120 },
  border: { left: { style: BorderStyle.SINGLE, size: 20, color: NAVY } },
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
    new TextRun({ text: "·  ", font: "宋体", size: 24, color: NAVY }),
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
          children: [p([new TextRun({ text: "核心成果", font: "黑体", size: 24, bold: true, color: "FFFFFF" })], { alignment: AlignmentType.CENTER })]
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

// 待办表格
const makeTodoTable = (rows) => new Table({
  columnWidths: [400, 2800, 3800, 2400],
  width: { size: 9400, type: WidthType.DXA },
  margins: { top: 80, bottom: 80, left: 160, right: 160 },
  rows: [
    new TableRow({
      tableHeader: true,
      children: ["#", "事项", "用途/目标", "状态"].map((h, i) => new TableCell({
        borders: cellB, shading: { fill: NAVY, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [p([new TextRun({ text: h, font: "黑体", size: 22, bold: true, color: "FFFFFF" })], { alignment: AlignmentType.CENTER })]
      }))
    }),
    ...rows.map(([no, task, purpose, status], i) => new TableRow({
      children: [no, task, purpose, status].map((cell, j) => new TableCell({
        borders: cellT,
        shading: { fill: i % 2 === 0 ? LIGHT_BLUE : "FFFFFF", type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [p([new TextRun({ text: cell, font: "宋体", size: 22 })], { alignment: j === 0 || j === 3 ? AlignmentType.CENTER : AlignmentType.LEFT })]
      }))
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
        children: [new TextRun({ text: "乡村硅谷  工作汇报  2026年4月11日—4月18日", font: "宋体", size: 18, color: LIGHT })]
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
        children: [new TextRun({ text: "2026年4月11日 — 4月18日", font: "宋体", size: 26, color: GRAY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "汇报主体：杨辉 / 乡村硅谷", font: "宋体", size: 24, color: GRAY })] }),
      blank(), blank(),
      divider(),
      blank(), blank(),
      new Paragraph({ children: [new PageBreak()] }),

      // === 一、概述 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、阶段工作概述")] }),
      p([t("本阶段（2026年4月11日至4月18日）是乡村硅谷在AI教育普及、OPC生态建设、北京战略行程及内容创作方面全面发力的关键八天，工作涵盖五条主线：")]),
      blank(),
      p([tB("1.  AI 公益教育："), t("为衢江区政协、杜泽镇、人社局等基层单位编写 AI 课件与 OPC 专项教案，累计覆盖多场授课；")], { indent: { left: 240 } }),
      p([tB("2.  北京战略行程："), t("赴京与京东集团、中关村大数据产业联盟、中关村创促会完成三场高密度对接，收获巨大；")], { indent: { left: 240 } }),
      p([tB("3.  OPC 标准制定："), t("与中关村创促会达成中国首个 OPC 团体标准制定意向，杨辉担任起草负责人；")], { indent: { left: 240 } }),
      p([tB("4.  内容创作与文学："), t("完成《乡村硅谷纪实文学》初稿及 docx 版本，战略用途为通过白爷转交新华社推动采访；")], { indent: { left: 240 } }),
      p([tB("5.  《三国演算》创作："), t("AI 演算长篇小说正式启动，并在4月17日完成第八至十一章的集中冲刺创作。")], { indent: { left: 240 } }),
      blank(),
      divider(),
      new Paragraph({ children: [new PageBreak()] }),

      // === 二、每日工作详情 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、每日工作详情")] }),

      // 4月11日
      dayTitle("4月11日（周六）"),
      item(1, "AI 演算长篇小说启动：", "正式启动利用 AI 演算爆改历史名著的长篇小说创作项目，具体作品及创作纲领持续推进。"),
      blank(),

      // 4月12日
      dayTitle("4月12日（周日）"),
      item(1, "AI 课件编写：", "继续编写周一给乡镇干部上课所需的 AI 专项课件，面向基层政务人员的 AI 通识与应用能力培训。"),
      item(2, "OPC 专项课程课件：", "编写衢江区人社局三天两晚 OPC 专项培训课程的系统性课件，内容涵盖 OPC 理论体系、实操路径及典型案例。"),
      item(3, "访客接待：", "晚上接待北京互联网公司封闭开发团队到访乡村硅谷。"),
      blank(),

      // 4月13日
      dayTitle("4月13日（周一）"),
      item(1, "基层干部 AI 通识课：", "赴镇里为基层干部讲授 AI 通识课程，内容涵盖人工智能基础认知、AI 前沿动态及 AI 实用技能培训，推动 AI 知识向基层政务人员普及。"),
      item(2, "封闭开发团队接待：", "下午继续接待北京互联网公司封闭开发团队，推进对接工作。"),
      item(3, "出行：", "晚上启程前往杭州，转赴北京。"),
      blank(),

      // 4月14日
      dayTitle("4月14日（周二）—— 北京商务行程"),
      p([t("早上9点抵达北京，当天完成两场高强度对接：")], { indent: { left: 240 } }),
      blank(),
      secTitle("上午：京东集团商务洽谈"),
      sub("洽谈主题：", "探讨在北京密云引入乡村硅谷 OPC 相关项目事宜。"),
      sub("战略意义：", "京东集团作为头部互联网平台，密云项目的落地将为 OPC 模式向京津冀区域扩展打开新通道。"),
      blank(),
      secTitle("下午：中关村大数据产业联盟 OPC 行业闭门会"),
      sub("我方输出：", "向联盟系统对接了乡村硅谷在 OPC 方面的发展历程、核心思路与未来方向。"),
      sub("我方收获：", "大数据联盟系统梳理了在 OPC 平台体系各关键环节中可提供的赋能资源，涵盖数据、技术、生态等多个维度。"),
      sub("总体评价：", "收获巨大，是 OPC 生态建设向行业标准化与资源整合迈进的重要节点。"),
      blank(),

      // 4月15日
      dayTitle("4月15日（周三）—— 北京行程收官"),
      secTitle("上午：中关村创促会 OPC 标准制定意向（重大里程碑）"),
      p([t("地点：中关村创业生态发展促进会，参与人员：秘书长及相关工作人员。")], { indent: { left: 240 } }),
      sub("核心共识一：", "双方就推动制定中国第一个 OPC 团体标准达成初步意向。"),
      sub("核心共识二：", "以团体标准为基础，未来争取上升为国家标准，奠定中国 OPC 行业规范化根基。"),
      sub("战略意义：", "乡村硅谷从 OPC 实践者正式迈向行业标准制定者，杨辉担任起草负责人，将确立全国 OPC 生态的话语权。"),
      blank(),
      secTitle("下午：OPC 思想体系深度进化与成果固化"),
      sub("五字诀精炼：", "小（经济原子化）、易（智力平权化）、快（逻辑敏捷化）、轻（结构虚拟化）、灵（路径柔性化）正式确立。"),
      sub("思想五论确立：", "技术平权论、战胜自我论、全民共富论、银发OPC论、强弱文明论。"),
      sub("关键文档产出：", "《OPC 思想体系白皮书 V1.0》《衢州 OPC 场景创新能力申报书 V1.0》《AI 通识+OPC 通识开篇演讲稿》三份核心文件完成。"),
      sub("政务对接落地：", "衢州市数据局已正式到访完成业务对接；中关村大数据产业联盟技术资源全面覆盖衢州数据领域业务。"),
      blank(),
      secTitle("傍晚：返程衢州"),
      p([t("乘火车从北京返回衢州，途中持续思考如何将北京行程转化为 OPC 在衢州的实际落地成果。")], { indent: { left: 240 } }),
      blank(),

      // 4月16日
      dayTitle("4月16日（周四）"),
      item(1, "领导调研接待：", "上午接待衢江区副书记梁冰一行莅临乡村硅谷调研考察。"),
      item(2, "媒体专访：", "接受衢州市农业农村局胡晓飞处长专访，系统讲述乡村硅谷前世今生，内容涵盖：优家创业缘起、硅谷考察顿悟、选址衢州东坪、500天建设历程、57岁米兰技术平权案例、OPC 未来愿景五大板块。采访内容已整理存档。"),
      item(3, "商标转让办理：", "下午前往办理乡村硅谷 DeepWork 商标转让相关事宜。"),
      blank(),

      // 4月17日
      dayTitle("4月17日（周五）"),
      secTitle("《三国演算》创作集中冲刺"),
      p([t("完成第八章至第十一章共四章的系统性创作，各章叙事装置差异化明显：")], { indent: { left: 240 } }),
      sub("第八章：", "两封信，一个秘密——关羽烧信揭秘戏志才渊源，双线并行结构。"),
      sub("第九章：", "一纸入徐州，天下第一局——太史令奏折辗转落入刘备手中，陶谦托付徐州。"),
      sub("第十章：", "漏网之鱼——小人物视角+黑色幽默基调，毕岚以水道图换袁绍承诺。"),
      sub("第十一章：", "陶谦死，徐州烫——刘备接徐州，曹操北方冷判，悬念人物埋伏。"),
      p([t("同日完成第三至八章连环画风格 21:9 封面图生成，伏笔系统升级至 F-42。")], { indent: { left: 240 } }),
      blank(),

      // 4月18日
      dayTitle("4月18日（周六）"),
      secTitle("公益 AI 授课教案编写"),
      item(1, "衢江区政协教案：", "为下周一（4月20日）AI 能力提升课准备完整教案。"),
      item(2, "杜泽镇教案：", "为下周二（4月21日）基层干部 AI 能力提升课准备完整教案。"),
      p([t("课程性质均为公益授课，践行技术平权理念。")], { indent: { left: 240 } }),
      blank(),
      secTitle("同步推进的重要任务"),
      item(3, "《乡村硅谷 OPC 社区发展建设白皮书》：", "正式动笔，完成后提交衢州市相关部门和领导审阅，推进 OPC 社区建设落地。"),
      item(4, "《乡村硅谷纪实文学》：", "完成初稿《山在那里，我就去了》并生成 docx 版本，通过白爷转交新华社，争取采访报道，助力乡村硅谷快速进入公众视野。"),
      item(5, "OPC 团体标准起草：", "杨辉担任起草负责人，推进与中关村创促会的联合起草工作，目标制定中国第一个 OPC 团体标准，未来升级为国家标准。"),
      item(6, "《OPC 原创思想白皮书》：", "将杨辉 OPC 原创理论体系（五字诀、思想五论、精英OPC四大分类等）整理成独立白皮书，立体系、立旗帜。"),
      item(7, "衢州市人才科创集团 AI 赋能探索：", "针对其自身各业务板块，开展 AI 赋能路径研究与方案探索。"),
      blank(),
      divider(),
      new Paragraph({ children: [new PageBreak()] }),

      // === 三、成果汇总 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、阶段性成果汇总")] }),
      blank(),
      makeTable([
        ["北京战略行程", "与京东集团探讨密云 OPC 项目；参加大数据联盟闭门会获取全链路赋能资源；与中关村创促会达成首个 OPC 团体标准制定意向"],
        ["OPC 标准制定", "杨辉担任起草负责人，推进中国首个 OPC 团体标准，目标升格为国家标准"],
        ["OPC 思想体系", "五字诀、思想五论、精英OPC四大分类正式确立；三份核心文件（白皮书、申报书、演讲稿）完成"],
        ["AI 公益教育", "完成衢江区政协、杜泽镇两套 AI 授课教案；衢江区人社局 OPC 专项课件完成；完成镇级 AI 通识课授课"],
        ["政务接待对接", "接待衢江区副书记梁冰调研；接受市农业农村局胡晓飞处长专访；衢州市数据局完成业务场景对接"],
        ["内容文学创作", "《乡村硅谷纪实文学》初稿及 docx 版本完成，用于白爷转交新华社推动报道"],
        ["小说创作", "《三国演算》第八至十一章完成，伏笔系统升级至 F-42，封面图全部生成"],
        ["商标事务", "DeepWork 商标转让事宜正式启动办理"],
      ]),
      blank(),
      divider(),
      new Paragraph({ children: [new PageBreak()] }),

      // === 四、后续重点跟进 ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、后续重点跟进事项")] }),
      blank(),
      makeTodoTable([
        ["1", "OPC 团体标准起草", "中国首个OPC标准 → 未来升格国家标准", "紧急推进"],
        ["2", "OPC 社区建设白皮书", "提交市领导审阅，推进社区建设落地", "撰写中"],
        ["3", "OPC 原创思想白皮书", "立体系、立旗帜，确立话语权", "待动笔"],
        ["4", "衢江区政协 AI 授课", "下周一（4月20日）下午", "已备课"],
        ["5", "杜泽镇干部 AI 授课", "下周二（4月21日）下午", "已备课"],
        ["6", "纪实文学交付白爷", "白爷转交新华社，争取采访报道", "docx已完成"],
        ["7", "人才科创集团AI赋能", "研究其业务板块AI赋能路径，明日启动", "待研究"],
        ["8", "康投进场对接", "OPC社区建设费用由康投全额承担，审计与股权同步", "持续推进"],
      ]),
      blank(), blank(),
      divider(),
      blank(),
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "本报告由工作日记助手根据 2026年4月11日至4月18日每日工作记录汇总生成", font: "宋体", size: 18, italics: true, color: LIGHT })]
      }),
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { before: 40 },
        children: [new TextRun({ text: "乡村硅谷  杨辉  2026年4月18日", font: "宋体", size: 20, color: GRAY })]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/Users/yanghui/Desktop/乡村硅谷工作汇报_2026Q2_0411-0418.docx', buf);
  console.log('已保存到桌面');
});
