const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, ShadingType, PageNumber, Header, Footer
} = require('docx');
const fs = require('fs');
const PF = "微软雅黑";
const GOLD = "B8860B";
const DARK = "1A1A2E";
const GRAY = "555555";
const ACCENT = "2E4057";

const children = [
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`乡村硅谷·衢州 OPC 场景创新能力申报书`,bold:true,size:48,font:"微软雅黑",color:"1A1A2E"})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`V1.0 (2026版)`,bold:true,size:28,font:"微软雅黑",color:"B8860B"})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`申报主体：乡村硅谷 (Rural Silicon Valley)`,bold:true,size:24,font:"微软雅黑",color:"1A1A2E"})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`日期：2026年4月12日`,bold:true,size:22,font:"微软雅黑",color:"555555"})]}),
  new Paragraph({spacing:{before:160,after:160},border:{bottom:{style:BorderStyle.SINGLE,size:4,color:"CCCCCC"}},children:[]}),
  new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:280,after:120},children:[new TextRun({text:`一、 申报背景与主体概况`,bold:true,size:28,font:"微软雅黑",color:"2E4057",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`当前，AI 技术正引发全球范围内的生产力革命。衢州市作为数字化改革的先行者，已正式启动第一批人工智能（AI）场景需求与供给能力清单征集。乡村硅谷作为中关村创业生态发展促进会理事单位及大数据联盟会员单位，立足衢州，致力于打造“中国县域 AI 普惠第一样本”，现正式提交场景创新能力申报。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`1.2 主体优势`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 官方对接:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 衢州市数据局已与乡村硅谷完成深度业务场景与能力对接，双方在县域 AI 落地路径上达成高度共识。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 资源背书:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 乡村硅谷已与中关村大数据产业联盟建立深度绑定。该联盟覆盖的尖端数据技术资源（涵盖算法、算力、底层框架、行业模型等）可全面覆盖衢州市数据领域的业务需求。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 导师体系:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 拥有由步超（政策智库）、陈向群（北大教授）、孙鹏（百度 Apollo）及多位一线实战导师构成的智囊团，确保“理论领先 + 实战落地”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:280,after:120},children:[new TextRun({text:`二、 核心理念：AI 时代的一人公司（OPC）范式`,bold:true,size:28,font:"微软雅黑",color:"2E4057",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`乡村硅谷申报的核心逻辑在于 “OPC（One Person Company，一人公司）” 模式。我们认为，AI 给个体带来的本质价值是“战胜自我”，即通过 AI 杠杆，让普通人、基层干部和退休人士都能进化为独立的“小微数字经济体”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`2.1 “小、易、快、轻、灵” 五字诀`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 小 (Small):`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 主体原子化，每一个微小个体，借助 AI 杠杆，都能演化为独立、完整、闭环的“小微数字经济体”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 易 (Easy):`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 智力平权，AI 抹平技术鸿沟，让编程、设计、法务等不再是精英专利，普通人可轻松参与。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 快 (Fast):`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 极速验证，以快打慢。AI 辅助下的 OPC 可以低成本、高频次地进行市场“探针”测试。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 轻 (Light):`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 轻资产运行，以 AI Agent（智能体）驱动虚拟工作流。一个人、一台电脑、一组智能体，即可驱动价值链。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 灵 (Agile):`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 发展路径柔性化。OPC 具备极高环境适应性，像“液态”一样渗透进任何细分领域，进退自如。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:280,after:120},children:[new TextRun({text:`三、 核心场景创新能力清单`,bold:true,size:28,font:"微软雅黑",color:"2E4057",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`基于衢州数据局的对接需求，乡村硅谷提供以下四大类场景创新能力：`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`3.1 “政务幕僚型” OPC（针对领导干部与职能部门）`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`能力描述：将施政理念与治理经验注入专属 AI 智能体，打造“施政数字幕僚”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`典型场景：政策智能研判、政务公文 AI 助手、民生诉求精准分类、决策支持虚拟智囊。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`价值点：提升治理水平，让“治理经验 × AI = 超级干部”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`3.2 “基层治理型” OPC（针对村社网格员与凡人 OPC）`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`能力描述：通过 AI 普惠工具包，让基层工作人员成为“全能型网格员”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`典型场景：社区 AI 咨询台、纠纷调解 AI 助手、农村数字化运营（AI 农技顾问）。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`价值点：实现技术平权，提升基层人均服务效能。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`3.3 “银发赋能型” OPC（针对退休人士与中老年群体）`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`能力描述：为银发群体提供“数字武器”，重新焕发其社会价值。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`典型场景：银发 AI 创作工作室、生命经验数字化传承、轻量化在线服务接单。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`价值点：社会功德与普惠并举，让银发族从“背影”转为“积极参与者”。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`3.4 “行业垂直型” OPC（针对本地中小微企业）`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`能力描述：利用中关村大数据产业联盟的底层能力，快速构建行业模型。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`典型场景：衢州特色农业（如衢橘）AI 营销、本地旅游 AI 攻略定制、小微企业数字化降本增效工具。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`价值点：极低成本实现企业数字化转型。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:280,after:120},children:[new TextRun({text:`四、 落地保障与信任体系`,bold:true,size:28,font:"微软雅黑",color:"2E4057",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`4.1 中关村大数据产业联盟赋能`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`乡村硅谷作为联盟的延伸，可调动联盟内数千家头部企业的数据技术资产。凡衢州市政务或产业场景所需的算法、算力，均可通过联盟绿色通道快速导入。该联盟的技术厚度足以支撑衢州市数据领域全业务的升级与创新。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:180,after:80},children:[new TextRun({text:`4.2 双轨认证信任桥梁`,bold:true,size:26,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`为保障政务场景交付的安全与质量，乡村硅谷构建了双轨认证体系：`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 中关村团体标准:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 定义“OPC 是什么”，确立行业准入门槛。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· CQM (方圆标志认证) 评价:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 引入国家级第三方认证机构，为 OPCer 颁发能力评估证书，实现“一次证明，重复采信”，消除政府发包的后顾之忧。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:280,after:120},children:[new TextRun({text:`五、 社会价值与愿景：衢州样板`,bold:true,size:28,font:"微软雅黑",color:"2E4057",italics:false})]}),
  new Paragraph({spacing:{before:80,after:120},children:[new TextRun({text:`乡村硅谷在衢州的落地，不仅是场景的堆砌，更是一场“全民共富”的社会实验。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 共同富裕:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 通过 AI 赋能凡人与银发族，实现非依赖性增收，缩小数字鸿沟。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 文明跃迁:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 让衢州率先在“国家 AI 文明周期”中找到领先的县域位置。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:80,after:80},indent:{left:360},children:[new TextRun({text:`· 技术普惠:`,bold:true,size:24,font:"微软雅黑",color:"B8860B",italics:false}),new TextRun({text:` 真正实现“AI 向上（攀登高峰）”与“AI 向下（走进万家）”的平衡发展。`,bold:false,size:24,font:"微软雅黑",color:"1A1A2E",italics:false})]}),
  new Paragraph({spacing:{before:160,after:160},border:{bottom:{style:BorderStyle.SINGLE,size:4,color:"CCCCCC"}},children:[]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`申报单位：乡村硅谷 (Rural Silicon Valley)`,bold:true,size:22,font:"微软雅黑",color:"1A1A2E"})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:80},children:[new TextRun({text:`关联机构：中关村大数据产业联盟、中关村创业生态发展促进会`,bold:false,size:18,font:"微软雅黑",color:"555555"})]})
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: PF, size: 24, color: DARK } } },
    paragraphStyles: [
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: ACCENT, font: PF },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: DARK, font: PF },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 } }
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 } } },
    headers: { default: new Header({ children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
      children: [new TextRun({ text: "乡村硅谷·衢州 OPC 场景创新能力申报书", size: 18, font: PF, color: "999999" })]
    })] }) },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "第 ", size: 18, font: PF, color: "AAAAAA" }),
        new TextRun({ children: [PageNumber.CURRENT], size: 18, font: PF, color: "AAAAAA" }),
        new TextRun({ text: " 页", size: 18, font: PF, color: "AAAAAA" }),
      ]
    })] }) },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  const out = "/Users/yanghui/Desktop/乡村硅谷_衢州OPC场景创新能力申报书_V1.0.docx";
  fs.writeFileSync(out, buf);
  console.log("OK: " + out);
}).catch(e => { console.error(e.message); process.exit(1); });
