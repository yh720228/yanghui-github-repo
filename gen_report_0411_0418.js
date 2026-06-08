const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat
} = require('docx');
const fs = require('fs');

const NAVY = "1A3C6E";
const GRAY = "555555";
const LIGHT = "999999";

const tableBorder = { style: BorderStyle.SINGLE, size: 4, color: NAVY };
const cellBorder = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };
const lightB = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const lightCell = { top: lightB, bottom: lightB, left: lightB, right: lightB };

const sp = (before, after, line=320) => ({ spacing: { before, after, line, lineRule: "auto" } });

const p = (children, extra={}) => new Paragraph({ ...sp(80,80), children, ...extra });
const t = (text, opts={}) => new TextRun({ text, font: "宋体", size: 24, ...opts });
const tb = (text) => new TextRun({ text, font: "宋体", size: 24, bold: true });
const blank = () => new Paragraph({ children: [new TextRun("")], ...sp(60,60) });
const divider = () => new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "CCCCCC" } },
  children: [new TextRun("")], ...sp(160,160)
});
const h1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1, ...sp(400,160),
  children: [new TextRun({ text, font: "黑体", size: 32, bold: true, color: NAVY })]
});
const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2, ...sp(280,120),
  children: [new TextRun({ text, font: "黑体", size: 28, bold: true, color: NAVY })]
});
const h3 = (text) => new Paragraph({
  ...sp(200,80),
  children: [new TextRun({ text, font: "黑体", size: 26, bold: true, color: "2C5F9E" })]
});
const li = (label, body_text) => new Paragraph({
  ...sp(80,80), indent: { left: 480, hanging: 280 },
  children: label
    ? [new TextRun({ text: label, font: "宋体", size: 24, bold: true }), new TextRun({ text: body_text||"", font: "宋体", size: 24 })]
    : [new TextRun({ text: body_text||"", font: "宋体", size: 24 })]
});
const note = (text) => new Paragraph({
  ...sp(60,60), indent: { left: 480 },
  children: [new TextRun({ text, font: "宋体", size: 22, color: GRAY, italics: true })]
});

