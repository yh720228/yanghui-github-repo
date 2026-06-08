const fs = require('fs');
const { 
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
    AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
    LevelFormat, PageOrientation
} = require('docx');

const doc = new Document({
    styles: {
        default: { document: { run: { font: "Arial", size: 22 } } },
        paragraphStyles: [
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 32, bold: true, color: "000000" },
                paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 28, bold: true, color: "333333" },
                paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 }
            },
            {
                id: "Heading3",
                name: "Heading 3",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 24, bold: true, color: "666666" },
                paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2 }
            }
        ]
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
            }
        ]
    },
    sections: [{
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        children: [
            // Title
            new Paragraph({
                heading: HeadingLevel.TITLE,
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: "风水 AI 软件——完整产品策划方案", size: 40, bold: true })]
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: "版本：V1.0 | 日期：2026-04-30 | 定位：按次付费的传统命理AI咨询工具", italics: true, color: "666666" })]
            }),
            new Paragraph({ children: [new TextRun("")] }),

            // Section 0
            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("零、一句话定位")] }),
            new Paragraph({
                indent: { left: 360, right: 360 },
                children: [new TextRun({ text: "\"输入生辰八字 + 选择场景，60秒获得专业的风水/命理布局建议。\"", bold: true, color: "0000FF" })]
            }),

            // Section 1
            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、产品需求分析")] }),
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 目标用户画像")] }),
            
            // Table 1
            new Table({
                columnWidths: [3120, 3120, 3120],
                rows: [
                    new TableRow({
                        tableHeader: true,
                        children: [
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "用户类型", bold: true })] })] }),
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "核心痛点", bold: true })] })] }),
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "消费意愿", bold: true })] })] }),
                        ]
                    }),
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("买房的年轻人")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("房产价值高，决策焦虑，怕选错风水")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("高，相比几百万，几十元是小钱")] })] }),
                    ]}),
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("开店创业者")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("店铺选址直接影响生意，急需确定性")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("极高，愿意为商业确定性买单")] })] }),
                    ]}),
                ]
            }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2 核心需求")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("输入生辰八字分析五行命盘")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("专项场景建议（买房、租铺、办公、家居）")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [new TextRun("微信按次支付变现")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、产品架构分析")] }),
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.3 上线平台选择与理由")] }),
            new Table({
                columnWidths: [3120, 3120, 3120],
                rows: [
                    new TableRow({
                        children: [
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "维度", bold: true })] })] }),
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "微信小程序", bold: true })] })] }),
                            new TableCell({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "H5", bold: true })] })] }),
                        ]
                    }),
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("开发周期")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("15-20天")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("7-15天")] })] }),
                    ]}),
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("上线审核")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("需包装（传统文化类）")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("无需审核")] })] }),
                    ]}),
                ]
            }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、定价策略")] }),
            new Table({
                columnWidths: [4680, 4680],
                rows: [
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("单次完整报告")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("19.9 元")] })] }),
                    ]}),
                    new TableRow({ children: [
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("报告 + 3次追问")] })] }),
                        new TableCell({ children: [new Paragraph({ children: [new TextRun("39.9 元")] })] }),
                    ]}),
                ]
            }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、时间评估")] }),
            new Paragraph({ children: [new TextRun("总体上线周期：15-20 天（含微信审核周期）。")] }),
            new Paragraph({ children: [new TextRun("核心技术由 AI 驱动开发，包括命理引擎、API 以及前端页面。")] }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/风水AI软件产品策划方案.docx", buffer);
    console.log("Word document created successfully on Desktop!");
});
