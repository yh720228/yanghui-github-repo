const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, HeadingLevel, BorderStyle, WidthType, TableOfContents, ShadingType, VerticalAlign, PageNumber, Header, Footer, LevelFormat, PageBreak } = require('docx');
const fs = require('fs');

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", run: { size: 48, bold: true, font: "Arial" }, paragraph: { spacing: { before: 1440, after: 1440 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 32, bold: true, font: "Arial" }, paragraph: { spacing: { before: 480, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 28, bold: true, font: "Arial" }, paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial" }, paragraph: { spacing: { before: 120, after: 60 }, outlineLevel: 2 } },
      { id: "Normal", name: "Normal", run: { size: 22, font: "Arial" }, paragraph: { spacing: { line: 400, after: 200 }, alignment: AlignmentType.JUSTIFY } }
    ]
  },
  numbering: {
    config: [
      { reference: "bullet-list", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-list", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("T/ZSA XXXX—2026")] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("第 "), new TextRun({ children: [PageNumber.CURRENT] }), new TextRun(" 页 共 "), new TextRun({ children: [PageNumber.TOTAL_PAGES] }), new TextRun(" 页")] })] }) },
    children: [
      // 封面
      new Paragraph({ text: "T/ZSA XXXX—2026", style: "Normal" }),
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("个人数字组织（OPC）能力要求与评价规范")] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 4000 }, children: [new TextRun({ text: "2026-04-19 发布", size: 28 }), new TextRun({ text: "\t2026-04-20 实施", size: 28 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1440 }, children: [new TextRun({ text: "中关村标准化协会 发布", bold: true, size: 36 })] }),
      new Paragraph({ children: [new PageBreak()] }),

      // 目录
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("目 次")] }),
      new TableOfContents("目 次", { hyperlink: true, headingStyleRange: "1-3" }),
      new Paragraph({ children: [new PageBreak()] }),

      // 前言
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("前 言")] }),
      new Paragraph({ text: "本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。" }),
      new Paragraph({ text: "本标准旨在规范在生成式人工智能（AIGC）浪潮下涌现的“个人数字组织（OPC）”这一新型微型经济实体的能力框架。通过制定统一的评价标准，旨在打破传统组织壁垒，实现技术平权，并为政府、企事业单位采购相关服务提供权威信用基准。" }),
      new Paragraph({ text: "本文件由中关村标准化协会提出并归口。" }),
      new Paragraph({ text: "本文件主要起草人：杨辉、[待补充]。" }),

      // 1 范围
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1 范围")] }),
      new Paragraph({ text: "本文件规定了个人数字组织（OPC）的一般要求、核心能力维度、个体素质模型、数字化作业规范、成熟度评价指标、分类专项指南以及评价审核程序。" }),
      new Paragraph({ text: "本文件适用于指导个体（自然人）利用人工智能技术构建闭环、高效、自动化的数字组织；同时作为第三方评价机构、地方政府数据局、产业园区对 OPC 进行等级评价、资质认证及资源对接的参考标准。" }),

      // 2 规范性引用文件
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2 规范性引用文件")] }),
      new Paragraph({ text: "GB/T 34948 数字化制造 术语" }),
      new Paragraph({ text: "GB/T 35273 信息安全技术 个人信息安全规范" }),
      new Paragraph({ text: "GB/T 20271 信息安全技术 信息系统通用安全技术要求" }),
      new Paragraph({ text: "ISO/IEC 42001 人工智能管理体系标准" }),
      new Paragraph({ text: "T/ZSA 100 面向创新创业企业的管家式科技服务指南" }),

      // 3 术语和定义
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3 术语和定义")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 个人数字组织 One Person Company (OPC)")] }),
      new Paragraph({ text: "以单一自然人为决策核心，通过集成人工智能大模型（LLM）、多模态生成工具、智能代理（Agent）集群及自动化数字流，构建出的具备独立业务闭环能力、高度敏锐且具备自我演化特性的最小化生产单元。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 认知负荷卸载 Cognitive Offloading")] }),
      new Paragraph({ text: "指个体利用人工智能工具替代高重复性、逻辑明确但消耗精力的非决策性认知任务，从而将人类核心精力集中于战略决策、情感联结与原始创意的过程。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 智能代理集群 Agent Swarm")] }),
      new Paragraph({ text: "指由多个具备特定功能定义（Persona）的智能体组成的协同网络，通过握手协议实现复杂任务的自动化流转。其能力核心在于任务的自主拆解与执行反馈。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 认知资产化 Cognitive Assetization")] }),
      new Paragraph({ text: "指将个体的行业见解、隐性经验通过提示词工程、微调（Fine-tuning）或知识库构建（RAG），转化为可沉淀、可复用、可交易的数字资产的过程。" }),

      // 4 一般要求
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4 一般要求")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 法律与伦理合规性")] }),
      new Paragraph({ text: "4.1.1 业务运行应严格遵守《中华人民共和国数据安全法》、《生成式人工智能服务管理暂行办法》等法律法规。" }),
      new Paragraph({ text: "4.1.2 严禁利用数字组织生成任何虚假、侵权、歧视性或危害国家安全的信息内容。OPC 应具备基础的内容过滤机制。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 技术底座与基础设施")] }),
      new Paragraph({ text: "4.2.1 算力环境：应配置支撑主流大模型稳定运行的网络环境，并建立跨地域的算力冗余备份。" }),
      new Paragraph({ text: "4.2.2 工具链集成：应建立“一站式”数字驾驶舱，实现对模型、Agent、数据库、支付工具等要素的统一调度。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 社会包容性原则")] }),
      new Paragraph({ text: "4.3.1 坚持“普惠至上”。通过标准化的交互逻辑，确保护具备不同数字素养背景的群体（含银发族群）能够平等接入数字化生产力。" }),
      new Paragraph({ text: "4.3.2 赋能银发族群重塑社会连接，使其从社会的背影转变为积极的、具备创造力的社会参与者，实现生命价值的数字化延续。" }),

      // 5 核心能力维度
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5 核心能力维度（深纵解构）")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 逻辑解构与工程化能力（核心大脑）")] }),
      new Paragraph({ text: "5.1.1 业务建模能力：应能使用可视化工具将模糊的商业命题解构为逻辑严密的流程图谱，并识别其中的“关键决策点”。" }),
      new Paragraph({ text: "5.1.2 SOP 映射能力：应能将复杂的行业经验转化为结构化指令集，实现知识的数字化“硬化”。" }),
      new Paragraph({ text: "5.1.3 容错与补偿机制：应具备在自动化流中设计逻辑分叉的能力，以处理 AI 输出的随机性与低置信度结果。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 智能编排与调度能力（执行之手）")] }),
      new Paragraph({ text: "5.2.1 多代理协同（Multi-Agent）：应能配置专家级 Agent 角色（如：法律、财务、技术总监等），并实现多代理之间的任务握手与质量对撞。" }),
      new Paragraph({ text: "5.2.2 检索增强（RAG）：应能构建并运维私有向量知识库，通过语料切片与多跳索引实现对特定领域知识的精准召回。" }),
      new Paragraph({ text: "5.2.3 无代码集成（Automation）：应能利用 webhook、API 等手段串联跨平台的数字资产，实现数据的零摩擦流动。" }),

      // 7 数字化作业通用流程
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7 数字化作业通用流程细则")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 阶段一：业务建模与方案规划")] }),
      new Paragraph({ text: "7.1.1 定义业务闭环（Market-Fit）：确立数字组织的输出价值及盈利/社会效益模型。" }),
      new Paragraph({ text: "7.1.2 逻辑拓扑设计：绘制完整的工作流拓扑图，明确数据流向与权限边界。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 阶段二：环境部署与 Agent 编排")] }),
      new Paragraph({ text: "7.2.1 模型选型：根据成本、合规及能力边界（推理vs生成），匹配最优模型底座。" }),
      new Paragraph({ text: "7.2.2 提示词生命周期管理（PLM）：对提示词进行多版本灰度测试，并建立 Prompt 资产负债表。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.3 阶段三：人机协同运行与风控")] }),
      new Paragraph({ text: "7.3.1 人工介入点（HITL）：强制规定在法律、财务、品牌主权等环节设置自然人核准机制。" }),
      new Paragraph({ text: "7.3.2 运行监控：建立 Agent 运行心跳监测，及时发现并纠正算法幻觉。" }),

      // 11 政务型 OPC
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("11 政务型 OPC：数字幕僚专项要求")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.1 职能深度要求")] }),
      new Paragraph({ text: "11.1.1 政策语义拆解：应具备对中央及地方文件进行“穿透式”解析的能力，要点提取准确率 ≥ 99.5%。" }),
      new Paragraph({ text: "11.1.2 行政辅助自动化：拟办、督查、纪要生成等环节的自动化覆盖率应达到 70% 以上。" }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.2 物理与逻辑安全")] }),
      new Paragraph({ text: "11.2.1 必须通过政务专网或本地化离线大模型部署，确保政务敏感数据与公共互联网完全物理隔离。" }),

      // 12 科研型 OPC
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("12 科研型 OPC：科技引擎专项要求")] }),
      new Paragraph({ text: "12.1 知识溯源能力：应具备跨语种文献的毫秒级检索与逻辑对冲能力，支持自动生成综述报告。" }),
      new Paragraph({ text: "12.2 仿真与演练：应集成数学模拟、代码沙盒及实验数据异常侦测模块，支持科研假设的低成本验证。" }),

      // 15 银发型 OPC
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("15 银发型 OPC：社会价值专项要求")] }),
      new Paragraph({ text: "15.1 适老化数字交互：应针对 60 岁以上群体，采用语音优先、极简界面及智能纠错技术，消除数字鸿沟。" }),
      new Paragraph({ text: "15.2 价值判定逻辑：重点考核“社会融入频次”与“心理健康指数”，使其在数字化进程中不掉队、不孤立。" }),

      // 8 评价指标
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8 评价指标体系（量化评分细则）")] }),
      new Table({
        columnWidths: [2000, 2000, 4360, 1000],
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({ shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ text: "一级维度", bold: true, alignment: AlignmentType.CENTER })] }),
              new TableCell({ shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ text: "二级维度", bold: true, alignment: AlignmentType.CENTER })] }),
              new TableCell({ shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ text: "判定标准（10分制）", bold: true, alignment: AlignmentType.CENTER })] }),
              new TableCell({ shading: { fill: "D9D9D9", type: ShadingType.CLEAR }, children: [new Paragraph({ text: "权重", bold: true, alignment: AlignmentType.CENTER })] })
            ]
          }),
          new TableRow({ children: [new TableCell({ children: [new Paragraph({ text: "组织敏捷度" })] }), new TableCell({ children: [new Paragraph({ text: "认知卸载率" })] }), new TableCell({ children: [new Paragraph({ text: "由 AI 承担的逻辑工作量 >85% (10分); 70-85% (7分); <70% (3分)" })] }), new TableCell({ children: [new Paragraph({ text: "20%" })] })] }),
          new TableRow({ children: [new TableCell({ children: [new Paragraph({ text: "技术深度" })] }), new TableCell({ children: [new Paragraph({ text: "Agent 协同" })] }), new TableCell({ children: [new Paragraph({ text: "实现多代理全自动握手与自我对撞校验 (10分); 单点应用 (4分)" })] }), new TableCell({ children: [new Paragraph({ text: "20%" })] })] }),
          new TableRow({ children: [new TableCell({ children: [new Paragraph({ text: "社会价值" })] }), new TableCell({ children: [new Paragraph({ text: "普惠适应性" })] }), new TableCell({ children: [new Paragraph({ text: "具备跨年龄/学历操作能力，输出价值具备明显公益或行业示范性 (10分)" })] }), new TableCell({ children: [new Paragraph({ text: "20%" })] })] })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("17 评价程序与监督")] }),
      new Paragraph({ text: "17.1 评价机构应通过“乡村硅谷数字化能力沙盒”对申请人的数字流进行穿透式压测。" }),
      new Paragraph({ text: "17.2 建立年度动态分级制，确保持证 OPC 的演化速度领先于行业认知坍缩速度。" })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/Users/yanghui/Desktop/个人数字组织（OPC）能力要求与评价规范_V1.1_最终稿.docx", buffer);
  console.log("Full version document created successfully on desktop.");
});
