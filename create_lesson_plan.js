const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel, LevelFormat, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, VerticalAlign } = require('docx');
const fs = require('fs');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: {
                    font: "Arial",
                    size: 22,
                },
            },
        },
        paragraphStyles: [
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                run: { size: 48, bold: true, color: "000000", font: "Arial" },
                paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER }
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 32, bold: true, color: "1A3A5C", font: "Arial" },
                paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 28, bold: true, color: "2E5077", font: "Arial" },
                paragraph: { spacing: { before: 180, after: 90 }, outlineLevel: 1 }
            },
        ],
    },
    numbering: {
        config: [
            {
                reference: "bullet-list",
                levels: [{
                    level: 0,
                    format: LevelFormat.BULLET,
                    text: "•",
                    alignment: AlignmentType.LEFT,
                    style: { paragraph: { indent: { left: 720, hanging: 360 } } }
                }]
            },
            {
                reference: "numbered-list",
                levels: [{
                    level: 0,
                    format: LevelFormat.DECIMAL,
                    text: "%1.",
                    alignment: AlignmentType.LEFT,
                    style: { paragraph: { indent: { left: 720, hanging: 360 } } }
                }]
            }
        ]
    },
    sections: [{
        properties: {
            page: {
                margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
            }
        },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("衢江区领导干部AI技能提升专项培训教案")] }),
            new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun("主题：手搓“政务幕僚”——AI赋能政务治理新范式")] }),
            new Paragraph({ spacing: { before: 200 } }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、 课程基本信息")] }),
            new Paragraph({ children: [new TextRun({ text: "课程时长：", bold: true }), new TextRun("60-90分钟")] }),
            new Paragraph({ children: [new TextRun({ text: "培训对象：", bold: true }), new TextRun("衢江区各级部门领导、业务骨干")] }),
            new Paragraph({ children: [new TextRun({ text: "实操工具：", bold: true }), new TextRun("Accio Work (专业AI智能体工作平台)")] }),
            new Paragraph({ children: [new TextRun({ text: "核心目标：", bold: true }), new TextRun("掌握OPC通识理念，学会使用AI构建专属“政务幕僚”，提升公文起草、政策研究、决策辅助等政务效率。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、 课程模块详解")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("模块一：时代破局——AI浪潮下的干部挑战 (5分钟)")] }),
            new Paragraph({ children: [new TextRun("1. 开场思考：您每天处理多少份材料？参加多少个会议？")] }),
            new Paragraph({ children: [new TextRun("2. AI五层基础设施（黄奇帆框架）：芯片、算力、数据、算法模型、能源电力。")] }),
            new Paragraph({ children: [new TextRun("3. 核心洞察：AI不是替代人，而是放大人的效能。在AI文明周期中，干部需要寻找自己的“个体位置”。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("模块二：OPC通识——AI时代个体赋能的方法论 (15分钟)")] }),
            new Paragraph({ children: [new TextRun("1. 什么是OPC（One Person Company）？")] }),
            new Paragraph({ children: [new TextRun("   • 本质不是公司，而是一种个体借助AI构建的“专属数字组织能力”。")] }),
            new Paragraph({ children: [new TextRun("2. 杨辉原创“五字诀”：")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "小：", bold: true }), new TextRun("原子化。打破规模效益，个体即完整数字经济体。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "易：", bold: true }), new TextRun("平权化。无需编程，用说话（自然语言）驱动专业输出。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "快：", bold: true }), new TextRun("敏捷化。从想法到成稿，从“天”压缩至“分钟”。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "轻：", bold: true }), new TextRun("虚拟化。以AI虚拟流替代繁杂行政流程。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun({ text: "灵：", bold: true }), new TextRun("柔性化。随业务需求随时切换角色和任务。")] }),
            new Paragraph({ children: [new TextRun("3. 数据支撑：HACR人机成本比（2026基准）显示，AI对个体能力杠杆率高达72倍。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("模块三：政务OPC——从商业逻辑到治理增效 (15分钟)")] }),
            new Paragraph({ children: [new TextRun("1. 政务型OPC定义：一个干部，借助AI数字幕僚，完成一支团队的工作。")] }),
            new Paragraph({ children: [new TextRun("2. 六大核心使用场景：")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("讲话稿起草：区长讲话、调研汇报，分钟级生成初稿。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("政策研究分析：秒读百份文件，比对省市政策，挖掘衢江优势。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("会议材料准备：议题整理、会前背景调查。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("信访问题分析：归类群众诉求，关联政策依据。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("宣传内容生产：政务新媒体文案、工作简报。")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("调研报告撰写：数据提炼、问题聚焦、对策建议。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("模块四：手搓实战——现场打造“政务幕僚” (20-30分钟)")] }),
            new Paragraph({ children: [new TextRun({ text: "步骤一：登录 Accio Work 平台", bold: true })] }),
            new Paragraph({ children: [new TextRun("• 访问 work.accio.ai，进入 Agent 管理界面。")] }),
            new Paragraph({ children: [new TextRun({ text: "步骤二：配置 SOUL (身份灵魂)", bold: true })] }),
            new Paragraph({ children: [new TextRun("• 设置“系统提示词”：你是XXX的专属政务幕僚，风格严谨、务实、简洁。擅长撰写XXX领域的材料。")] }),
            new Paragraph({ children: [new TextRun({ text: "步骤三：注入 MEMORY (知识记忆)", bold: true })] }),
            new Paragraph({ children: [new TextRun("• 上传衢江区情简介、年度工作重点、常用政策汇编、个人公文风格示例。")] }),
            new Paragraph({ children: [new TextRun({ text: "步骤四：开启 SKILLS (行动技能)", bold: true })] }),
            new Paragraph({ children: [new TextRun("• 启用“搜索”、“读文件”、“生成Word/PPT”等插件。")] }),
            new Paragraph({ children: [new TextRun({ text: "步骤五：首次对话测试", bold: true })] }),
            new Paragraph({ children: [new TextRun("• 指令公式：背景 + 任务 + 要求。")] }),
            new Paragraph({ children: [new TextRun("• 练习：请根据最新的《衢江区政府工作报告》，起草一份关于数字经济招商引资的汇报提纲。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("模块五：安全规范与落地路径 (5分钟)")] }),
            new Paragraph({ children: [new TextRun("1. 安全黄金律：绝不输入涉密信息；AI输出仅供参考，人工复核定稿。")] }),
            new Paragraph({ children: [new TextRun("2. 落地四步走：当天配置、本周试用、本月沉淀模板、季度内形成全科室AI辅助流程。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、 结语")] }),
            new Paragraph({ children: [new TextRun("治理经验 × AI辅助 = 超级干部。让衢江区成为政务OPC的先行地，通过AI赋能，实现政务效率的跨越式提升。")] }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/“教案”.docx", buffer);
    console.log("教案已生成并保存到桌面。");
});
