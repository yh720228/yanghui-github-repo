const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat } = require('docx');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: {
                    font: "Arial",
                    size: 20, // 10pt
                },
            },
        },
        paragraphStyles: [
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: {
                    size: 28, // 14pt
                    bold: true,
                },
                paragraph: {
                    spacing: { before: 240, after: 120 },
                    outlineLevel: 0,
                },
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: {
                    size: 24, // 12pt
                    bold: true,
                },
                paragraph: {
                    spacing: { before: 240, after: 120 },
                    outlineLevel: 1,
                },
            },
            {
                id: "Heading3",
                name: "Heading 3",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: {
                    size: 22, // 11pt
                    bold: true,
                },
                paragraph: {
                    spacing: { before: 240, after: 120 },
                    outlineLevel: 2,
                },
            },
        ],
    },
    numbering: {
        config: [
            {
                reference: "bullet-list",
                levels: [
                    {
                        level: 0,
                        format: LevelFormat.BULLET,
                        text: "•",
                        alignment: AlignmentType.LEFT,
                        style: {
                            paragraph: {
                                indent: { left: 720, hanging: 360 },
                            },
                        },
                    },
                    {
                        level: 1,
                        format: LevelFormat.BULLET,
                        text: "○",
                        alignment: AlignmentType.LEFT,
                        style: {
                            paragraph: {
                                indent: { left: 1440, hanging: 360 },
                            },
                        },
                    },
                ],
            },
            {
                reference: "numbered-list",
                levels: [
                    {
                        level: 0,
                        format: LevelFormat.DECIMAL,
                        text: "%1.",
                        alignment: AlignmentType.LEFT,
                        style: {
                            paragraph: {
                                indent: { left: 720, hanging: 360 },
                            },
                        },
                    },
                ],
            },
        ],
    },
    sections: [
        {
            properties: {
                page: {
                    margin: {
                        top: 1440,
                        right: 1440,
                        bottom: 1440,
                        left: 1440,
                    },
                },
            },
            children: [
                new Paragraph({
                    text: "乡村硅谷 OPC 体系发展历程汇报 (2026.01 - 2026.05)",
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    spacing: { before: 120 },
                    children: [
                        new TextRun({ text: "汇报人：", bold: true }),
                        new TextRun("杨辉"),
                    ],
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: "汇报时间：", bold: true }),
                        new TextRun("2026年5月15日"),
                    ],
                }),
                new Paragraph({
                    spacing: { after: 240 },
                    children: [
                        new TextRun({ text: "核心主题：", bold: true }),
                        new TextRun("从“乡村创业基地”到“国家级 OPC 场景创新高地”的跨越"),
                    ],
                }),

                new Paragraph({ text: "一、 发展阶段回顾", heading: HeadingLevel.HEADING_2 }),

                new Paragraph({ text: "1. 夯实期：从硬装建设到模式探索 (2026年1月 — 3月)", heading: HeadingLevel.HEADING_3 }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [
                        new TextRun({ text: "工程收尾", bold: true }),
                        new TextRun("：完成了乡村硅谷工程的实地验收与资金清算，明确了由康投集团全面负责后续硬件建设与资金投入，实现了“轻资产运营”的模式转型。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "外访调研", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "2月28日", bold: true }),
                        new TextRun("：陪同衢州市人社局领导赴杭州调研“鸿鹄会 OPC 一人加速器”，锚定长三角先进经验。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "多维汇报与决策", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "3月5日", bold: true }),
                        new TextRun("：作为 AI 专家参加市发改委组织的多部门 OPC 发展会议，分享实践经验。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "3月8日-12日", bold: true }),
                        new TextRun("：密集接待市府办（张少华秘书长、侯俊主任等）各局委办调研考察。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "3月17日", bold: true }),
                        new TextRun("：在市府办组织的“OPC 模式赋能高能级科创平台转化”座谈会上做主题汇报，科技局、教育局、人才集团及 10 家研究院负责人参会。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "3月20日", bold: true }),
                        new TextRun("：参加由徐张艳市长主持的 OPC 模式研究推进汇报会，正式提交 OPC 发展方案并做专题分享。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [
                        new TextRun({ text: "AI 种子实验", bold: true }),
                        new TextRun("：在东南亚跨境电商等领域进行了“一人公司”模式的早期压力测试，验证了 AI 驱动下个体生产力突破 10 倍传统的可能性。"),
                    ],
                }),

                new Paragraph({ text: "2. 突破期：OPC 理念确立与深度赋能 (2026年4月)", heading: HeadingLevel.HEADING_3 }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [
                        new TextRun({ text: "理念定义", bold: true }),
                        new TextRun("：杨辉正式提出 OPC (One Person Company / 个体即公司) 核心体系，凝练出“小、易、快、轻、灵”五字诀。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "高层深度链接", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "4月4日", bold: true }),
                        new TextRun("：衢州市周卫兵常务副市长、衢江区祝升明区长实地调研。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "4月7日", bold: true }),
                        new TextRun("：与张洪平副区长达成共识，确立康投全额承担 OPC 社区建设方案。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "4月24日", bold: true }),
                        new TextRun("：为衢江区领导班子举行 OPC 专题汇报讲座，推动区域决策层共识达成。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "行业领跑", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "4月11日", bold: true }),
                        new TextRun("：固化 OPC 思想体系白皮书。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "4月28日", bold: true }),
                        new TextRun("：向中关村创促会（ZSA）提交了全国首份《OPC 团体标准》起草第一稿，确立行业话语权。"),
                    ],
                }),

                new Paragraph({ text: "3. 落地期：全域赋能与品牌矩阵构建 (2026年5月1日 — 5月15日)", heading: HeadingLevel.HEADING_3 }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "政务与行业赋能", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "5月13日", bold: true }),
                        new TextRun("：启动区工商联 AI 赋能计划，旨在为全区企业家普及 AI 核心技能，提升核心竞争力。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "5月14日", bold: true }),
                        new TextRun("：为徐利水副市长准备 AI 私课课件，推动高层决策者的数字化认知升级。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "5月15日", bold: true }),
                        new TextRun("：交付市人才科创集团 AI 专题讲座，启动“陪跑空间”奖励申报。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "正式开业与预约", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "5月15日", bold: true }),
                        new TextRun("：乡村硅谷 OPC 社区正式对外开放预约，成为衢州市首批投入运营的 OPC 社区之一。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "媒体关注", bold: true }),
                        new TextRun("：“衢江发布”对开业进行了专题报道，引发广泛关注。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "入驻热潮", bold: true }),
                        new TextRun("：目前已有 30 余名曾在此工作过的北上广深资深技术人才提交入驻申请。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 0 },
                    children: [new TextRun({ text: "品牌数字化升级", bold: true }), new TextRun("：")],
                }),
                new Paragraph({
                    numbering: { reference: "bullet-list", level: 1 },
                    children: [
                        new TextRun({ text: "品牌矩阵构建", bold: true }),
                        new TextRun("：完成了“乡村硅谷 & 杨辉”IP 的数字化重塑，打造了包含“品牌官、AI案例官、证据官、OPC权威”等 10 个 AI Agent 的品牌矩阵，实现了品牌传播的 24 小时全自动化。"),
                    ],
                }),

                new Paragraph({ text: "二、 核心成果总结", heading: HeadingLevel.HEADING_2 }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "一个标准", bold: true }),
                        new TextRun("：主导起草《人工智能时代 OPC 体系建设与评价规范》，填补行业空白。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "一种模式", bold: true }),
                        new TextRun("：成功探索出“政府出基建、国企出资金、专业团队出技术与品牌”的 OPC 社区落地模式（康投模式）。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "三类画像", bold: true }),
                        new TextRun("：明确了“精英型、大众型、银发型”三类 OPC 社区产品线，实现了从青年创业到老有所为的全覆盖。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "资本背书", bold: true }),
                        new TextRun("：已启动与中信集团关于“北京银发 OPC”发展落地的战略合作商谈。"),
                    ],
                }),

                new Paragraph({ text: "三、 下一步计划建议", heading: HeadingLevel.HEADING_2 }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "加速“AI 私课”进场", bold: true }),
                        new TextRun("：以徐市长课程为标杆，快速推向全区政务与商务核心圈层。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "深化工商联合作", bold: true }),
                        new TextRun("：通过“OPC 案例会谈”，引导区内企业家完成从“用 AI”到“建智能体矩阵”的升级。提升企业在 AI 时代的竞争力。"),
                    ],
                }),
                new Paragraph({
                    numbering: { reference: "numbered-list", level: 0 },
                    children: [
                        new TextRun({ text: "角逐衢江区 OPC 社区运营商", bold: true }),
                        new TextRun("：利用 OPC 标准起草方的专业身份及长期的实践积累，争取获得衢江区城区OPC社区的运营权，打造全国全国全市级的样板示范。"),
                    ],
                }),
            ],
        },
    ],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/乡村硅谷_OPC体系发展历程汇报_20260515.docx", buffer);
});
