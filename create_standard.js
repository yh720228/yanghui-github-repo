const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, HeadingLevel, BorderStyle, WidthType, TableOfContents, ShadingType, VerticalAlign, PageNumber, Header, Footer, LevelFormat, PageBreak } = require('docx');
const fs = require('fs');

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 24 } // 12pt
      }
    },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", run: { size: 56, bold: true, font: "Arial" }, paragraph: { spacing: { before: 1440, after: 1440 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 32, bold: true, font: "Arial" }, paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 28, bold: true, font: "Arial" }, paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial" }, paragraph: { spacing: { before: 120, after: 60 }, outlineLevel: 2 } },
      { id: "Normal", name: "Normal", run: { size: 24, font: "Arial" }, paragraph: { spacing: { line: 360, after: 120 } } }
    ]
  },
  numbering: {
    config: [
      { reference: "bullet-list", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-list", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
    ]
  },
  sections: [{
    properties: {
      page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }, pageNumbers: { start: 1, formatType: "decimal" } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("T/ZSA XXXX—2026")] })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("第 "), new TextRun({ children: [PageNumber.CURRENT] }), new TextRun(" 页 共 "), new TextRun({ children: [PageNumber.TOTAL_PAGES] }), new TextRun(" 页")] })] })
    },
    children: [
      // Title Page
      new Paragraph({ text: "T/ZSA XXXX—2026", alignment: AlignmentType.LEFT, style: "Normal" }),
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("个人数字组织（OPC）能力要求与评价规范")] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2880 }, children: [new TextRun({ text: "2026-04-19 发布", size: 32 }), new TextRun({ text: "\t2026-04-20 实施", size: 32 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1440 }, children: [new TextRun({ text: "中关村标准化协会 发布", bold: true, size: 36 })] }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // Table of Contents
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("目 次")] }),
      new TableOfContents("目 次", { hyperlink: true, headingStyleRange: "1-3" }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // Front Matter
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("前 言")] }),
      new Paragraph({ text: "本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。" }),
      new Paragraph({ text: "请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。" }),
      new Paragraph({ text: "本文件由中关村标准化协会提出并归口。" }),
      new Paragraph({ text: "本文件起草单位：中关村创业生态发展促进会、乡村硅谷（衢州）大数据科技有限责任公司、[其他单位待补充]。" }),
      new Paragraph({ text: "本文件主要起草人：杨辉、[待补充]。" }),

      // Introduction
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("引 言")] }),
      new Paragraph({ text: "随着人工智能（AIGC）技术的爆发式增长，社会生产力的组织形式正在发生深刻变革。个体通过集成智能代理（Agent）与自动化流，展现出超越传统组织边界的效能。个人数字组织（OPC）作为数字经济的“原子化”单元，亟需一套标准化的能力框架与评价体系，以指导个体能力的系统化构建，并为政府、企业在购买此类新型服务时提供信用依据与质量保障。" }),

      // 1 Scope
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1 范围")] }),
      new Paragraph({ text: "本文件规定了个人数字组织（OPC）的一般要求、核心能力维度、成熟度分级、数字化作业流程、评价指标体系及评价程序。" }),
      new Paragraph({ text: "本文件适用于：" }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "指导个体通过人工智能技术构建高效率的数字组织能力；" }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "第三方机构对 OPC 进行能力评价、等级认证；" }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "政府及企事业单位采购 OPC 服务时的准入评价与质量核验。" }),

      // 2 Normative References
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2 规范性引用文件")] }),
      new Paragraph({ text: "下列文件对于本文件的应用是必不可少的。凡是注日期的引用文件，仅注日期的版本适用于本文件。" }),
      new Paragraph({ text: "GB/T 34948 数字化制造 术语" }),
      new Paragraph({ text: "GB/T 19013 质量管理 顾客满意 组织外部争议解决指南" }),
      new Paragraph({ text: "GB/T 35273 信息安全技术 个人信息安全规范" }),
      new Paragraph({ text: "GB/T 20271 信息安全技术 信息系统通用安全技术要求" }),
      new Paragraph({ text: "ISO/IEC 42001 人工智能管理体系标准" }),

      // 3 Terms and Definitions
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3 术语和定义")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 个人数字组织 One Person Company (OPC)")] }),
      new Paragraph({ text: "以个体为核心，通过集成人工智能、智能代理（Agent）及自动化工作流，构建出的具备独立业务闭环能力的最小化数字生产单元。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 原子化经济单元 Atomic Economic Unit")] }),
      new Paragraph({ text: "指打破传统层级制，能够独立在数字化市场中完成价值创造、交换与交付的最小经营单位。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 认知负荷卸载 Cognitive Offloading")] }),
      new Paragraph({ text: "指个体利用人工智能工具替代重复性、低创造性的认知任务，从而将核心精力集中于决策与战略规划的过程。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 智能代理集群 Agent Swarm")] }),
      new Paragraph({ text: "指由多个具备特定功能定义（Persona）的 AI 智能体组成的协同网络，用于自动化执行复杂业务逻辑。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.5 政务数字幕僚 Digital Governance Staff")] }),
      new Paragraph({ text: "指在政务场景下，利用 AI 辅助公职人员进行政策分析、决策研判及舆情响应的特定 OPC 形态。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.6 科研底座引擎 Scientific R&D Engine")] }),
      new Paragraph({ text: "指侧重于学术文献溯源、实验设计仿真、代码生成及全球科技资源链接的科研类 OPC。" }),

      // 4 General Requirements
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4 一般要求")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 法律与合规性")] }),
      new Paragraph({ text: "4.1.1 业务运行应严格遵守《中华人民共和国数据安全法》、《生成式人工智能服务管理暂行办法》等法律法规。" }),
      new Paragraph({ text: "4.1.2 严禁利用数字组织生成虚假、侵权、歧视性或危害国家安全的信息。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 管理体系要求")] }),
      new Paragraph({ text: "4.2.1 目标管理：应具备清晰的业务目标体系（如 OKR），并能将其转化为数字系统的考核指标。" }),
      new Paragraph({ text: "4.2.2 风险管控：应建立针对 AI 生成内容的真实性核验机制及数据防泄露规程。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 技术伦理与包容性")] }),
      new Paragraph({ text: "4.3.1 坚持“技术普惠”原则，确保 OPC 形态对不同年龄段（含银发族群）、不同学历背景的个体具备普适性。" }),
      new Paragraph({ text: "4.3.2 赋能银发族群重塑社会连接，使其从社会的背影转变为积极的、具备创造力的社会参与者。" }),

      // 5 Core Capability Dimensions
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5 核心能力维度")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 逻辑解构与工程化能力（核心大脑）")] }),
      new Paragraph({ text: "5.1.1 业务拆解：应能将复杂的商业命题拆解为原子化的任务节点，并定义各节点间的输入输出契约。" }),
      new Paragraph({ text: "5.1.2 SOP 数字化转换：应能将隐性行业经验转化为显性的、可供 AI 执行的标准作业程序（SOP）。" }),
      new Paragraph({ text: "5.1.3 流程容错设计：应能在数字化流程中设置逻辑分支，处理异常输出或低置信度结果。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 AI 工具链编排与调度能力（执行之手）")] }),
      new Paragraph({ text: "5.2.1 Agent 集群构建：应能根据任务需求，配置具备不同专家属性（Persona）的智能体，并实现多代理协同（Multi-Agent Collaboration）。" }),
      new Paragraph({ text: "5.2.2 RAG 知识检索增强：应能构建私有向量数据库，实现组织知识的精准检索与实时反馈。" }),
      new Paragraph({ text: "5.2.3 自动化流串联：应能利用低代码工具实现跨应用（Cross-App）的数据自动流转。" }),

      // 6 Classifications and Maturity
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6 个体组织分类与成熟度等级")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1 组织分类")] }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "卓越型（Elite）：境界为“改变世界”，侧重于高精尖领域的行业变革与价值创新。" }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "成长型（Ordinary）：境界为“超越自我”，侧重于技能跃迁与微型经济体的自洽增收。" }),
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "普惠型（Silver-haired）：境界为“生命重塑”，侧重于利用技术重返社会价值舞台，由社会背影转变为积极参与者。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2 成熟度等级（L1-L5）")] }),
      new Paragraph({ text: "L1（引导级）：使用孤立 AI 工具进行辅助，流程随机，高度依赖人工干预。" }),
      new Paragraph({ text: "L2（规范级）：建立了初步的 SOP，关键步骤实现 AI 辅助，具备文档记录。" }),
      new Paragraph({ text: "L3（组织级）：实现了完整的数字化映射，形成自动化工作流，具备跨场景协同能力。" }),
      new Paragraph({ text: "L4（智能优化级）：具备数据驱动的自我优化能力，效能达到行业领先。" }),
      new Paragraph({ text: "L5（演化引领级）：具备高度自治能力，输出模式可供行业大规模复制，实现社会价值的最大化输出。" }),

      // 7 General Digital Operation Process
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7 数字化作业通用流程细则")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 阶段一：业务建模与方案规划")] }),
      new Paragraph({ text: "7.1.1 明确业务闭环：定义 OPC 的商业模式或服务产出。" }),
      new Paragraph({ text: "7.1.2 逻辑建模：使用工作流图谱（如 BPMN）将业务流程显性化。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 阶段二：环境部署与 Agent 编排")] }),
      new Paragraph({ text: "7.2.1 模型选择：根据任务精度与成本，选择闭源或开源模型底座。" }),
      new Paragraph({ text: "7.2.2 提示词工程：进行思维链（CoT）设计与指令对齐测试。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.3 阶段三：人机协同运行与质检")] }),
      new Paragraph({ text: "7.3.1 关键决策环节（如资金支付、法律声明、品牌定稿）强制设置人工核准点（HITL）。" }),

      // 8 Evaluation Indicator System
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8 评价指标体系（量化评分表）")] }),
      new Table({
        columnWidths: [2340, 2340, 3120, 1560],
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({ width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "评价一级指标", bold: true })] })] }),
              new TableCell({ width: { size: 2340, type: WidthType.DXA }, shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "二级指标", bold: true })] })] }),
              new TableCell({ width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "评价标准与得分建议", bold: true })] })] }),
              new TableCell({ width: { size: 1560, type: WidthType.DXA }, shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "权重", bold: true })] })] })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph({ text: "组织敏捷度" })] }),
              new TableCell({ children: [new Paragraph({ text: "认知卸载率" })] }),
              new TableCell({ children: [new Paragraph({ text: "卸载率 >80% (10分); 60-80% (8分); <60% (4分)" })] }),
              new TableCell({ children: [new Paragraph({ text: "15%" })] })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph({ text: "技术厚度" })] }),
              new TableCell({ children: [new Paragraph({ text: "Agent 协同深度" })] }),
              new TableCell({ children: [new Paragraph({ text: "多代理闭环协作 (10分); 单点调用 (5分)" })] }),
              new TableCell({ children: [new Paragraph({ text: "15%" })] })
            ]
          })
        ]
      }),

      // 11-15 Specific Domains
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("11 政务型 OPC：数字幕僚专项要求")] }),
      new Paragraph({ text: "11.1 核心职能要求" }),
      new Paragraph({ text: "11.1.1 政策解析精准度：应具备对政策文件的结构化拆解能力，要点提取准确率 ≥ 98%。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("12 科研型 OPC：科技引擎专项要求")] }),
      new Paragraph({ text: "12.1 文献综述深度：应具备跨语言文献实时综述与学术趋势预测能力。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("15 银发普惠型 OPC：社会价值专项要求")] }),
      new Paragraph({ text: "15.1 社会链接度：重点考核其对社区服务、邻里互助、非遗传承等社会公益场景的参与频率。" }),
      new Paragraph({ text: "15.2 评价导向：重点倾斜于“心理获得感”与“社会贡献频次”，而非单纯的经济产出。" }),

      // 17 Evaluation Procedure
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("17 评价程序与监督管理")] }),
      new Paragraph({ text: "17.1 数字化存证与审查" }),
      new Paragraph({ text: "评价机构应建立基于区块链的“能力存证平台”，OPC 的核心作业逻辑、典型交付物及用户评价应上链存储，确保评价数据的不可篡改性。" })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/Users/yanghui/Desktop/个人数字组织（OPC）能力要求与评价规范_V1.0.docx", buffer);
  console.log("Document created successfully on desktop.");
});
