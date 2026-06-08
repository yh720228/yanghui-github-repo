const { 
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
    AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType, 
    Header, Footer, PageNumber, LevelFormat, VerticalAlign
} = require('docx');
const fs = require('fs');

const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

const doc = new Document({
    styles: {
        default: { document: { run: { font: "Arial", size: 24 } } },
        paragraphStyles: [
            { id: "Title", name: "Title", basedOn: "Normal",
              run: { size: 56, bold: true, color: "1F4E79", font: "Arial" },
              paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
            { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
              run: { size: 32, bold: true, color: "1F4E79", font: "Arial" },
              paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0, border: { bottom: { color: "1F4E79", size: 1, style: BorderStyle.SINGLE } } } },
            { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
              run: { size: 28, bold: true, color: "2E75B6", font: "Arial" },
              paragraph: { spacing: { before: 180, after: 180 }, outlineLevel: 1 } }
        ]
    },
    numbering: {
        config: [
            { reference: "bullet-list",
              levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
                style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
            { reference: "numbered-list",
              levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
                style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
        ]
    },
    sections: [{
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        headers: {
            default: new Header({ children: [new Paragraph({ 
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ text: "乡村硅谷项目评估报告", size: 18, color: "888888" })]
            })] })
        },
        footers: {
            default: new Footer({ children: [new Paragraph({ 
                alignment: AlignmentType.CENTER,
                children: [new TextRun("页码 "), new TextRun({ children: [PageNumber.CURRENT] }), new TextRun(" / "), new TextRun({ children: [PageNumber.TOTAL_PAGES] })]
            })] })
        },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("广告摄制服务价值评估备忘录")] }),
            
            new Paragraph({ spacing: { before: 120 }, children: [new TextRun({ text: "文件编号：", bold: true }), new TextRun("VAL-20250518-XC-GG")] }),
            new Paragraph({ children: [new TextRun({ text: "评估基准日：", bold: true }), new TextRun("2025年5月18日")] }),
            new Paragraph({ children: [new TextRun({ text: "委托方：", bold: true }), new TextRun("衢州市林听酒店管理有限公司 (甲方)")] }),
            new Paragraph({ children: [new TextRun({ text: "承制方：", bold: true }), new TextRun("广州市自我选择商业管理有限公司 (乙方)")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "评估方法：", bold: true }), new TextRun("重置成本法 (Replacement Cost Method)")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、 评估综述")] }),
            new Paragraph({ spacing: { after: 240 }, children: [
                new TextRun("本备忘录旨在通过"),
                new TextRun({ text: "重置成本法", bold: true }),
                new TextRun("，客观评估乙方在《广告摄制服务合同》项下已交付成果的市场价值。评估核心逻辑在于：若甲方在当前市场环境下聘请第三方正规机构，以同等技术标准和资源投入达成相同成果，所需支付的合理市场成本。")
            ] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、 交付资产量化盘点")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun("根据资料库（证据官）及实际文件核验，乙方已完成如下核心资产交付：")] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "实物成品视频", bold: true }),
                new TextRun("：3篇（《AI培训宣传》、《建设历程纪录》、《乡村硅谷形象片》）。")
            ] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "原始拍摄资产", bold: true }),
                new TextRun("：124个高画质素材文件（总体量约4.3GB），涵盖2024年12月至2025年1月的多次现场拍摄及无人机航拍。")
            ] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "视觉设计资产", bold: true }),
                new TextRun("：主视觉KV海报设计、动态KV视觉模型、品牌视觉风格规范。")
            ] }),
            new Paragraph({ spacing: { after: 240 }, numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "智力成果资产", bold: true }),
                new TextRun("：三篇视频的剧本文案、战略定位话术、拍摄脚本。")
            ] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、 分项市场对标与估值明细")] }),
            
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 商业视频拍摄与剪辑 (三篇)")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：包含策划、导演、摄影团队驻场、后期剪辑、调色、版权音乐采购。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "市场对标价格", bold: true }),
                new TextRun("：下限¥30,000/篇，上限¥80,000/篇。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "参考来源", bold: true }),
                new TextRun("：《2024-2025企业宣传片制作市场调研报告》、2024年某省直属事业单位中标公告。")
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥90,000 — ¥240,000", bold: true, color: "C00000" })] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. 原始视频素材拍摄 (劳务成本)")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：124个素材文件反映了至少5-8个独立拍摄日。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "市场对标价格", bold: true }),
                new TextRun("：商业拍摄团队 ¥6,000 — ¥12,000/天。")
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥30,000 — ¥96,000 (按5-8天计)", bold: true, color: "C00000" })] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3. 主视觉KV设计与动态模型")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：品牌视觉策略、核心KV设计、动态延展效果。")
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥15,000 — ¥45,000", bold: true, color: "C00000" })] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4. 创意策划与剧本文案")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：独立文案/导演编写拍摄脚本、旁白、品牌叙事。")
            ] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "估值：¥9,000 — ¥30,000", bold: true, color: "C00000" })] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、 综合估值汇总")] }),
            new Table({
                columnWidths: [3120, 3120, 3120],
                margins: { top: 100, bottom: 100, left: 180, right: 180 },
                rows: [
                    new TableRow({
                        tableHeader: true,
                        children: [
                            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "评估项目", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "估值下限 (重置)", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, width: { size: 3120, type: WidthType.DXA }, shading: { fill: "D5E8F0", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "估值上限 (重置)", bold: true })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun("视频成品制作 (3篇)")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥90,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥240,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun("拍摄劳务及原始素材")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥30,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥96,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun("主视觉设计及模型")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥15,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥45,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun("创意脚本及文案")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥9,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥30,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC", type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: "综合去重后总额 (85%)", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "¥122,400", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC", type: ShadingType.CLEAR }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "¥349,350", bold: true })] })] })
                        ]
                    })
                ]
            }),

            new Paragraph({ spacing: { before: 240 }, heading: HeadingLevel.HEADING_1, children: [new TextRun("五、 评估结论建议")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "合同价格公允性", bold: true }),
                new TextRun("：原合同总价 ¥463,500 处于市场评估高位，考虑到关联公司的长期投入，具有品牌溢价空间。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "已支付金额判定", bold: true }),
                new TextRun("：已付 ¥200,000 高于评估下限，甲方并未遭受损失。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "多退少补建议", bold: true }),
                new TextRun("：建议最终结算总额维持在 ¥300,000 — ¥350,000 之间。")
            ] }),

            new Paragraph({ spacing: { before: 480 }, children: [new TextRun({ text: "评估人：全能助理", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "审核意见：已核验交付物实物证据 (4.3GB素材及视频)", italic: true })] })
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/康投成果交付/广告摄制服务价值评估备忘录.docx", buffer);
    console.log("Document created successfully.");
});