function makeTable(headers, rows, colWidths) {
  return new Table({
    columnWidths: colWidths,
    margins: { top: 100, bottom: 100, left: 160, right: 160 },
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h, i) => new TableCell({
          borders: cellBorder,
          width: { size: colWidths[i], type: WidthType.DXA },
          shading: { fill: NAVY, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: h, font: "黑体", size: 24, bold: true, color: "FFFFFF" })]
          })]
        }))
      }),
      ...rows.map((row, ri) => new TableRow({
        children: row.map((cell, ci) => new TableCell({
          borders: lightCell,
          width: { size: colWidths[ci], type: WidthType.DXA },
          shading: { fill: ri%2===0 ? "EEF3FA" : "FFFFFF", type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({
            alignment: ci===0 ? AlignmentType.CENTER : AlignmentType.LEFT,
            children: [new TextRun({ text: cell, font: "宋体", size: 22, bold: ci===0 })]
          })]
        }))
      }))
    ]
  });
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "宋体", size: 24, color: "222222" } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
        run: { font: "黑体", size: 32, bold: true, color: NAVY },
        paragraph: { spacing: { before: 400, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal",
        run: { font: "黑体", size: 28, bold: true, color: NAVY },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 } },
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 } } },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: NAVY } },
        spacing: { after: 100 },
        children: [new TextRun({ text: "乡村硅谷  工作汇报  2026年4月11日—18日", font: "宋体", size: 18, color: NAVY })]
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
      // ===== 封面 =====
      blank(), blank(),
      new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0,200),
        children: [new TextRun({ text: "乡村硅谷", font: "黑体", size: 52, bold: true, color: NAVY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0,120),
        children: [new TextRun({ text: "工  作  汇  报", font: "黑体", size: 44, bold: true, color: NAVY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0,80),
        children: [new TextRun({ text: "汇报周期：2026年4月11日 — 4月18日", font: "宋体", size: 24, color: GRAY })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0,80),
        children: [new TextRun({ text: "汇报主体：杨辉 / 乡村硅谷", font: "宋体", size: 24, color: GRAY })] }),
      blank(), blank(),
      divider(),
      new Paragraph({ children: [new PageBreak()] }),

      // ===== 一、总体概述 =====
      h1("一、总体工作概述"),
      p([t("本阶段（2026年4月11日至4月18日）工作横跨内容创作、AI教学、北京高端商务出访、乡村硅谷对外接待及多项重大文件起草，是乡村硅谷在思想输出、资源整合与标准建立三个维度同步加速的关键一周。")]),
      blank(),
      p([t("主要工作围绕以下五条主线展开：")]),
      li("教学输出线：", "持续推进对基层干部的 AI 通识公益课教案编写，完成两套完整教案。"),
      li("北京资源线：", "赴北京进行高端商务拜访，完成京东集团、中关村大数据联盟、中关村创促会三大核心对接。"),
      li("标准制定线：", "与中关村创促会达成制定中国首个 OPC 团体标准的意向，杨辉担任起草负责人。"),
      li("内容创作线：", "完成《三国演算》多章创作，同时启动《乡村硅谷纪实文学》初稿并生成 .docx 版本。"),
      li("文件起草线：", "同步推进《OPC 社区建设白皮书》《OPC 原创思想白皮书》等多份重量级文件。"),
      blank(),
      divider(),

      // ===== 二、每日详情 =====
      new Paragraph({ children: [new PageBreak()] }),
      h1("二、每日工作详情"),

      // --- 4月11日 ---
      h2("4月11日（周六）：AI 演算长篇小说项目启动"),
      p([t("正式启动利用 AI 进行演算编写、爆改历史名著的长篇小说创作项目，标志着杨辉在 AI 文学创作领域的重要布局。")]),
      blank(),

      // --- 4月12日 ---
      h2("4月12日（周日）：课件编写与接待"),
      li("", "继续编写周一乡镇干部 AI 专项课件，内容面向基层政务人员的 AI 通识与应用能力培训。"),
      li("", "编写衢江区人社局三天两晚 OPC 专项培训课程系统性课件，涵盖 OPC 理论体系、实操路径及典型案例。"),
      li("", "晚上接待北京互联网公司封闭开发团队到访乡村硅谷。"),
      blank(),

      // --- 4月13日 ---
      h2("4月13日（周一）：基层授课与北京出行"),
      li("", "下午赴镇里为基层干部讲授 AI 通识课程，内容涵盖人工智能基础认知、AI 前沿动态及 AI 实用技能培训，践行技术平权理念。"),
      li("", "下午接待北京互联网公司封闭开发团队，持续推进封闭开发期间的接待与对接工作。"),
      li("", "晚上启程前往杭州，转赴北京开展商务行程。"),
      blank(),

      // --- 4月14日 ---
      h2("4月14日（周二）：北京商务行程·京东与大数据联盟"),
      h3("上午：京东集团商务洽谈"),
      p([t("与京东集团就在北京密云引入乡村硅谷 OPC 相关项目进行了深度探讨。京东集团作为头部互联网平台，密云项目的落地将为 OPC 模式向京津冀区域扩展打开新通道，具有重要的战略意义。")]),
      blank(),
      h3("下午：中关村大数据产业联盟 OPC 行业闭门会"),
      li("", "向联盟系统对接了乡村硅谷在 OPC 方面的发展历程、核心思路与未来方向。"),
      li("", "大数据联盟梳理并对接了在 OPC 平台体系各关键环节中可提供的赋能资源，涵盖数据、技术、生态等多个维度。"),
      note("总体评价：收获巨大，是 OPC 生态建设向行业标准化与资源整合迈进的重要节点。"),
      blank(),

      // --- 4月15日 ---
      h2("4月15日（周三）：中关村创促会·OPC 标准制定意向达成"),
      h3("上午：中关村创业生态发展促进会专项洽谈"),
      p([t("与中关村创业生态发展促进会秘书长及相关工作人员就 OPC 行业发展现状及团体标准制定进行了深度洽谈，达成以下核心共识：")]),
      li("", "双方就推动制定中国第一个 OPC 团体标准达成初步意向。"),
      li("", "以团体标准为基础，未来争取上升为国家标准，奠定中国 OPC 行业规范化根基。"),
      li("", "杨辉担任 OPC 团体标准起草负责人。"),
      note("战略意义：这是乡村硅谷从实践者迈向行业标准制定者的关键一步，将确立乡村硅谷在全国 OPC 生态中的核心话语权。"),
      blank(),
      h3("下午（返程途中）：OPC 思想深度进化"),
      p([t("乘火车返回衢州途中，完成 OPC 核心理念的精炼升级，并于当日同步完成多项重要成果：")]),
      li("五字诀精炼：", "小（经济原子化）、易（智力平权化）、快（逻辑敏捷化）、轻（结构虚拟化）、灵（液态创业/千手如来）。"),
      li("思想五论确立：", "技术平权论、战胜自我论、全民共富论、银发OPC论、强弱文明论。"),
      li("文件产出：", "生成《杨辉_OPC思想体系白皮书_V1.0.docx》、《乡村硅谷_衢州OPC场景创新能力申报书_V1.0.docx》、《AI通识+OPC通识_开篇演讲稿.docx》。"),
      li("认证构想：", "明确 CQM 认证 + 中关村团体标准双轨并行模式，认证分级与 OPC 接单权限挂钩。"),
      blank(),

      // --- 4月16日 ---
      h2("4月16日（周四）：政府接待、媒体采访与商标事务"),
      li("领导调研接待：", "上午接待衢江区副书记梁冰一行莅临乡村硅谷调研考察。"),
      li("媒体专访：", "接受衢州市农业农村局胡晓飞处长专访，系统讲述了乡村硅谷的前世今生与一路历程，采访内容涵盖创业缘起（优家/YOU+）、思维升维（硅谷考察）、落地衢州（150个村庄选址）、技术平权与OPC（米兰57岁4天建站）、未来展望（CQM认证与OPC生态）五大板块。采访内容整理为《杨辉：从"优家"到"乡村硅谷"》存档。"),
      li("商标转让：", "下午办理乡村硅谷 DeepWork 商标转让相关事宜。"),
      blank(),

      // --- 4月17日 ---
      h2("4月17日（周五）：《三国演算》创作冲刺"),
      p([t("集中完成《三国演算》长篇小说四章内容（第八至第十一章），并完成第三至第八章连环画风格21:9封面图的生成，全面更新创作记忆库至第十一章，伏笔系统升级至F-42。")]),
      li("第八章：", "双线并行结构——关羽烧信揭秘戏志才渊源；戏志才留诸葛亮之信。"),
      li("第九章：", "一张纸的旅程——太史令奏折辗转落入刘备之手；陶谦托付徐州。"),
      li("第十章：", "小人物视角+黑色幽默——漏网宦官毕岚现身，以母换承诺，藏水道图于书架。"),
      li("第十一章：", "陶谦去世，刘备接徐州；曹操北方冷判；客栈无名人埋入悬念（F-41）。"),
      blank(),

      // --- 4月18日 ---
      h2("4月18日（周六）：多线并进，全力冲刺"),
      p([tb("今日承担工作任务共9项，为本阶段工作密度最高的一天：")]),
      blank(),
      li("①", "为衢江区政协编写 AI 能力提升公益课教案（周一使用）。"),
      li("②", "为杜泽镇基层干部编写 AI 能力提升公益课教案（周二使用）。"),
      li("③", "完成《乡村硅谷纪实文学》初稿《山在那里，我就去了》，并生成 .docx 版本发桌面，用于经白爷转交新华社，推动乡村硅谷进入公众视野。"),
      li("④", "正式动笔撰写《乡村硅谷 OPC 社区发展建设白皮书》，完成后提交衢州市相关部门和领导审阅，推进 OPC 社区建设落地。"),
      li("⑤", "推进中关村创促会 OPC 团体标准起草工作（杨辉为起草负责人）。"),
      li("⑥", "启动《OPC 原创思想白皮书》写作，将杨辉五字诀、思想五论、精英OPC四大分类等理论体系化，确立思想话语权。"),
      li("⑦", "启动衢州市人才科创集团各业务板块 AI 赋能路径研究与方案探索工作。"),
      blank(),
      divider(),

      // ===== 三、阶段性成果 =====
      new Paragraph({ children: [new PageBreak()] }),
      h1("三、阶段性成果汇总"),
      blank(),
      makeTable(
        ["维度", "核心成果"],
        [
          ["教学输出", "完成衢江区政协、杜泽镇两套 AI 公益课教案；4月13日完成乡镇干部授课"],
          ["北京资源", "完成京东（密云OPC）、中关村大数据联盟（资源对接）、中关村创促会（标准制定）三大核心拜访"],
          ["标准制定", "达成中国首个 OPC 团体标准制定意向，杨辉担任起草负责人，未来目标升格国家标准"],
          ["思想成果", "精炼五字诀、五论、精英OPC四大分类，生成白皮书V1.0、申报书V1.0、演讲稿等三份核心文件"],
          ["文学创作", "《三国演算》完成第八至第十一章；《乡村硅谷纪实文学》完成初稿及.docx版本"],
          ["媒体布局", "完成胡晓飞处长专访，素材整理完毕，纪实文学.docx已可交付白爷转新华社"],
          ["政务对接", "接待衢江区副书记梁冰调研；向衢江区政府送报OPC讲座报告；DeepWork商标转让推进"],
          ["认证体系", "明确CQM认证+中关村标准双轨并行；认证分级与接单权限挂钩的平台构想成型"],
        ],
        [2000, 7360]
      ),
      blank(),
      divider(),

      // ===== 四、后续重点跟进 =====
      h1("四、后续重点跟进事项"),
      blank(),
      makeTable(
        ["优先级", "事项", "目标时间"],
        [
          ["紧急", "衢江区政协 AI 能力提升课（授课）", "4月20日（周一）下午"],
          ["紧急", "杜泽镇基层干部 AI 能力提升课（授课）", "4月21日（周二）下午"],
          ["重要", "衢州市人才科创集团各业务板块 AI 赋能方案研究", "4月19日启动"],
          ["重要", "《衢州乡村硅谷 OPC 社区建设发展白皮书》完稿交审", "本周内"],
          ["重要", "OPC 社区搭建完整链路文档", "本周内"],
          ["战略", "中关村创促会 OPC 团体标准正式起草流程推进", "持续"],
          ["战略", "《OPC 原创思想白皮书》成稿", "持续"],
          ["战略", "纪实文学.docx 交给白爷，推动新华社采访", "尽快"],
        ],
        [1200, 5360, 2000]
      ),
      blank(), blank(),
      new Paragraph({
        alignment: AlignmentType.RIGHT, ...sp(80,80),
        children: [new TextRun({ text: "本报告由工作日记助手根据2026年4月11日至18日每日工作记录汇总生成", font: "宋体", size: 18, color: LIGHT, italics: true })]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/Users/yanghui/Desktop/乡村硅谷工作汇报_2026Q2_0411-0418.docx', buf);
  console.log('已保存到桌面');
});
